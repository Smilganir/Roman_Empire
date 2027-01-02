import type { CityMonument, MonumentMassing } from "./cityMonumentTypes";

type Feature = GeoJSON.Feature<GeoJSON.Polygon>;
const rect = (x: number, y: number, hx: number, hy: number) =>
  [[x-hx,y-hy],[x+hx,y-hy],[x+hx,y+hy],[x-hx,y+hy],[x-hx,y-hy]];
function oval(x: number, y: number, rx: number, ry: number, n = 28) {
  return Array.from({ length: n+1 }, (_,i) => {
    const a = (i % n) * 2 * Math.PI / n;
    return [x+Math.cos(a)*rx,y+Math.sin(a)*ry];
  });
}

/** Local metric frame for a lon/lat ring: centroid, long-axis bearing and extents. */
export function ringFrame(ring: GeoJSON.Position[]) {
  const lon = ring.reduce((a, p) => a + p[0], 0) / ring.length;
  const lat = ring.reduce((a, p) => a + p[1], 0) / ring.length;
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  const pts = ring.map(([x, y]) => [(x - lon) * kx, (y - lat) * ky] as [number, number]);
  let sxx = 0, syy = 0, sxy = 0;
  for (const [x, y] of pts) { sxx += x * x; syy += y * y; sxy += x * y; }
  const angle = 0.5 * Math.atan2(2 * sxy / pts.length, (sxx - syy) / pts.length);
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const along = pts.map(([x, y]) => x * cos + y * sin);
  const across = pts.map(([x, y]) => -x * sin + y * cos);
  const meanRadius = pts.reduce((a, [x, y]) => a + Math.hypot(x, y), 0) / pts.length;
  return { lon, lat, angle, meanRadius, length: Math.max(...along) - Math.min(...along), width: Math.max(...across) - Math.min(...across) };
}

function scaleRing(ring: GeoJSON.Position[], center: [number, number], factor: number) {
  return ring.map(([x, y]) => [center[0] + (x - center[0]) * factor, center[1] + (y - center[1]) * factor]);
}

/**
 * A forum precinct as an open court ringed by roofed porticoes. The footprint
 * is the source's own outline; the court depth, roof height and the spacing of
 * the colonnade are schematic.
 */
export function courtGeometry(feature: Feature, roofHeight: number, depth: number): Feature[] {
  const ring = feature.geometry.coordinates[0] as GeoJSON.Position[];
  if (ring.length < 4) return [];
  const { lon, lat, meanRadius } = ringFrame(ring);
  const center: [number, number] = [lon, lat];
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  const innerScale = Math.max(0.3, 1 - depth / Math.max(12, meanRadius));
  const innerRing = scaleRing(ring, center, innerScale);
  const base = { name: String(feature.properties?.name ?? "Forum"), monumentId: feature.properties?.monumentId, from: feature.properties?.from, later: false, approximate: true };
  const out: Feature[] = [
    { type: "Feature", geometry: { type: "Polygon", coordinates: [scaleRing(ring, center, 0.99)] },
      properties: { ...base, kind: "open", base: 0, height: 0.8, stone: "#cdb08a" } },
    { type: "Feature", geometry: { type: "Polygon", coordinates: [ring, innerRing.slice().reverse()] },
      properties: { ...base, kind: "landmark", base: 0.8, height: roofHeight, stone: "#e2c8a0" } },
    { type: "Feature", geometry: { type: "Polygon", coordinates: [scaleRing(ring, center, 0.996), scaleRing(ring, center, innerScale).reverse()] },
      properties: { ...base, kind: "landmark", base: 0.8 + roofHeight, height: 1.7, stone: "#b8784e" } },
  ];
  // A colonnade along the court edge, so the range reads as a portico and not a wall.
  const pillar = 1.7;
  let carry = 0;
  for (let i = 0; i < innerRing.length; i++) {
    const [ax, ay] = innerRing[i];
    const [bx, by] = innerRing[(i + 1) % innerRing.length];
    const dx = (bx - ax) * kx, dy = (by - ay) * ky;
    const length = Math.hypot(dx, dy);
    if (!length) continue;
    const steps = Math.floor((length + carry) / 5.5);
    carry = (length + carry) % 5.5;
    for (let s = 0; s < steps; s++) {
      const t = (s + 0.5) / steps;
      const px = ax + (bx - ax) * t, py = ay + (by - ay) * t;
      out.push({ type: "Feature", geometry: { type: "Polygon", coordinates: [[
        [px - pillar / kx, py - pillar / ky], [px + pillar / kx, py - pillar / ky],
        [px + pillar / kx, py + pillar / ky], [px - pillar / kx, py + pillar / ky], [px - pillar / kx, py - pillar / ky]]] },
        properties: { ...base, kind: "landmark", base: 0.8, height: roofHeight * 0.72, stone: "#efe2c6" } });
    }
  }
  return out;
}

/** Low-poly illustrative geometry. Sizes and height are massing parameters, not survey measurements. */
export function monumentGeometry(monument: CityMonument & { mass: MonumentMassing }): Feature[] {
  const { center: [lon,lat], span: [w,d], height, form, bearing = 0 } = monument.mass;
  const angle = bearing * Math.PI/180, cos = Math.cos(angle), sin = Math.sin(angle);
  const toLngLat = ([x,y]: number[]) => [lon+(x*cos+y*sin)/(111320*Math.cos(lat*Math.PI/180)),lat+(-x*sin+y*cos)/110540];
  const out: Feature[] = [];
  const add = (rings: number[][][], top: number, base = 0, kind = "landmark", stone?: string) => {
    out.push({type:"Feature", geometry:{type:"Polygon",coordinates:rings.map(r => r.map(toLngLat))},
      properties:{name:monument.title,monumentId:monument.id,from:monument.from,height:top-base,base,kind,stone,later:false,approximate:true}});
  };
  const pad = (rings: number[][][]) => add(rings, 0.7, 0, "open");
  const lepcis = monument.id.startsWith("lepcis-");
  // A wall is a run of short boxes along a line, not one mass: it has to follow
  // the modelled city edge instead of filling a rectangle. Each box is placed in
  // its own local frame, so the run turns with the line.
  if (form === "wall") {
    const path = monument.mass.path ?? [];
    const thickness = monument.mass.thickness ?? 2.5;
    const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
    if (path.length < 2) return out;
    // Each course is one ribbon along the whole path, not a chain of boxes. The
    // boxes met at their ends, and at close range every join showed as a seam
    // across the face, which read as a glitch on the platform wall: one ring per
    // course has no joins at all. Offsets are mitred at the vertices, so the run
    // turns with the line and keeps its thickness through a bend.
    const ox = path[0][0], oy = path[0][1];
    const pts = path.map(([x, y]) => [(x - ox) * kx, (y - oy) * ky] as [number, number]);
    const normals: [number, number][] = pts.map((_, i) => {
      const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
      const dx = next[0] - prev[0], dy = next[1] - prev[1];
      const len = Math.hypot(dx, dy) || 1;
      return [-dy / len, dx / len] as [number, number];
    });
    const back = ([x, y]: [number, number]) => [ox + x / kx, oy + y / ky];
    // A wall is coursed, not a single slab: a footing course that steps out, the
    // main face, and an upper course stepped back. Without the steps a thin
    // extrusion reads as a flat apron with a hard top edge, and its top face
    // catches the light so the run looks like it widens upward instead of
    // tapering like a retaining wall.
    const foot = Math.min(1.2, thickness * 0.28), batter = Math.min(1.4, thickness * 0.30);
    const courses: Array<[number, number, number]> = [
      [thickness + 2 * foot, 0, height * 0.16],
      [thickness, height * 0.16, height * 0.8],
      [Math.max(thickness * 0.55, thickness - 2 * batter), height * 0.8, height],
    ];
    // One stone tone for all three courses made the wall read as a smooth sheet
    // at close range: the step where a course sets back showed only as a hairline
    // stripe floating across the face. Each course now takes its own shade of the
    // same stone, footing darkest, upper course lightest, so the courses read as
    // courses and the set-back reads as a step.
    const baseStone = monument.mass.stone ?? "#cdc2ac";
    const shade = (hex: string, f: number) => {
      const n = parseInt(hex.replace("#", ""), 16);
      const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * f))));
      return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
    };
    const courseShades = [shade(baseStone, 0.86), shade(baseStone, 1), shade(baseStone, 1.07)];
    for (let ci = 0; ci < courses.length; ci++) {
      const [courseThickness, base, top] = courses[ci];
      if (top <= base) continue;
      const half = courseThickness / 2;
      const left = pts.map((p, i) => back([p[0] + normals[i][0] * half, p[1] + normals[i][1] * half]));
      const right = pts.map((p, i) => back([p[0] - normals[i][0] * half, p[1] - normals[i][1] * half])).reverse();
      const ring = [...left, ...right, left[0]];
      out.push({ type: "Feature", geometry: { type: "Polygon", coordinates: [ring] },
        properties: { name: monument.title, monumentId: monument.id, from: monument.from, height: top - base, base,
          kind: "landmark", stone: courseShades[ci], later: false, approximate: true } });
    }
    return out;
  }
  // A portico that follows a line, for a side of the platform that bends. It is
  // drawn as one band along the path, its outer edge a margin inside the line, so
  // it keeps its full length through the bend instead of being cut down to the
  // longest straight chord that fits.
  if (form === "colonnade-run") {
    const path = monument.mass.path ?? [];
    const runWidth = monument.mass.runWidth ?? Math.min(w, d);
    const inset = monument.mass.inset ?? 3;
    const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
    if (path.length < 2) return out;
    const ox = path[0][0], oy = path[0][1];
    const pts = path.map(([x, y]) => [(x - ox) * kx, (y - oy) * ky] as [number, number]);
    const normals: [number, number][] = pts.map((_, i) => {
      const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
      const dx = next[0] - prev[0], dy = next[1] - prev[1];
      const len = Math.hypot(dx, dy) || 1;
      return [-dy / len, dx / len] as [number, number];
    });
    // Which side is inside: the side the monument's centre lies on.
    const mid = pts[Math.floor(pts.length / 2)];
    const cx = (lon - ox) * kx, cy = (lat - oy) * ky;
    const towards = normals.reduce((acc, n) => acc + ((cx - mid[0]) * n[0] + (cy - mid[1]) * n[1]), 0);
    const sign = towards >= 0 ? 1 : -1;
    const back = ([x, y]: [number, number]) => [ox + x / kx, oy + y / ky];
    const outer = pts.map((p, i) => back([p[0] + normals[i][0] * sign * inset, p[1] + normals[i][1] * sign * inset]));
    const inner = pts.map((p, i) => back([p[0] + normals[i][0] * sign * (inset + runWidth), p[1] + normals[i][1] * sign * (inset + runWidth)])).reverse();
    const stone = monument.mass.stone ?? "#e4dfd1";
    add([[...outer, ...inner, outer[0]]], height, 0, "landmark", stone);
    // The roof edge, so the run reads as a portico and not a low wall.
    const outer2 = pts.map((p, i) => back([p[0] + normals[i][0] * sign * (inset + runWidth * 0.12), p[1] + normals[i][1] * sign * (inset + runWidth * 0.12)]));
    const inner2 = pts.map((p, i) => back([p[0] + normals[i][0] * sign * (inset + runWidth * 0.88), p[1] + normals[i][1] * sign * (inset + runWidth * 0.88)])).reverse();
    add([[...outer2, ...inner2, outer2[0]]], height + 0.9, height, "landmark", "#efe9da");
    return out;
  }
  if (form === "lighthouse") {
    // Alexandria's limestone tower is drawn paler than the city's walls so it
    // reads as a landmark from the water, not as another block.
    const stone = "#f4efe2", trim = "#d3c6ab";
    add([rect(0,0,w*.59,d*.58)],2.5,0,"landmark",trim);
    add([rect(0,0,w*.49,d*.49)],height*.54,2.5,"landmark",stone);
    add([rect(0,0,w*.53,d*.53)],height*.565,height*.535,"landmark",trim);
    add([oval(0,0,w*.38,d*.38,8)],height*.82,height*.565,"landmark",stone);
    add([oval(0,0,w*.40,d*.40,8)],height*.84,height*.81,"landmark",trim);
    add([oval(0,0,w*.233,d*.233,16)],height*.956,height*.84,"landmark",stone);
    add([oval(0,0,w*.256,d*.256,16)],height,height*.951,"landmark",trim);
  } else if (form === "arena-oval" || form === "timber-oval") {
    const timber = form === "timber-oval";
    const shell = (n:number) => oval(0,0,w*(.32+n*.028),d*(.365+n*.022),36);
    pad([shell(0)]);
    const inner = shell(0);
    for (let i=0;i<6;i++) {
      // A break at the long end reads as an entrance without inventing gates.
      const outer = shell(i+1), prior = shell(i);
      const pieces = timber ? [[2,9],[9,18],[18,27],[27,34]] : [[0,9],[9,18],[18,27],[27,36]];
      for (const [a,b] of pieces) add([[...outer.slice(a,b+1),...prior.slice(a,b+1).reverse(),outer[a]]],
        height*(i+1)/6,0,"landmark",timber ? (i%2 ? "#a78054" : "#bca07a") : (i%2 ? "#cfb48c" : "#e6d2ad"));
    }
    if (timber) for (const [a,b] of [[2,18],[18,34]]) {
      const narrow = oval(0,0,w*.314,d*.354,36);
      add([[...inner.slice(a,b+1),...narrow.slice(a,b+1).reverse(),inner[a]]],1.85,0,"landmark","#795433");
    }
  } else if (form === "hillside-bowl") {
    const tiers = [.49,.457,.425,.393,.36,.324,.29,.256,.224,.195];
    const arc = (r:number) => Array.from({length:37},(_,i)=>[Math.cos(i*Math.PI/36)*w*r,Math.sin(i*Math.PI/36)*d*r*1.55-d*.14]);
    for (let i=0;i<tiers.length-1;i++) {
      const a=arc(tiers[i]), b=arc(tiers[i+1]);
      // Work with the slope rather than using a long extrusion anchored on its lowest end.
      for(let j=0;j<9;j++) {
        const s=j*4, t=(j+1)*4;
        add([[...a.slice(s,t+1),...b.slice(s,t+1).reverse(),a[s]]], .8+height*(.79-i*.068),0,"landmark",i%3===2?"#e2d5ba":"#c8b492");
      }
    }
    pad([oval(0,-d*.177,w*.178,d*.115)]);
    add([rect(0,-d*.32,w*.35,d*.023)],2.4,0,"landmark","#dfcca8");
  } else if (form === "stairs") {
    // A flight is drawn as its treads, not as one ramp. Excavation found the
    // western staircase to the Double Gate with alternating broad and narrow
    // steps, roughly 0.9 m and 0.3 m, so the run is cut into a broad and a
    // narrow tread in turn and the shade alternates with it: at city zoom the
    // riser lines are what make the mass read as a stair rather than a block.
    // Width and run come from the massing span, which is schematic.
    const count = Math.max(6, monument.mass.steps ?? 16);
    const runAxis = d <= w ? "y" : "x";
    const runLen = Math.min(w, d), wide = Math.max(w, d);
    const pairs = count / 2;
    const broad = runLen / (pairs * 1.5), narrow = broad * 0.5;
    let cursor = -runLen / 2;
    for (let i = 0; i < count; i++) {
      const tread = i % 2 === 0 ? broad : narrow;
      const mid = cursor + tread / 2;
      cursor += tread;
      const top = height * ((i + 1) / count);
      const ring = runAxis === "y"
        ? rect(0, mid, wide * 0.50, tread / 2)
        : rect(mid, 0, tread / 2, wide * 0.50);
      add([ring], top, 0, "landmark", i % 2 === 0 ? "#ddcdac" : "#c9b692");
    }
  } else if (form === "terrace") {
    const base = monument.mass.stone ?? "#b8a784";
    add([rect(0,0,w*.50,d*.50)],height*.50,0,"landmark",base);
    add([rect(0,0,w*.48,d*.48)],height,height*.32,"landmark",monument.mass.stone ?? "#d9c8a6");
  } else if (form === "octagon") {
    const pale = "#ebe3d3";
    add([oval(0,0,w*.62,d*.62,8)],1.2,0,"landmark","#bdac96");
    add([oval(0,0,w*.50,d*.50,8)],height*.77,1.2,"landmark",pale);
    for (let i=0;i<5;i++) add([oval(0,0,w*(.52-i*.103),d*(.52-i*.103),8)],height*(.81+i*.043),height*(.764+i*.043),"landmark","#cabba4");
  } else if (form === "roofed-hall") {
    add([rect(0,0,w*.50,d*.50)],1,0,"landmark","#c6b697");
    add([rect(0,0,w*.37,d*.40)],height*.67,1,"landmark","#e4d4b3");
    for(const x of [-w*.43,w*.43]) for(let i=0;i<8;i++) add([oval(x,d*(i-3.5)*.115,.49,.49,8)],height*.37,1,"landmark","#ebddbf");
    for(const x of [-w*.4,w*.40]) add([rect(x,0,w*.09,d*.46)],height*.40,height*.36,"landmark","#ab6e50");
    for(let i=0;i<4;i++) add([rect(0,0,w*(.38-i*.092),d*.41)],height*(.76+i*.08),height*(.665+i*.08),"landmark","#ab6b4d");
  } else if (form === "tower") {
    // A plain masonry tower: plinth, shaft, parapet. No windows or courses are
    // invented; the massing is the whole claim.
    const stone = "#dcccaa", trim = "#c3ae87";
    add([rect(0,0,w*.50,d*.50)],height*.10,0,"landmark",trim);
    add([rect(0,0,w*.44,d*.44)],height*.88,height*.09,"landmark",stone);
    add([rect(0,0,w*.47,d*.47)],height,height*.87,"landmark",trim);
  } else if (form === "court") {
    // Shaded colonnades surround an open, unpaved market court.
    add([rect(0,0,w*.48,d*.48)],0,0,"track");
    for (const x of [-w*.455,w*.455]) {
      for(let i=0;i<17;i++) add([oval(x,d*(i-8)*.053,.49,.49,6)],height*.83,0,"landmark","#ecdec4");
      add([rect(x,0,w*.04,d*.44)],height,height*.82,"landmark","#b67756");
    }
    for (const y of [-d*.455,d*.455]) {
      for(let i=-8;i<=8;i++) if(Math.abs(i)>1) add([oval(w*i*.054,y,.49,.49,6)],height*.83,0,"landmark","#ecdec4");
      for(const x of [-w*.255,w*.255]) add([rect(x,y,w*.195,d*.04)],height,height*.82,"landmark","#b67756");
      for (const x of [-w*.051,-w*.017,w*.017,w*.051]) add([oval(x,y,.78,.78,8)],height*1.137,0,"landmark","#eadeca");
      add([rect(0,y,w*.065,d*.032)],height*1.21,height*1.12,"landmark","#dec9a6");
    }
  } else if (form === "street-porticoes") {
    add([rect(0,0,w*.21,d*.50)],0,0,"track");
    for(const side of [-1,1]) {
      add([rect(side*w*.48,0,w*.043,d*.493)],height*.79,0,"landmark","#c8b08f");
      for(let i=0;i<25;i++) add([oval(side*w*.24,d*(i-12)*.039,.37,.37,6)],height*.81,0,"landmark","#e4d4b5");
      add([rect(side*w*.355,0,w*.14,d*.495)],height,height*.8,"landmark","#aa6f51");
    }
  } else if (form === "fountain-front") {
    add([rect(0,-d*.135,w*.5,d*.27)],height*.71,0,"landmark","#c6b596");
    add([rect(0,d*.175,w*.49,d*.18)],.42,0,"landmark","#8caaac");
    for(let i=-3;i<=3;i++) add([rect(w*i*.14,0,w*.023,d*.041)],height*.77,0,"landmark","#e3d6bc");
    add([rect(0,0,w*.49,d*.055)],height,height*.76,"landmark","#e1cfaf");
  } else if (form === "rock-cut-amphitheatre") {
    // Two almost semicircular ends and a short straight, not an elliptical ring.
    // The sandstone/limestone terraces are stepped above the arena as a diagram
    // on modern terrain; this is not a promise to excavate or flatten that terrain.
    const capsule = (width: number, length: number) => {
      const radius=width*.5, straight=(length-width)*.5;
      const cap=(direction:number)=>Array.from({length:21},(_,i)=>{
        const a=(i+(direction<0?20:0))*Math.PI/20;
        return [radius*Math.cos(a),direction*straight+radius*Math.sin(a)];
      });
      const outline=[...cap(1),...cap(-1)];
      return [...outline,outline[0]];
    };
    const innerW=47.3, innerD=57.2;
    pad([capsule(innerW,innerD)]);
    for(let i=0;i<9;i++) {
      const edge=(n:number)=>capsule(innerW+(w-innerW)*n/9,innerD+(d-innerD)*n/9);
      // Short strips follow the local DEM instead of letting the lowest point of a
      // complete ring sink the opposite seats behind the modern surface.
      const outer=edge(i+1), inner=edge(i);
      for(const [start,end] of [[0,7],[7,14],[14,21],[21,28],[28,35],[35,42]]) {
        const strip=[...outer.slice(start,end+1),...inner.slice(start,end+1).reverse(),outer[start]];
        add([strip],height*(i+1)/9,0,"landmark",i%3===2?"#e6e3d8":"#cac7bc");
      }
    }
  } else if (form === "long-stadium") {
    // The west is straight/open at the starting end. The east curve is part
    // of the course, without a partition wall for the later spectacle arena.
    const horseshoe = (radius:number,east:number,west:number) => [[-radius,west],[radius,west],
      ...Array.from({length:25},(_,i)=>{const a=i*Math.PI/24;return [radius*Math.cos(a),east+radius*Math.sin(a)];})];
    const inherited = monument.id === "rhodes-stadium";
    const path = (n:number) => horseshoe(inherited ? w*(.34+n*.03) : 19+n*2.95,d*.359,-d*.47-n*.33);
    const track = path(0);
    add([[...track,track[0]]],0,0,"track");
    for(let i=0;i<5;i++) {
      const outer=path(i+1).slice(1), inner=path(i).slice(1).reverse();
      // Replace the duplicated west-start corner, keeping the western end open.
      const west = (n:number) => path(n)[0];
      const rim=[...outer,west(i+1),west(i),...inner,outer[0]];
      add([rim],height*(i+1)/5,0,"landmark",i%2?"#e4d4b1":"#c9ba9d");
    }
    if (!inherited) {
      const gateY=-d*.447, stone="#e5d2a9";
      for(const x of [w*.245,w*.415]) add([rect(x,gateY,w*.045,2.5)],height*.87,0,"landmark",stone);
      add([rect(w*.33,gateY,w*.13,2.5)],height,height*.69,"landmark",stone);
    }
  } else if (form === "temple-portico") {
    const stone = lepcis ? "#eae8de" : "#ecdcb6", lower = lepcis ? "#bdbbb2" : "#d8be95", roof = "#b26747";
    add([rect(0,0,w*.49,d*.49)],height*.16,0,"landmark",lower);
    for (let i=0;i<3;i++) add([rect(0,d*(.412-i*.028),w*.38,d*.079)],height*(.067+i*.033),0,"landmark",stone);
    add([rect(0,-d*.065,w*.275,d*.34)],height*.73,height*.16,"landmark",lower);
    const r = Math.min(.82,w*.026);
    for (const x of [-w*.392,w*.392]) for(let i=0;i<7;i++) add([oval(x,d*(i-3)*.108,r,r,8)],height*.74,height*.16,"landmark",stone);
    for (let i=0;i<8;i++) add([oval(w*(i-3.5)*.11,d*.392,r,r,8)],height*.74,height*.16,"landmark",stone);
    add([rect(0,0,w*.447,d*.453)],height*.81,height*.73,"landmark",stone);
    for(let i=0;i<3;i++) add([rect(0,0,w*(.45-i*.135),d*.46)],height*(.865+i*.067),height*(.805+i*.06),"landmark",roof);
  } else if (form === "colonnade") {
    const pale = monument.mass.stone;
    const stone = pale ?? (lepcis ? "#e8e7dd" : "#eee0c2"), lower = pale ?? (lepcis ? "#b8b8af" : "#ceb991");
    add([rect(0,0,w*.49,d*.49)],.7,0,"landmark",lower);
    add([rect(-w*.35,0,w*.10,d*.45)],height*.8,.7,"landmark",lower);
    const posts=monument.mass.posts ?? 19;
    // The front row reads as columns only if the shafts are heavy enough to stand
    // against the roof at this scale; the cornice band above them gives the roof
    // a hard edge instead of letting a pale slab merge into the ground behind.
    const r=Math.min(1.15,Math.max(.62,w*.005));
    for(let i=0;i<posts;i++) add([oval(w*.33,d*(i/(posts-1)-.5)*.9,r,r,6)],height*.82,.7,"landmark",stone);
    add([rect(0,0,w*.48,d*.48)],height*.91,height*.8,"landmark",stone);
    add([rect(0,0,w*.48,d*.48),rect(0,0,w*.45,d*.45).reverse()],height*.935,height*.9,"landmark",pale ? "#c2b8a4" : "#a05f42");
    add([rect(0,0,w*.32,d*.475)],height,height*.9,"landmark",pale ? "#cfc7b4" : "#ae6849");
  } else if (form === "temple") {
    // mass.stone lets a sanctuary read as its own masonry instead of the default fill.
    const st = monument.mass.stone;
    add([rect(0,0,w/2,d/2)], 2.1, 0, "landmark", st);
    add([rect(0,0,w*0.27,d*0.36)], height*0.78, 2.1, "landmark", st);
    for (const x of [-w*0.39,w*0.39]) for (let i=0;i<9;i++) {
      add([oval(x,d*(i-4)*0.105,w*0.025,w*0.025,8)],height*0.76,2.1,"landmark",st);
    }
    for (const y of [-d*0.42,d*0.42]) for (let i=-2;i<=2;i++) {
      add([oval(i*w*0.124,y,w*0.025,w*0.025,8)],height*0.76,2.1,"landmark",st);
    }
    add([rect(0,0,w*0.44,d*0.45)], height, height*0.76, "landmark", st);
    if (monument.id === "jerusalem-temple") {
      // Josephus says the front of the sanctuary was covered with plates of gold
      // (War V.5.4). Drawn as its own block on the top course, a hair proud of the
      // facade: a ledge thinner than this vanishes at the zoom the city opens on.
      add([rect(0,0,w*0.44+0.22,d*0.45+0.22)], height, height*0.952, "landmark", "#c2a25f");
    }
  } else if (form === "market") {
    pad([rect(0,0,w/2,d/2)]);
    for (const y of [-0.21*d,0.21*d]) {
      add([oval(0,y,w*0.19,w*0.19,10),oval(0,y,w*0.12,w*0.12,10).reverse()],height*0.75);
      add([oval(0,y,w*0.09,w*0.09,10)],height);
    }
  } else if (form === "market-pavilions") {
    const paving = lepcis ? "#b9b6a8" : "#d3b286", cap = lepcis ? "#eae7db" : "#f0cf9f";
    pad([rect(0,0,w/2,d/2)]);
    for (const x of [-0.45*w,0.45*w]) {
      add([rect(x,0,w*0.038,d*0.47)], 1, 0, "landmark", paving);
      for (let row=0;row<7;row++) add([oval(x,d*(row-3)*0.14,0.52,0.52,8)], height*0.55, 1, "landmark", cap);
    }
    for (const y of [-0.215*d,0.215*d]) {
      const r = w*.174;
      add([oval(0,y,r,r,8)], 1.25, 0, "landmark", paving);
      for(let i=0;i<8;i++) {
        const a=i*Math.PI/4;
        add([oval(r*.82*Math.cos(a),y+r*.82*Math.sin(a),0.64,0.64,8)], height*0.75, 1.25, "landmark", cap);
      }
      add([oval(0,y,r*.96,r*.96,8),oval(0,y,r*.64,r*.64,8).reverse()],height, height*.75,"landmark",cap);
    }
  } else if (form === "theatre-stepped") {
    const tread = lepcis ? "#ccc9bd" : "#d5b58d", landing = lepcis ? "#e2dfd3" : "#e3c69e", stage = lepcis ? "#e9e7dc" : "#eace9f";
    const arc = (r: number) => Array.from({length:31},(_,j)=>[Math.cos(j*Math.PI/30)*w*r,Math.sin(j*Math.PI/30)*d*r*1.47-d*.15]);
    // Open cavea with radial tiers; wider landings break the seating rows.
    const tiers = [.49,.465,.44,.415,.379,.354,.329,.304,.268,.243,.218,.192];
    for(let i=0;i<tiers.length-1;i++) {
      const outer=arc(tiers[i]), inner=arc(tiers[i+1]).reverse();
      // Keep the cavea continuous. A small display clearance above the modern
      // terrain keeps Ephesus's uphill treads visible without moving the bowl.
      const terrainClearance = monument.id === "ephesus-theatre" ? 3.2 : 0;
      add([[...outer,...inner,outer[0]]],height*(1-i/tiers.length)+terrainClearance,0,"landmark",(i===3||i===7)?landing:tread);
    }
    pad([oval(0,-d*.16,w*.177,d*.108)]);
    add([rect(0,-d*.318,w*.365,d*.079)],1.85,0,"landmark",landing);
    add([rect(0,-d*.365,w*.35,d*.027)],height*.52,1.85,"landmark",stage);
    for(let i=-4;i<=4;i++) add([oval(i*w*.073,-d*.32,Math.min(1.1,w*.011),Math.min(1.1,w*.011),8)],height*.5,1.85,"landmark",landing);
    add([rect(0,-d*.349,w*.359,d*.045)],height*.56,height*.5,"landmark",stage);
  } else if (form === "library-facade") {
    const stone = "#f2d5a7", masonry = "#c7a278";
    add([rect(0,0,w*.49,d*.5)],.7,0,"landmark",masonry);
    for(let i=0;i<4;i++) add([rect(0,-d*(.465-i*.04),w*.5,d*.035)],.9+i*.26,.65,"landmark",stone);
    add([rect(0,d*.03,w*.455,d*.39)],height*.74,1.6,"landmark",masonry);
    add([rect(0,-d*.36,w*.49,d*.018)],height*.48,height*.43,"landmark",stone);
    for(const x of [-.414,-.313,-.18,-.078,.078,.18,.313,.414]) {
      const post=oval(x*w,-d*.367,.39,.39,8);
      add([post],height*.444,1.65,"landmark",stone);
      add([oval(x*w,-d*.354,.36,.36,8)],height*.86,height*.48,"landmark",stone);
    }
    for(const x of [-.365,-.13,.13,.365]) {
      add([rect(x*w,-d*.35,w*.095,d*.065)],height*.91,height*.856,"landmark",stone);
      for(let i=0;i<3;i++) add([rect(x*w,-d*.346,w*(.074-i*.016),d*.054)],height*(.94+i*.025),height*(.90+i*.025),"landmark",stone);
    }
  } else if (form === "arch-schematic") {
    const stone = lepcis ? "#e5e3d9" : "#eace9f";
    for(const x of [-w*.34,w*.34]) {
      add([rect(x,0,w*.161,d*.46)],height*.69,0,"landmark",stone);
      add([rect(x,0,w*.168,d*.48)],1,0,"landmark",stone);
    }
    // The surviving inscription dates the arch; this simplified opening is a symbol, not a restoration.
    const half=w*.19, spring=height*.59;
    for(let i=0;i<9;i++) {
      const dx=2*half/9, x=-half+(i+.5)*dx;
      add([rect(x,0,dx*.501,d*.43)],height*.87,spring+height*.17*Math.sqrt(Math.max(0,1-(x/half)**2)),"landmark",stone);
    }
    add([rect(0,0,w*.493,d*.49)],height,height*.855,"landmark",stone);
  } else if (form === "plaza") {
    pad([oval(0,0,w/2,d/2)]);
    for(let i=0;i<32;i++) {
      const a=i*2*Math.PI/32;
      if(i<=1||i>=31||i===15||i===16||i===17)continue;
      add([oval(Math.cos(a)*w*0.465,Math.sin(a)*d*0.465,0.65,0.65,8)],height);
    }
  } else if ((form === "theatre" || form === "theatre-no-stage")) {
    const arc = (r: number) => Array.from({length:25},(_,j)=>[Math.cos(j*Math.PI/24)*w*r,Math.sin(j*Math.PI/24)*d*r*1.65-d*.18]);
    for (let i=0;i<4;i++) {
      const r=0.48-i*0.068;
      const outer=arc(r);
      const inner=arc(r-0.068).reverse();
      add([[...outer,...inner,outer[0]]],height*(4-i)/4);
    }
    pad([oval(0,-d*.18,w*.21,d*.10)]);
    if (form === "theatre") add([rect(0,-d*.32,w*.33,d*.074)],height*.68);
  } else if (form === "circus") {
    // A chariot circus on the real plan: two near-parallel straights, one
    // semicircular end, and a straight open end closed by the starting gates.
    // Every tier shares that same open end, so the arena cannot flare.
    const halfW = w * 0.30;              // track half-width
    const west = -d * 0.46;              // the straight, open (starting) end
    const curve = d * 0.46 - halfW;      // centre of the semicircular end
    const horseshoe = (half: number) => [
      [-half, west] as number[],
      ...Array.from({ length: 25 }, (_, i) => {
        const a = Math.PI - i * Math.PI / 24;
        return [half * Math.cos(a), curve + half * Math.sin(a)];
      }),
      [half, west] as number[],
    ];
    const pave = "#e7d8b6", seat = "#d5bd93", rim = "#c8ab7e";
    add([horseshoe(halfW)], 0.4, 0, "track");
    const tiers = 6, bank = w * 0.5 - halfW;
    for (let i = 0; i < tiers; i++) {
      const inner = horseshoe(halfW + bank * i / tiers);
      const outer = horseshoe(halfW + bank * (i + 1) / tiers);
      add([[...outer, ...inner.slice().reverse(), outer[0]]], height * (i + 1) / tiers, 0, "landmark", i % 2 ? seat : pave);
    }
    // Roofed outer arcade above the top tier of seats.
    const rimOuter = horseshoe(halfW + bank), rimInner = horseshoe(halfW + bank - 3.4);
    add([[...rimOuter, ...rimInner.slice().reverse(), rimOuter[0]]], height + 3.2, height, "landmark", rim);
    // Spina down the middle of the track, with obelisks and turning posts.
    const mid = (west + curve) / 2, spine = (curve - west) * 0.30;
    add([rect(0, mid, 3.6, spine)], 2.2, 0, "landmark", pave);
    for (const y of [mid - spine, mid + spine]) add([oval(0, y, 3.9, 3.1, 10)], 3.6, 0, "landmark", pave);
    for (const y of [mid - spine * 0.42, mid + spine * 0.46]) add([rect(0, y, 1.7, 1.7)], height * 1.25, 2.2, "landmark", "#efe4c8");
    // Starting gates: a roofed block across the straight open end, with the
    // individual carceres in front of it.
    add([rect(0, west + 5, halfW + 7, 5)], height * 0.62, 0, "landmark", pave);
    add([rect(0, west + 5, halfW + 5, 3.2)], height * 0.74, height * 0.6, "landmark", rim);
    for (let i = -5; i <= 5; i++) if (i) add([rect(i * halfW * 0.17, west - 1.5, halfW * 0.05, 1.8)], height * 0.46, 0, "landmark", pave);
  } else if (form === "hippodrome") {
    // An elongated race track with a curved southern end and straight northern
    // starting gates. Deliberately omit the spina from the Herodian phase.
    const arena = (half: number, margin: number) => {
      const straight = d * 0.5 - margin;
      const tail = -straight + half;
      return [[-half, straight], [half, straight], [half, tail],
        ...Array.from({ length: 14 }, (_, i) => {
          const angle = (i + 1) * Math.PI / 14;
          return [half * Math.cos(angle), tail - half * Math.sin(angle)];
        }), [-half, straight]];
    };
    const track = arena(w * 0.39, d * 0.02);
    add([track], 0, 0, "track");
    for (let i = 0; i < 3; i++) {
      const inner = w * (0.39 + i * 0.035);
      const outer = inner + w * 0.035;
      add([rect((inner + outer) / 2, d * 0.034, (outer - inner) / 2, d * 0.405)], height * (i + 1) / 3);
    }
    for (let i = -5; i <= 5; i++) {
      if (!i) continue;
      add([rect(i * w * 0.070, d * 0.477, w * 0.024, d * 0.010)], height * 0.64);
    }
  } else if (form === "arch") {
    for(const x of [-w*0.32,w*0.32]) add([rect(x,0,w*.15,d*.44)],height*.82);
    add([rect(0,0,w*.48,d*.47)],height,height*.68);
  } else {
    pad([rect(0,0,w/2,d/2)]);
    const parts = [[-0.29,-0.14,0.17,0.28],[0.29,-0.15,0.17,0.29],[0.0,0.31,0.43,0.14]];
    for (const [x,y,hx,hy] of parts) add([rect(x*w,y*d,hx*w,hy*d)],height);
  }
  return out;
}

import type { CityScene } from "./city3d";


type Position = GeoJSON.Position;

export function pointInRing(x: number, y: number, ring: Position[]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < xi + ((xj - xi) * (y - yi)) / (yj - yi)) inside = !inside;
  }
  return inside;
}

// This seed only keeps the illustration stable from visit to visit.
function visualRandom(name: string) {
  let state = 17;
  for (const char of name) state = (Math.imul(31, state) + char.charCodeAt(0)) >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function buildIllustrativeBlocks(scene: CityScene, pilot?: { rotation: number; streetDistance: (point: [number, number]) => number; reach?: number; clearance?: number; density?: number; snap?: [number, number][][] }, textured = false): GeoJSON.FeatureCollection {
  // A scene may carry a derived pre-117 extent when its authored boundary is a
  // later circuit (Rome uses the Aurelian Wall line, built after 117).
  const source = scene.boundaryPre117 ?? scene.boundary;
  // A settlement can have more than one built-up polygon: Syracuse's blocks cover
  // the mainland and the island of Ortygia separately.
  const outlines = source.features
    .filter((feature): feature is GeoJSON.Feature<GeoJSON.Polygon> => feature.geometry.type === "Polygon")
    .map((feature) => feature.geometry);
  const area = scene.areaKm2;
  if (!outlines.length || area == null || !Number.isFinite(area) || area <= 0) return scene.buildings;

  // Both area and density vary. Larger settlements use a denser grid; the
  // result is a visual approximation, not a population or building count.
  const density = 260 + 25 * Math.log2(1 + area / 0.25);
  const styled = !!pilot || textured;
  // Rome is drawn as a packed city: more blocks, a tighter grid and fewer
  // street breaks than the other settlements.
  const packed = scene.name === "Roma";
  // Roma used to be drawn with about 24,000 block features, which is enough to
  // stall the scene on a phone. The packed look comes from the tighter grid and
  // the larger footprints, not from the raw count, so the target is lower and
  // each block is a little bigger.
  const target = Math.min(packed ? 4200 : textured ? 4500 : 8000, Math.round(area * density * (textured ? .83 : 1) * (packed ? 1.5 : 1) * (pilot?.density ?? 1)));
  const rng = visualRandom(scene.name);
  const angle = pilot ? pilot.rotation * Math.PI / 180 : rng() * Math.PI;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  const [lon, lat] = scene.center;
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  const toGrid = ([lng, phi]: Position): Position => {
    const x = (lng - lon) * kx, y = (phi - lat) * ky;
    return [x * cos + y * sin, -x * sin + y * cos];
  };
  const toLngLat = (x: number, y: number): Position => [lon + (x * cos - y * sin) / kx, lat + (x * sin + y * cos) / ky];
  const rims = outlines.map((outline) => outline.coordinates[0].map(toGrid)).filter((ring) => ring.length);
  const holes = outlines.flatMap((outline) => outline.coordinates.slice(1).map((ring) => ring.map(toGrid)));
  if (!rims.length) return scene.buildings;
  const xs = rims.flat().map(([x]) => x), ys = rims.flat().map(([, y]) => y);
  const ringArea = (ring: Position[]) => Math.abs(ring.reduce((sum, [x, y], i) => {
    const [u, v] = ring[(i + 1) % ring.length];
    return sum + x * v - y * u;
  }, 0)) / 2;
  const drawableArea = rims.reduce((sum, ring) => sum + ringArea(ring), 0) - holes.reduce((sum, ring) => sum + ringArea(ring), 0);
  // Authored footprints sometimes cover only the compact part of a larger
  // settlement. Size the grid to the actual drawing area, not its metadata.
  const spacing = Math.max(packed ? 15 : pilot ? 15 : 13, Math.sqrt(Math.max(1, drawableArea) / target) * (packed ? 0.88 : pilot ? 0.72 : 0.64));
  // Where the lanes are a schematic grid, the lattice is snapped to them: a whole
  // number of rows fits between two lanes, and the rows are phased so a lane falls
  // in the gap between rows instead of through a row of houses. Spacing moves by
  // less than one row, so the packed look is unchanged.
  let stepX = spacing, stepY = spacing, phaseX = 0, phaseY = 0;
  if (pilot?.snap?.length) {
    const along: number[] = [], across: number[] = [];
    for (const points of pilot.snap) {
      if (points.length < 2) continue;
      const a = toGrid(points[0]), b = toGrid(points[points.length - 1]);
      if (Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1])) along.push((a[1] + b[1]) / 2);
      else across.push((a[0] + b[0]) / 2);
    }
    const snapAxis = (values: number[]) => {
      if (values.length < 2) return { step: spacing, phase: 0 };
      const sorted = [...values].sort((p, q) => p - q);
      const gaps = sorted.slice(1).map((v, i) => v - sorted[i]).filter((g) => g > 1).sort((p, q) => p - q);
      const lane = gaps.length ? gaps[Math.floor(gaps.length / 2)] : 95;
      const rows = Math.max(1, Math.round(lane / spacing));
      const step = lane / rows;
      // A lane at coordinate L must sit halfway between two rows: L/step - phase = k + 0.5.
      const frac = ((sorted[0] / step) % 1 + 1) % 1;
      return { step, phase: frac - 0.5 };
    };
    const a = snapAxis(along), b = snapAxis(across);
    stepY = a.step; phaseY = a.phase;
    stepX = b.step; phaseX = b.phase;
  }
  const maxRadius = Math.max(...rims.flat().map(([x, y]) => Math.hypot(x, y)));
  // Each polygon is scored around its own centre, so a small separate quarter
  // (Syracuse's island) keeps its blocks instead of losing them all to the
  // mainland when the candidate list is trimmed.
  const rimMeta = rims.map((ring) => {
    const cx = ring.reduce((sum, [x]) => sum + x, 0) / ring.length;
    const cy = ring.reduce((sum, [, y]) => sum + y, 0) / ring.length;
    return { cx, cy, radius: Math.max(...ring.map(([x, y]) => Math.hypot(x - cx, y - cy))) || 1 };
  });
  const candidates: { score: number; parts: GeoJSON.Feature<GeoJSON.Polygon>[]; roofs: GeoJSON.Feature<GeoJSON.Polygon>[] }[] = [];
  // Illustrative facade and tile palette, separate from historical map colors.
  // Rome is a patchwork of stone, plaster and tile rather than one terracotta
  // field: pale travertine fronts, washed plaster, and roofs that range from new
  // tile to weathered grey-brown.
  const judean = scene.name === "Hierosolyma";
  const walls = judean
    ? ["#e9e1cc", "#efe8d6", "#ded5bd", "#e4dac4", "#d7ccb2", "#f1ead9", "#eae1c9", "#dbd0b7"]
    : scene.name === "Alexandria (Aegyptus)"
    ? ["#f7f3e8", "#f1ebdb", "#faf6ee", "#e9e0cc", "#f2e9d6", "#e4d9c2", "#efe7d5", "#ded2b8", "#f5efdf", "#e8dcc4"]
    : scene.name === "Carthago"
    ? ["#efe7d4", "#f2ead9", "#e6dcc6", "#eadfc9", "#dfd2b8", "#f0e4cd", "#e3d3b6", "#d8c8ad", "#f4ecdc", "#e8d8bd"]
    : scene.name === "Lepcis Magna"
    ? ["#e9e0cc", "#d8d2c1", "#eee8da", "#bdb5a4", "#e2cfb4", "#d1c2a6", "#daccb4", "#c5b69f"]
    : scene.name === "Roma"
    ? ["#efe3c6", "#e8d5b0", "#e0d4bd", "#f2e6c9", "#d9cdb6", "#d3b18c", "#cfc0a6", "#e6c39b", "#c8b9a2", "#dbcbaa"]
    : ["#e8d5b0", "#e0d4bd", "#f0dfba", "#d3b18c", "#e6c39b", "#dbcbaa", "#ecd0a8", "#c1a284"];
  const roofTones = judean
    // A Judean roof is flat stone, not tile: the flat cap keeps the town pale from
    // above instead of turning it into another Italian town of terracotta hips.
    ? ["#d3c7ac", "#dbd0b6", "#c9bca1", "#dfd5bd", "#cec2a6"]
    : scene.name === "Alexandria (Aegyptus)"
    ? ["#a8532f", "#b5633f", "#c07a55", "#8f5b40", "#b98d63", "#9c7a5c", "#a8613f", "#8a4c33"]
    : scene.name === "Roma"
    ? ["#a5533e", "#b36346", "#c98d6a", "#c8b9a2", "#9d8b78", "#b7a58e", "#c9734d", "#d0a682", "#8f6a55", "#b46a4a"]
    : ["#a5533e", "#b36346", "#c37a56", "#995844", "#c08d64", "#9a795f", "#b8573c", "#c9734d"];

  for (let row = Math.floor(Math.min(...ys) / spacing); row <= Math.ceil(Math.max(...ys) / spacing); row++) {
    for (let column = Math.floor(Math.min(...xs) / spacing); column <= Math.ceil(Math.max(...xs) / spacing); column++) {
      // Whole-row and whole-column thinning leaves long empty strips between the
      // streets; where a street grid sets the layout, thin block by block instead.
      if (packed ? (row % 9 === 0 || column % 11 === 0 || ((row+3) % 17 === 0 && column % 4 === 0))
                : pilot ? rng() < 0.14
                : row % 5 === 0 || column % 6 === 0) continue;
      // Where the lattice is snapped to a lane grid, a house may use only the
      // middle of its cell: the lane itself has width, and a block that grew to
      // the cell edge - or was nudged into it - would be drawn across the lane.
      const jitter = pilot?.snap?.length ? 0.03 : 0.18;
      const x = (column + phaseX + (rng() - 0.5) * jitter) * stepX;
      const y = (row + phaseY + (rng() - 0.5) * jitter) * stepY;
      const cellX = pilot?.snap?.length ? Math.max(2.5, stepX / 2 - 5.5) : 35 / 2;
      const cellY = pilot?.snap?.length ? Math.max(2.5, stepY / 2 - 5.5) : 26 / 2;
      const halfLength = Math.min(cellX, Math.min(35, spacing * (0.46 + rng() * 0.26)) / 2);
      const halfWidth = Math.min(cellY, Math.min(26, spacing * (0.39 + rng() * 0.22)) / 2);
      const corners = [[x - halfLength, y - halfWidth], [x + halfLength, y - halfWidth],
        [x + halfLength, y + halfWidth], [x - halfLength, y + halfWidth]];
      if (!corners.every(([px, py]) => rims.some((ring) => pointInRing(px, py, ring)) && !holes.some((ring) => pointInRing(px, py, ring)))) continue;
      const center = toLngLat(x,y);
      // A separate built-up polygon can sit away from the drawn street network
      // (Syracuse's island of Ortygia), so the street rule only governs the main
      // polygon.
      const onSecondaryPolygon = rims.length > 1 && !pointInRing(x, y, rims[0]) && rims.slice(1).some((ring) => pointInRing(x, y, ring));
      if (pilot && !onSecondaryPolygon) {
        const distance = pilot.streetDistance(center as [number, number]);
        // Blocks hug the drawn streets. A schematic landscape carries no real street
        // network, so anything past its reach would be a house with no street and,
        // at a coastal city, could stand in the water.
        if (distance < Math.max(halfLength, halfWidth) + (pilot.clearance ?? 9)) continue;
        if (pilot.reach != null && distance > pilot.reach) continue;
      }
      const footprint = corners.map(([px, py]) => toLngLat(px, py));
      footprint.push(footprint[0]);
      // Retain more blocks in the center, with street breaks and lower density toward the edge.
      const owner = rims.length > 1 ? Math.max(0, rims.findIndex((ring) => pointInRing(x, y, ring))) : 0;
      const meta = rimMeta[owner] ?? { cx: 0, cy: 0, radius: maxRadius };
      const score = rng() - 0.45 * Math.hypot(x - meta.cx, y - meta.cy) / meta.radius;
      const height = Math.round((6 + 10 * rng()) * 10) / 10;
      const variant = styled ? (Math.imul(row, 0x27d4eb2d) ^ Math.imul(column, 0x165667b1)) >>> 0 : 0;
      // Rome grows outward from the Forum. Each block carries the year it appears,
      // so the timeline can add and drop blocks by attribute instead of rebuilding
      // the city: the core stands from 79 BC, the edges fill in toward AD 117.
      const reach = Math.hypot(x - meta.cx, y - meta.cy) / meta.radius;
      // The growth starts before the timeline opens, not at 79 BC: Rome was a
      // built city long before that, and leaving 105-80 BC empty showed monuments
      // standing in a field. The core is present at the first selectable year and
      // the edges still fill in toward AD 117, so earlier years stay sparse.
      const built = packed
        ? Math.round(-200 + Math.pow(Math.max(0, reach - 0.35) / 0.65, 1.3) * 317 + ((variant >>> 3) % 11) - 5)
        : undefined;
      const houseHeight = styled ? Math.round(height * (0.66+(variant&3)*0.09)*10)/10 : height;
      const properties = { ...(scene.destroyedFrom != null ? { until: scene.destroyedFrom } : {}), height: houseHeight, ...(styled ? {tone: walls[(variant >>> 7) % walls.length]} : {}), ...(built === undefined ? {} : { built }), kind: "simulated", name: "Illustrative building block" };
      // Use the existing extrusion layer and only a few rectangular caps. No new images or custom mesh.
      const parts: GeoJSON.Feature<GeoJSON.Polygon>[] = [];
      const roofs: GeoJSON.Feature<GeoJSON.Polygon>[] = [];
      const roofTone = roofTones[(variant >>> 18) % roofTones.length];
      // A roof here is a stepped hip: three shrinking tiers above the walls read as
      // pitched tile from above and in oblique view, on the existing extrusion layer.
      const pitched = (ox: number, oy: number, hx: number, hy: number, base: number, rise: number, props: Record<string, unknown>) => {
        const steps: [number, number, number, number][] = judean
          ? [[0.99, 0.99, 0, 1]]
          : [[0.985, 0.985, 0, 0.30], [0.84, 0.70, 0.30, 0.68], [0.62, 0.38, 0.68, 1]];
        for (const [fx, fy, from, to] of steps) {
          roofs.push({ type: "Feature", geometry: { type: "Polygon", coordinates: [[[ox-hx*fx,oy-hy*fy],[ox+hx*fx,oy-hy*fy],[ox+hx*fx,oy+hy*fy],[ox-hx*fx,oy+hy*fy],[ox-hx*fx,oy-hy*fy]].map(([dx, dy]) => toLngLat(x+dx, y+dy))] },
            properties: { ...props, roof: true, tone: roofTone, height: Math.round((base + rise*to)*10)/10, base: Math.round((base + rise*from)*10)/10 } });
        }
      };
      const slab = (x0: number, y0: number, x1: number, y1: number, props: Record<string, unknown>): GeoJSON.Feature<GeoJSON.Polygon> =>
        ({ type: "Feature", geometry: { type: "Polygon", coordinates: [[[x+x0,y+y0],[x+x1,y+y0],[x+x1,y+y1],[x+x0,y+y1],[x+x0,y+y0]].map(([px, py]) => toLngLat(px, py))] }, properties: props });
      const roofShare = judean ? 8 : scene.name === "Roma" ? 5 : scene.name === "Carthago" ? 8 : textured ? 2 : 4;
      const roofed = styled && (variant >>> 13) % 10 < roofShare;
      // Some houses wrap a small court: four wings around an open garden, which
      // reads as the peristyle courtyard of a Roman town house.
      const court = styled && halfLength > 5 && halfWidth > 4.2 && (variant >>> 21) % 5 === 0;
      if (court) {
        const cx = Math.max(1.6, halfLength * 0.36), cy = Math.max(1.4, halfWidth * 0.36);
        const wing = (height: number, tone: string) => ({ ...properties, height, tone });
        parts.push(slab(-halfLength, cy, halfLength, halfWidth, wing(houseHeight, walls[(variant >>> 7) % walls.length])));
        parts.push(slab(-halfLength, -halfWidth, halfLength, -cy, wing(Math.round(houseHeight*0.9*10)/10, walls[(variant >>> 11) % walls.length])));
        parts.push(slab(-halfLength, -cy, -cx, cy, wing(Math.round(houseHeight*0.84*10)/10, walls[(variant >>> 15) % walls.length])));
        parts.push(slab(cx, -cy, halfLength, cy, wing(Math.round(houseHeight*0.94*10)/10, walls[(variant >>> 19) % walls.length])));
        parts.push(slab(-cx, -cy, cx, cy, { kind: "simulated", name: "Courtyard garden", height: 0.6, tone: "#94a173", courtyard: true }));
        if (roofed) {
          pitched(0, (cy + halfWidth)/2, halfLength, (halfWidth - cy)/2, houseHeight, 1.4, properties);
          pitched(0, -(cy + halfWidth)/2, halfLength, (halfWidth - cy)/2, Math.round(houseHeight*0.9*10)/10, 1.4, properties);
        }
      } else {
        parts.push({ type: "Feature", geometry: { type: "Polygon", coordinates: [footprint] }, properties });
        if (roofed) pitched(0, 0, halfLength, halfWidth, houseHeight, 1.7, properties);
      }
      candidates.push({ score, parts, roofs });
    }
  }
  candidates.sort((a, b) => b.score - a.score);
  const selected = candidates.slice(0, target);
  const features = selected.flatMap(({ parts, roofs }) => [...parts, ...roofs]);
  if (pilot && scene.name === "Ephesus") features.push(...stadiumApproachBlocks(rims, toGrid, toLngLat, walls, roofTones));
  return { type: "FeatureCollection", features };
}

// A few illustrative groups across the lower approach, not a widened boundary,
// a street reconstruction, or a claim about where ancient houses stood.
function stadiumApproachBlocks(rings: Position[][], toGrid: (p: Position) => Position,
  toLngLat: (x: number, y: number) => Position, walls: string[], roofs: string[]) {
  const features: GeoJSON.Feature<GeoJSON.Polygon>[] = [];
  const rng = visualRandom("Ephesus lower stadium approach");
  const groups = [
    { center:[27.34278,37.94365], rows:4, columns:5 },
    { center:[27.34312,37.94437], rows:4, columns:6 },
    { center:[27.34428,37.94489], rows:4, columns:5 },
    { center:[27.34478,37.94547], rows:3, columns:4 },
  ];
  for (const { center, rows, columns } of groups) {
    const [gx, gy] = toGrid(center);
    for (let row=0; row<rows; row++) for (let col=0; col<columns; col++) {
      const edge = row === 0 || row === rows-1 || col === 0 || col === columns-1;
      if (rng() < (edge ? 0.38 : 0.16)) continue;
      const x = gx + 17*(col-(columns-1)/2+(rng()-.5)*.5);
      const y = gy + 18*(row-(rows-1)/2+(rng()-.5)*.5);
      const hx = 4 + 2.2*rng(), hy = 3.5 + 1.8*rng();
      if ([[-hx,-hy],[hx,-hy],[hx,hy],[-hx,hy]].some(([dx,dy]) => pointInRing(x+dx,y+dy,rings[0]))) continue;
      const footprint = (a:number,b:number) => [[[-a,-b],[a,-b],[a,b],[-a,b],[-a,-b]].map(([dx,dy])=>toLngLat(x+dx,y+dy))];
      const height = Math.round((5.5 + 5*rng())*10)/10;
      const properties = { kind:"simulated", name:"Illustrative building block", height, tone:walls[Math.floor(rng()*walls.length)] };
      features.push({ type:"Feature", geometry:{type:"Polygon",coordinates:footprint(hx,hy)}, properties });
      if (rng() < .44) features.push({ type:"Feature", geometry:{type:"Polygon",coordinates:footprint(hx*.98,hy*.98)}, properties:{...properties,roof:true,tone:roofs[Math.floor(rng()*roofs.length)],height:height+.8,base:height} });
    }
  }
  return features;
}

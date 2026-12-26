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
  if (form === "rock-cut-amphitheatre") {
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
    const path = (n:number) => horseshoe(19+n*2.95,d*.359,-d*.47-n*.33);
    const track = path(0);
    add([[...track,track[0]]],0,0,"track");
    for(let i=0;i<5;i++) {
      const outer=path(i+1).slice(1), inner=path(i).slice(1).reverse();
      // Replace the duplicated west-start corner, keeping the western end open.
      const rim=[...outer,[-(19+(i+1)*2.95),-d*.47-(i+1)*.33],[-(19+i*2.95),-d*.47-i*.33],...inner,outer[0]];
      add([rim],height*(i+1)/5,0,"landmark",i%2?"#e4d4b1":"#c9ba9d");
    }
    const gateY=-d*.447, stone="#e5d2a9";
    for(const x of [w*.245,w*.415]) add([rect(x,gateY,w*.045,2.5)],height*.87,0,"landmark",stone);
    add([rect(w*.33,gateY,w*.13,2.5)],height,height*.69,"landmark",stone);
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
    const stone = lepcis ? "#e8e7dd" : "#eee0c2", lower = lepcis ? "#b8b8af" : "#ceb991";
    add([rect(0,0,w*.49,d*.49)],.7,0,"landmark",lower);
    add([rect(-w*.35,0,w*.10,d*.45)],height*.8,.7,"landmark",lower);
    const posts=monument.mass.posts ?? 19;
    const r=Math.min(.67,w*.044);
    for(let i=0;i<posts;i++) add([oval(w*.33,d*(i/(posts-1)-.5)*.9,r,r,6)],height*.82,.7,"landmark",stone);
    add([rect(0,0,w*.48,d*.48)],height*.91,height*.8,"landmark",stone);
    add([rect(0,0,w*.32,d*.475)],height,height*.9,"landmark","#ae6849");
  } else if (form === "temple") {
    add([rect(0,0,w/2,d/2)], 2.1);
    add([rect(0,0,w*0.27,d*0.36)], height*0.78, 2.1);
    for (const x of [-w*0.39,w*0.39]) for (let i=0;i<9;i++) {
      add([oval(x,d*(i-4)*0.105,w*0.025,w*0.025,8)],height*0.76,2.1);
    }
    for (const y of [-d*0.42,d*0.42]) for (let i=-2;i<=2;i++) {
      add([oval(i*w*0.124,y,w*0.025,w*0.025,8)],height*0.76,2.1);
    }
    add([rect(0,0,w*0.44,d*0.45)], height, height*0.76);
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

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
  const add = (rings: number[][][], top: number, base = 0, kind = "landmark") => {
    out.push({type:"Feature", geometry:{type:"Polygon",coordinates:rings.map(r => r.map(toLngLat))},
      properties:{name:monument.title,monumentId:monument.id,from:monument.from,height:top-base,base,kind,later:false,approximate:true}});
  };
  const pad = (rings: number[][][]) => add(rings, 0.7, 0, "open");
  if (form === "temple") {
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

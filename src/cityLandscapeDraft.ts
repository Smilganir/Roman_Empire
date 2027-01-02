import type { Map } from "maplibre-gl";
import { pointInRing } from "./cityBlocks";

export type PilotLandscape = { rotation: number; density?: number; streets: { name: string; way: string; width: number; points: [number, number][] }[] };
type Point = [number, number];
const treeSprite = "city-tree-canopy-v1";

export async function loadPilotLandscape(name: string): Promise<PilotLandscape | undefined> {
  if (name === "Ephesus") return (await import("./landscapeEphesus")).default;
  if (name === "Lepcis Magna") return (await import("./landscapeLepcis")).default;
  if (name === "Carthago") return (await import("./landscapeCarthago")).default;
  if (name === "Caesarea Maritima") return (await import("./landscapeCaesarea")).default;
  if (name === "Ostia") return (await import("./landscapeOstia")).default;
  return undefined;
}

/** A schematic street grid for a city whose streets are not traced from a
 * survey: two families of parallel streets across the drawn outline, turned to
 * the city's own street bearing. Illustrative, and the city's card says so. */
export function schematicLandscape(boundary: GeoJSON.FeatureCollection, bearing: number, spacing = 95,
  mains?: { mainEvery?: number; mainWidth?: number; laneWidth?: number; avenue?: { name: string; width: number } }): PilotLandscape {
  const polygon = boundary.features.find(f => f.geometry.type === "Polygon");
  const ring = polygon && polygon.geometry.type === "Polygon" ? polygon.geometry.coordinates[0] as Point[] : undefined;
  if (!ring?.length) return { rotation: bearing, density: 3, streets: [] };
  const xs = ring.map(p => p[0]), ys = ring.map(p => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const lat = (minY + maxY) / 2, kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  const radius = Math.max((maxX - minX) * kx, (maxY - minY) * ky) / 2 + 150;
  const streets: PilotLandscape["streets"] = [];
  for (let family = 0; family < 2; family++) {
    const theta = bearing * Math.PI / 180 + family * Math.PI / 2;
    const ux = Math.sin(theta), uy = Math.cos(theta);
    const vx = Math.cos(theta), vy = -Math.sin(theta);
    let index = 0;
    for (let offset = -radius; offset <= radius; offset += spacing, index++) {
      const ox = cx + (vx * offset) / kx, oy = cy + (vy * offset) / ky;
      // A Hellenistic grid has an order to it: a wide avenue on the main axis and
      // a wider street every few blocks, with the lanes between them narrow. The
      // `way` stays "schematic-grid" so the water cut still treats them as one grid.
      const avenue = mains?.avenue && family === 1 && Math.abs(offset) <= spacing * 0.5 ? mains.avenue : undefined;
      const main = !avenue && mains?.mainEvery && index % mains.mainEvery === 0;
      streets.push({ name: avenue?.name ?? "", way: "schematic-grid",
        width: avenue ? avenue.width : main ? (mains?.mainWidth ?? 8) : (mains?.laneWidth ?? 8), points: [
        [ox - (ux * radius) / kx, oy - (uy * radius) / ky],
        [ox + (ux * radius) / kx, oy + (uy * radius) / ky],
      ]});
    }
  }
  return { rotation: bearing, density: 3, streets };
}

export function nearestStreet(landscape: PilotLandscape, [lon,lat]: Point) {
  let dist = Infinity;
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  for (const {points} of landscape.streets) for (let i=1;i<points.length;i++) {
    const [x0,y0] = [(points[i-1][0]-lon)*kx,(points[i-1][1]-lat)*ky];
    const [x1,y1] = [(points[i][0]-lon)*kx,(points[i][1]-lat)*ky];
    const dx=x1-x0,dy=y1-y0, span=dx*dx+dy*dy;
    const t=span ? Math.max(0,Math.min(1,-(x0*dx+y0*dy)/span)) : 0;
    dist=Math.min(dist,Math.hypot(x0+t*dx,y0+t*dy));
  }
  return dist;
}

export function streetCollection(pilot: PilotLandscape): GeoJSON.FeatureCollection<GeoJSON.LineString> {
  return { type:"FeatureCollection", features:pilot.streets.map(({name,way,width,points})=>({type:"Feature",
    properties:{name,way,width}, geometry:{type:"LineString",coordinates:points}})) };
}

/** Cut projected street lines to the drawn city outline: a network traced from
 * insula polygons runs on past the built area and would pave the countryside. */
export function clipStreetsToBoundary(streets: GeoJSON.FeatureCollection<GeoJSON.LineString>, boundary: GeoJSON.FeatureCollection): GeoJSON.FeatureCollection<GeoJSON.LineString> {
  const rings = boundary.features.flatMap(f => f.geometry.type === "Polygon" ? [f.geometry.coordinates[0]] : []);
  if (!rings.length) return streets;
  const inside = ([x, y]: Point) => rings.some(ring => pointInRing(x, y, ring));
  const features: GeoJSON.Feature<GeoJSON.LineString>[] = [];
  for (const feature of streets.features) {
    const points = feature.geometry.coordinates as Point[];
    let run: Point[] = [];
    const flush = () => {
      if (run.length > 1) features.push({ type: "Feature", properties: feature.properties, geometry: { type: "LineString", coordinates: run } });
      run = [];
    };
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i-1], [x1, y1] = points[i];
      const kx = 111320 * Math.cos(y0 * Math.PI / 180), ky = 110540;
      const steps = Math.max(1, Math.ceil(Math.hypot((x1-x0)*kx, (y1-y0)*ky) / 25));
      for (let k = i > 1 ? 1 : 0; k <= steps; k++) {
        const point: Point = [x0 + (x1-x0)*k/steps, y0 + (y1-y0)*k/steps];
        if (inside(point)) run.push(point); else flush();
      }
    }
    flush();
  }
  return { type: "FeatureCollection", features };
}

export function treeCollection(pilot: PilotLandscape, boundary: GeoJSON.FeatureCollection, reserved: GeoJSON.FeatureCollection): GeoJSON.FeatureCollection<GeoJSON.Point> {
  const region=boundary.features.find(f=>f.geometry.type==="Polygon")?.geometry;
  if (region?.type !== "Polygon") return {type:"FeatureCollection",features:[]};
  const blockRings = reserved.features.flatMap(f=>f.geometry.type==="Polygon"?[f.geometry.coordinates[0]]:[]);
  // Bounding box per block ring: the ring test is the hot loop of a city load
  // (thousands of candidate trees against thousands of footprints), and a box
  // rejects almost all of them in four comparisons. Same trees, same order.
  const blockBoxes = blockRings.map(r => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of r) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return [x0, y0, x1, y1];
  });
  const features: GeoJSON.Feature<GeoJSON.Point>[] = [];
  let sequence=0;
  const add = ([x,y]: Point, size: number) => {
    const kx=111320*Math.cos(y*Math.PI/180), ky=110540;
    if (!pointInRing(x,y,region.coordinates[0]) || region.coordinates.slice(1).some(r=>pointInRing(x,y,r)) ||
        blockRings.some((r,i)=>{ const b=blockBoxes[i]; return x>=b[0] && x<=b[2] && y>=b[1] && y<=b[3] && pointInRing(x,y,r); }) ||
        features.some(f=>Math.hypot((f.geometry.coordinates[0]-x)*kx,(f.geometry.coordinates[1]-y)*ky)<12)) return;
    features.push({type:"Feature", geometry:{type:"Point",coordinates:[x,y]}, properties:{size,tint:sequence%3}});
  };
  for(const road of pilot.streets) {
    let next=12;
    for(let i=1;i<road.points.length;i++) {
      const [lng,lat]=road.points[i-1], kx=111320*Math.cos(lat*Math.PI/180),ky=110540;
      const dx=(road.points[i][0]-lng)*kx,dy=(road.points[i][1]-lat)*ky,length=Math.hypot(dx,dy);
      if(length<.2)continue;
      const buffer=road.width/2+3.3;
      for(let off=next;off<length;off+=19) {
        const side=sequence++%2?1:-1, f=off/length;
        add([lng+(f*dx+side*buffer*dy/length)/kx,lat+(f*dy-side*buffer*dx/length)/ky],0.82+sequence%5*.075);
      }
      next=((next-length)%19+19)%19;
    }
  }
  return {type:"FeatureCollection",features:features.slice(0,340)};
}

// Shared atlas sprite, reused by every tree. World positions are unique; the
// crown and trunk art is uploaded once and batched by MapLibre's symbol layer.
// A cluster of overlapping blobs rather than one ellipse, so a tree does not
// read as a lollipop at city zoom.
const cypressSprite = "city-cypress";
/**
 * A cypress for the Levant: a narrow dark column of foliage instead of the round
 * crown used for Italian and Greek planting, so a Judean street does not read as
 * a suburb of Rome.
 */
export function ensureCypressSprite(map: Map) {
  if (map.hasImage(cypressSprite)) return cypressSprite;
  const surface=document.createElement("canvas"); surface.width=32; surface.height=56;
  const ctx=surface.getContext("2d");
  if (!ctx) return undefined;
  ctx.fillStyle="rgba(52,46,34,0.20)";
  ctx.beginPath();ctx.ellipse(16,53.5,7.4,2.2,0,0,2*Math.PI);ctx.fill();
  ctx.fillStyle="#4a3a29";
  ctx.fillRect(15,47,2,6);
  // A cypress is a narrow flame: broad at the base, tapering to a spire, with the
  // crown about half the sprite's width so it still reads as a tree at city zoom.
  const bands:[number,number,number,number,string][]=[
    [16,40,11.0,8.0,"#39492f"],[16,33.5,10.0,8.2,"#3f5034"],[16,27,8.8,7.8,"#45573a"],
    [16,21,7.2,7.0,"#4b5e3f"],[16,16,5.4,6.0,"#526646"],[16,11.5,3.6,5.0,"#586d4a"],
    [16,8,1.9,3.4,"#5e744f"]];
  for(const [cx,cy,rx,ry,fill] of bands){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,2*Math.PI);ctx.fill();}
  ctx.fillStyle="rgba(150,164,120,0.30)";
  ctx.beginPath();ctx.ellipse(19.6,29,3.0,11,-0.05,0,2*Math.PI);ctx.fill();
  map.addImage(cypressSprite,ctx.getImageData(0,0,32,56),{pixelRatio:2});
  return cypressSprite;
}

export function ensureTreeSprite(map: Map) {
  if (map.hasImage(treeSprite)) return treeSprite;
  const surface=document.createElement("canvas"); surface.width=40; surface.height=48;
  const ctx=surface.getContext("2d");
  if (!ctx) return undefined;
  ctx.fillStyle="rgba(58,52,36,0.18)";
  ctx.beginPath();ctx.ellipse(20,45,9.2,2.6,0,0,2*Math.PI);ctx.fill();
  ctx.fillStyle="#5d4834";
  ctx.beginPath();ctx.moveTo(18.7,46);ctx.lineTo(19.5,26);ctx.lineTo(22.3,26);ctx.lineTo(22.1,46);ctx.closePath();ctx.fill();
  ctx.strokeStyle="#5d4834";ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(20.8,30.5);ctx.lineTo(15.9,24.6);ctx.moveTo(21,29.5);ctx.lineTo(25.2,24.2);ctx.stroke();
  const blobs:[number,number,number,number,number,string][]=[
    [20,17.4,13.4,12.2,-0.2,"#46583f"],[14.2,20.8,8.4,7.4,-0.5,"#4d6044"],[25.8,20.4,8,7.2,0.4,"#516647"],
    [17.4,11.6,7.3,6.6,-0.3,"#5d7250"],[23.4,12.8,6.4,6,0.3,"#63795a"],[14.8,14.4,4.8,4.4,-0.6,"#6d8462"],
    [22.2,16.9,4.2,4,0.2,"#748a68"]];
  for(const [cx,cy,rx,ry,rot,fill] of blobs){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,rot,0,2*Math.PI);ctx.fill();}
  map.addImage(treeSprite,ctx.getImageData(0,0,40,48),{pixelRatio:2});
  return treeSprite;
}

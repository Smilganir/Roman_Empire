import type { Map } from "maplibre-gl";
import { pointInRing } from "./cityBlocks";

export type PilotLandscape = { rotation: number; streets: { name: string; way: string; width: number; points: [number, number][] }[] };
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

export function treeCollection(pilot: PilotLandscape, boundary: GeoJSON.FeatureCollection, reserved: GeoJSON.FeatureCollection): GeoJSON.FeatureCollection<GeoJSON.Point> {
  const region=boundary.features.find(f=>f.geometry.type==="Polygon")?.geometry;
  if (region?.type !== "Polygon") return {type:"FeatureCollection",features:[]};
  const blockRings = reserved.features.flatMap(f=>f.geometry.type==="Polygon"?[f.geometry.coordinates[0]]:[]);
  const features: GeoJSON.Feature<GeoJSON.Point>[] = [];
  let sequence=0;
  const add = ([x,y]: Point, size: number) => {
    const kx=111320*Math.cos(y*Math.PI/180), ky=110540;
    if (!pointInRing(x,y,region.coordinates[0]) || region.coordinates.slice(1).some(r=>pointInRing(x,y,r)) ||
        blockRings.some(r=>pointInRing(x,y,r)) || features.some(f=>Math.hypot((f.geometry.coordinates[0]-x)*kx,(f.geometry.coordinates[1]-y)*ky)<12)) return;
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
export function ensureTreeSprite(map: Map) {
  if (map.hasImage(treeSprite)) return treeSprite;
  const surface=document.createElement("canvas"); surface.width=28; surface.height=42;
  const ctx=surface.getContext("2d");
  if (!ctx) return undefined;
  ctx.fillStyle="#654f39"; ctx.fillRect(12,29,3,11);
  ctx.fillStyle="#536348";
  ctx.beginPath();ctx.ellipse(14,19,10.5,15,-.17,0,2*Math.PI);ctx.fill();
  ctx.fillStyle="#748356";
  ctx.beginPath();ctx.ellipse(11,16,7.5,11,-.24,0,2*Math.PI);ctx.fill();
  ctx.fillStyle="#8b9660";
  ctx.beginPath();ctx.ellipse(9,13,4.4,7.3,-.34,0,2*Math.PI);ctx.fill();
  map.addImage(treeSprite,ctx.getImageData(0,0,28,42),{pixelRatio:2});
  return treeSprite;
}

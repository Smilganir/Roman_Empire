import { pointInRing } from "./cityBlocks";

type P = GeoJSON.Position;
type Ring = P[];
type Shape = { rings: Ring[]; water: boolean; x0: number; y0: number; x1: number; y1: number };

function shape(rings: Ring[], water: boolean): Shape | null {
  const rim = rings[0];
  if (!rim || rim.length < (water ? 4 : 2)) return null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of rim) {
    x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
  }
  return { rings, water, x0, y0, x1, y1 };
}

function shapes(features: GeoJSON.Feature[], water: boolean): Shape[] {
  return features.flatMap(({ geometry: g }) => {
    if (!g) return [];
    const rings = water ? (g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : []) :
      (g.type === "LineString" ? [[g.coordinates]] : g.type === "MultiLineString" ? g.coordinates.map(r => [r]) : []);
    return rings.map(r => shape(r, water)).filter((s): s is Shape => s != null);
  });
}

function intersects(a: P, b: P, c: P, d: P) {
  if (Math.max(a[0], b[0]) < Math.min(c[0], d[0]) || Math.max(c[0], d[0]) < Math.min(a[0], b[0]) ||
      Math.max(a[1], b[1]) < Math.min(c[1], d[1]) || Math.max(c[1], d[1]) < Math.min(a[1], b[1])) return false;
  const side = (p: P, q: P, r: P) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  return side(a, b, c) * side(a, b, d) <= 0 && side(c, d, a) * side(c, d, b) <= 0;
}

function crosses(block: Shape, mask: Shape) {
  if (block.x1 < mask.x0 || block.x0 > mask.x1 || block.y1 < mask.y0 || block.y0 > mask.y1) return false;
  const [footprint] = block.rings;
  const [rim, ...holes] = mask.rings;
  if (mask.water && footprint.some(([x, y]) => pointInRing(x, y, rim) && !holes.some(hole => pointInRing(x, y, hole)))) return true;
  // Also catches a pond entirely inside a block, narrow rivers crossing without
  // touching a block corner, and blocks that cross a water-polygon hole's edge.
  if (rim.some(([x, y]) => pointInRing(x, y, footprint))) return true;
  for (const ring of mask.rings) for (let i = 1; i < ring.length; i++) {
    for (let j = 1; j < footprint.length; j++) {
      if (intersects(ring[i - 1], ring[i], footprint[j - 1], footprint[j])) return true;
    }
  }
  return false;
}

export function cityWaterMask(water: GeoJSON.Feature[], streams: GeoJSON.Feature[]) {
  const mask = [...shapes(water, true), ...shapes(streams, false)];
  return (buildings: GeoJSON.FeatureCollection): GeoJSON.FeatureCollection => {
    const features = buildings.features.filter(feature => !shapes([feature], true).some(block => mask.some(water => crosses(block, water))));
    return features.length === buildings.features.length ? buildings : { type: "FeatureCollection", features };
  };
}

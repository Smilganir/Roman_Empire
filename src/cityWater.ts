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


/** A point is on mapped water when it falls inside a water polygon (outside its
 * holes) or within a few metres of a mapped waterway line. Street planting
 * follows the street lines, so a riverside street's trees would otherwise stand
 * in the river. */
export function cityWaterPoints(water: GeoJSON.Feature[], streams: GeoJSON.Feature[]) {
  const mask = [...shapes(water, true), ...shapes(streams, false)];
  const onWater = ([x, y]: P) => {
    const kx = 111320 * Math.cos((y * Math.PI) / 180), ky = 110540;
    return mask.some(shape => {
      const [rim, ...holes] = shape.rings;
      if (shape.water) {
        if (!pointInRing(x, y, rim) || holes.some(hole => pointInRing(x, y, hole))) return false;
        return true;
      }
      for (const ring of shape.rings) for (let i = 1; i < ring.length; i++) {
        const [ax, ay] = ring[i - 1], [bx, by] = ring[i];
        const dx = (bx - ax) * kx, dy = (by - ay) * ky;
        const length = dx * dx + dy * dy;
        const t = length ? Math.max(0, Math.min(1, (((x - ax) * kx) * dx + ((y - ay) * ky) * dy) / length)) : 0;
        if (Math.hypot((x - ax) * kx - t * dx, (y - ay) * ky - t * dy) <= 4) return true;
      }
      return false;
    });
  };
  return (points: GeoJSON.FeatureCollection<GeoJSON.Point>): GeoJSON.FeatureCollection<GeoJSON.Point> => {
    const features = points.features.filter(feature => !onWater(feature.geometry.coordinates as P));
    return features.length === points.features.length ? points : { type: "FeatureCollection", features };
  };
}

export function cityWaterMask(water: GeoJSON.Feature[], streams: GeoJSON.Feature[]) {
  const mask = [...shapes(water, true), ...shapes(streams, false)];
  return (buildings: GeoJSON.FeatureCollection): GeoJSON.FeatureCollection => {
    const features = buildings.features.filter(feature => !shapes([feature], true).some(block => mask.some(water => crosses(block, water))));
    return features.length === buildings.features.length ? buildings : { type: "FeatureCollection", features };
  };
}

/** The complement of the line mask: the stretches of a drawn road that lie over
 * mapped water. Used to place an illustrative bridge deck where a road crosses a
 * river or the sea, since no source records a bridge at these points. */
export function cityWaterCrossings(water: GeoJSON.Feature[], streams: GeoJSON.Feature[]) {
  const mask = [...shapes(water, true), ...shapes(streams, false)];
  return (lines: GeoJSON.FeatureCollection<GeoJSON.LineString>): GeoJSON.FeatureCollection<GeoJSON.LineString> => {
    const out: GeoJSON.Feature<GeoJSON.LineString>[] = [];
    for (const feature of lines.features) {
      const points = feature.geometry.coordinates as P[];
      let run: P[] = [];
      const flush = () => {
        if (run.length > 1) {
          let length = 0;
          for (let i = 1; i < run.length; i++) {
            const a = run[i - 1], b = run[i];
            const kx = 111320 * Math.cos((b[1] * Math.PI) / 180), ky = 110540;
            length += Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky);
          }
          // A real crossing, not a road running along a shoreline or a speck of water.
          if (length >= 30 && length <= 600) {
            out.push({ type: "Feature", properties: { ...feature.properties, illustrative: true, bridge: true },
              geometry: { type: "LineString", coordinates: run } });
          }
        }
        run = [];
      };
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        const kx = 111320 * Math.cos((b[1] * Math.PI) / 180), ky = 110540;
        const steps = Math.max(1, Math.ceil(Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky) / 40));
        for (let s = 0; s < steps; s++) {
          const p0: P = [a[0] + ((b[0] - a[0]) * s) / steps, a[1] + ((b[1] - a[1]) * s) / steps];
          const p1: P = [a[0] + ((b[0] - a[0]) * (s + 1)) / steps, a[1] + ((b[1] - a[1]) * (s + 1)) / steps];
          const segment = shape([[p0, p1]], false);
          if (segment && mask.some(water => crosses(segment, water))) {
            if (!run.length) run.push(p0);
            run.push(p1);
          } else flush();
        }
      }
      flush();
    }
    return { type: "FeatureCollection", features: out };
  };
}

/** The same mask for line work: a schematic street grid is drawn across the
 * whole outline, and part of that outline is modern water today (Syracuse's
 * Great Harbour, for one). Cutting the grid at the mapped water keeps the
 * lattice off the sea without touching a traced street network. */
export function cityWaterLineMask(water: GeoJSON.Feature[], streams: GeoJSON.Feature[]) {
  const mask = [...shapes(water, true), ...shapes(streams, false)];
  return (lines: GeoJSON.FeatureCollection<GeoJSON.LineString>): GeoJSON.FeatureCollection<GeoJSON.LineString> => {
    const out: GeoJSON.Feature<GeoJSON.LineString>[] = [];
    for (const feature of lines.features) {
      const points = feature.geometry.coordinates as P[];
      let run: P[] = [];
      const flush = () => {
        if (run.length > 1) out.push({ type: "Feature", properties: feature.properties, geometry: { type: "LineString", coordinates: run } });
        run = [];
      };
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        const kx = 111320 * Math.cos((b[1] * Math.PI) / 180), ky = 110540;
        const steps = Math.max(1, Math.ceil(Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky) / 40));
        for (let s = 0; s < steps; s++) {
          const p0: P = [a[0] + ((b[0] - a[0]) * s) / steps, a[1] + ((b[1] - a[1]) * s) / steps];
          const p1: P = [a[0] + ((b[0] - a[0]) * (s + 1)) / steps, a[1] + ((b[1] - a[1]) * (s + 1)) / steps];
          const segment = shape([[p0, p1]], false);
          if (segment && mask.some(water => crosses(segment, water))) { flush(); continue; }
          if (!run.length) run.push(p0);
          run.push(p1);
        }
      }
      flush();
    }
    return out.length === lines.features.length ? lines : { type: "FeatureCollection", features: out };
  };
}

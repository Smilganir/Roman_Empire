// One interior anchor per region. MapLibre places a label on every polygon part
// of a multipart feature, which is why islands and split provinces used to repeat
// their name many times over the map. Each labeled region now becomes a single
// point at the interior anchor of its largest part.

type Ring = [number, number][];

function outerRings(geometry: GeoJSON.Geometry | null | undefined): Ring[] {
  if (!geometry) return [];
  if (geometry.type === "Polygon") return [geometry.coordinates[0] as Ring];
  if (geometry.type === "MultiPolygon") return geometry.coordinates.map((polygon) => polygon[0] as Ring);
  return [];
}

function ringArea(ring: Ring): number {
  let sum = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    sum += (ring[j][0] + ring[i][0]) * (ring[j][1] - ring[i][1]);
  }
  return Math.abs(sum / 2);
}

function ringCentroid(ring: Ring): [number, number] {
  let cx = 0;
  let cy = 0;
  let area = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x0, y0] = ring[j];
    const [x1, y1] = ring[i];
    const cross = x0 * y1 - x1 * y0;
    area += cross;
    cx += (x0 + x1) * cross;
    cy += (y0 + y1) * cross;
  }
  if (Math.abs(area) < 1e-12) return ring[0];
  return [cx / (3 * area), cy / (3 * area)];
}

function insideRing(point: [number, number], ring: Ring): boolean {
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// Centroids fall into the sea for concave shapes such as the Greek coast, so a
// centroid outside the ring falls back to the nearest sampled interior point.
function interiorPoint(ring: Ring): [number, number] | undefined {
  if (ring.length < 4) return undefined;
  const centroid = ringCentroid(ring);
  if (insideRing(centroid, ring)) return centroid;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of ring) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const steps = 24;
  let best: [number, number] | undefined;
  let bestDistance = Infinity;
  for (let i = 1; i < steps; i++) {
    for (let j = 1; j < steps; j++) {
      const point: [number, number] = [minX + ((maxX - minX) * i) / steps, minY + ((maxY - minY) * j) / steps];
      if (!insideRing(point, ring)) continue;
      const distance = (point[0] - centroid[0]) ** 2 + (point[1] - centroid[1]) ** 2;
      if (distance < bestDistance) {
        bestDistance = distance;
        best = point;
      }
    }
  }
  return best ?? centroid;
}

function largestRing(geometry: GeoJSON.Geometry | null | undefined): Ring | undefined {
  let best: Ring | undefined;
  let bestArea = 0;
  for (const ring of outerRings(geometry)) {
    const area = ringArea(ring);
    if (area > bestArea) {
      bestArea = area;
      best = ring;
    }
  }
  return best;
}

export function geometryArea(geometry: GeoJSON.Geometry | null | undefined): number {
  return outerRings(geometry).reduce((total, ring) => total + ringArea(ring), 0);
}

export function labelAnchor(geometry: GeoJSON.Geometry | null | undefined): [number, number] | undefined {
  const ring = largestRing(geometry);
  return ring ? interiorPoint(ring) : undefined;
}

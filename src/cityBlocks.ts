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

export function buildIllustrativeBlocks(scene: CityScene, pilot?: { rotation: number; streetDistance: (point: [number, number]) => number }): GeoJSON.FeatureCollection {
  const outline = scene.boundary.features.find((feature) => feature.geometry.type === "Polygon")?.geometry;
  const area = scene.areaKm2;
  if (outline?.type !== "Polygon" || area == null || !Number.isFinite(area) || area <= 0) return scene.buildings;

  // Both area and density vary. Larger settlements use a denser grid; the
  // result is a visual approximation, not a population or building count.
  const density = 260 + 25 * Math.log2(1 + area / 0.25);
  const target = Math.min(8000, Math.round(area * density));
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
  const rings = outline.coordinates.map((ring) => ring.map(toGrid));
  const [rim, ...holes] = rings;
  if (!rim?.length) return scene.buildings;
  const xs = rim.map(([x]) => x), ys = rim.map(([, y]) => y);
  const ringArea = (ring: Position[]) => Math.abs(ring.reduce((sum, [x, y], i) => {
    const [u, v] = ring[(i + 1) % ring.length];
    return sum + x * v - y * u;
  }, 0)) / 2;
  const drawableArea = ringArea(rim) - holes.reduce((sum, ring) => sum + ringArea(ring), 0);
  // Authored footprints sometimes cover only the compact part of a larger
  // settlement. Size the grid to the actual drawing area, not its metadata.
  const spacing = Math.max(pilot ? 15 : 13, Math.sqrt(Math.max(1, drawableArea) / target) * (pilot ? 0.72 : 0.64));
  const maxRadius = Math.max(...rim.map(([x, y]) => Math.hypot(x, y)));
  const candidates: { score: number; feature: GeoJSON.Feature<GeoJSON.Polygon> }[] = [];

  for (let row = Math.floor(Math.min(...ys) / spacing); row <= Math.ceil(Math.max(...ys) / spacing); row++) {
    for (let column = Math.floor(Math.min(...xs) / spacing); column <= Math.ceil(Math.max(...xs) / spacing); column++) {
      if (pilot ? (row % 5 === 0 || column % 7 === 0 || ((row+2) % 11 === 0 && column % 3 === 0))
                : row % 5 === 0 || column % 6 === 0) continue;
      const x = (column + (rng() - 0.5) * 0.18) * spacing;
      const y = (row + (rng() - 0.5) * 0.18) * spacing;
      const halfLength = Math.min(35, spacing * (0.46 + rng() * 0.26)) / 2;
      const halfWidth = Math.min(26, spacing * (0.39 + rng() * 0.22)) / 2;
      const corners = [[x - halfLength, y - halfWidth], [x + halfLength, y - halfWidth],
        [x + halfLength, y + halfWidth], [x - halfLength, y + halfWidth]];
      if (!corners.every(([px, py]) => pointInRing(px, py, rim) && !holes.some((ring) => pointInRing(px, py, ring)))) continue;
      const center = toLngLat(x,y);
      if (pilot && pilot.streetDistance(center as [number, number]) < Math.max(halfLength,halfWidth) + 9) continue;
      const footprint = corners.map(([px, py]) => toLngLat(px, py));
      footprint.push(footprint[0]);
      // Retain more blocks in the center, with street breaks and lower density toward the edge.
      const score = rng() - 0.45 * Math.hypot(x, y) / maxRadius;
      const height = Math.round((6 + 10 * rng()) * 10) / 10;
      candidates.push({ score, feature: {
        type: "Feature", geometry: { type: "Polygon", coordinates: [footprint] },
        properties: { height: pilot ? Math.round(height * (0.72+(row*31+column*17 & 3)*0.07)*10)/10 : height,
          ...(pilot ? {warmth: (row*11+column*13)&3} : {}), kind: "simulated", name: "Illustrative building block" },
      } });
    }
  }
  candidates.sort((a, b) => b.score - a.score);
  return { type: "FeatureCollection", features: candidates.slice(0, target).map(({ feature }) => feature) };
}

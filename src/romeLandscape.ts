import { pointInRing } from "./cityBlocks";
import type { CityScene } from "./city3d";

type Position = GeoJSON.Position;

// A coarse course for the Tiber through the city, used only to keep decorative
// trees off the modern river. It is not an ancient shoreline.
const TIBER: Position[] = [
  [12.4690, 41.9120], [12.4682, 41.9055], [12.4703, 41.9000], [12.4741, 41.8952],
  [12.4762, 41.8908], [12.4770, 41.8878], [12.4738, 41.8836], [12.4692, 41.8800],
  [12.4640, 41.8766], [12.4600, 41.8720],
];

// Gardens, temple terraces and the wooded hills inside the late-antique circuit.
const GREEN: { center: [number, number]; radius: number; weight: number }[] = [
  { center: [12.4868, 41.8892], radius: 210, weight: 2.6 },  // Palatine
  { center: [12.4827, 41.8933], radius: 140, weight: 1.8 },  // Capitoline
  { center: [12.4794, 41.8833], radius: 230, weight: 2.2 },  // Aventine
  { center: [12.4948, 41.8863], radius: 200, weight: 1.7 },  // Caelian
  { center: [12.4962, 41.8945], radius: 220, weight: 1.6 },  // Esquiline
  { center: [12.4818, 41.9082], radius: 260, weight: 2.4 },  // Pincian
  { center: [12.4688, 41.8893], radius: 230, weight: 1.9 },  // Janiculum
  { center: [12.5020, 41.8890], radius: 190, weight: 1.3 },  // Lateran slopes
  { center: [12.4790, 41.8990], radius: 180, weight: 1.5 },  // Campus Martius edge
  { center: [12.4900, 41.8995], radius: 170, weight: 1.2 },  // Viminal
];

function visualRandom(seed: string) {
  let state = 23;
  for (const char of seed) state = (Math.imul(37, state) + char.charCodeAt(0)) >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function distanceToLine(p: [number, number], line: Position[], kx: number, ky: number) {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    const [x0, y0] = [(line[i - 1][0] - p[0]) * kx, (line[i - 1][1] - p[1]) * ky];
    const [x1, y1] = [(line[i][0] - p[0]) * kx, (line[i][1] - p[1]) * ky];
    const dx = x1 - x0, dy = y1 - y0;
    const t = Math.max(0, Math.min(1, -(x0 * dx + y0 * dy) / Math.max(1e-6, dx * dx + dy * dy)));
    best = Math.min(best, Math.hypot(x0 + dx * t, y0 + dy * t));
  }
  return best;
}

/**
 * Decorative trees for the Rome scene: gardens and wooded slopes around the
 * built blocks. Positions are illustrative, not a survey of ancient planting.
 */
export function romeTreeCollection(scene: CityScene): GeoJSON.FeatureCollection<GeoJSON.Point> {
  const outline = scene.boundary.features.find(feature => feature.geometry.type === "Polygon")?.geometry as GeoJSON.Polygon | undefined;
  if (!outline) return { type: "FeatureCollection", features: [] };
  const [rim, ...holes] = outline.coordinates;
  const [lon, lat] = scene.center;
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  const rng = visualRandom("Roma trees");
  const occupied = new Set<string>();
  const cell = 16;
  const key = (x: number, y: number) => `${Math.round(x / cell)},${Math.round(y / cell)}`;
  for (const feature of scene.buildings.features) {
    const geometry = feature.geometry;
    if (geometry.type !== "Polygon") continue;
    const ring = geometry.coordinates[0];
    const cx = ring.reduce((a, p) => a + p[0], 0) / ring.length;
    const cy = ring.reduce((a, p) => a + p[1], 0) / ring.length;
    occupied.add(key((cx - lon) * kx, (cy - lat) * ky));
  }
  const landmarkRings = scene.landmarks.features
    .filter(feature => feature.geometry.type === "Polygon" && feature.properties?.kind !== "track")
    .map(feature => (feature.geometry as GeoJSON.Polygon).coordinates[0]);
  const xs = rim.map((p: Position) => p[0]), ys = rim.map((p: Position) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const features: GeoJSON.Feature<GeoJSON.Point>[] = [];
  const target = 2000;
  for (let attempt = 0; attempt < 26000 && features.length < target; attempt++) {
    const p: Position = [x0 + rng() * (x1 - x0), y0 + rng() * (y1 - y0)];
    if (!pointInRing(p[0], p[1], rim) || holes.some(ring => pointInRing(p[0], p[1], ring))) continue;
    const px = (p[0] - lon) * kx, py = (p[1] - lat) * ky;
    let weight = 0.16;
    for (const green of GREEN) {
      const d = Math.hypot((p[0] - green.center[0]) * kx, (p[1] - green.center[1]) * ky);
      if (d < green.radius) weight = Math.max(weight, green.weight * (1 - d / green.radius));
    }
    if (rng() > weight) continue;
    if (occupied.has(key(px, py)) || occupied.has(key(px + cell, py)) || occupied.has(key(px, py + cell)) ||
        occupied.has(key(px - cell, py)) || occupied.has(key(px, py - cell))) continue;
    if (distanceToLine(p as [number, number], TIBER, kx, ky) < 70) continue;
    if (landmarkRings.some(ring => pointInRing(p[0], p[1], ring))) continue;
    features.push({ type: "Feature", geometry: { type: "Point", coordinates: p },
      properties: { size: Math.round((0.75 + rng() * 0.75) * 100) / 100 } });
  }
  return { type: "FeatureCollection", features };
}

/**
 * Aqueducts as arcades, following the published route: piers at every bay joint,
 * three stacked ranges of arches - a wide lower range, a taller middle range, and
 * a row of small attic arches - a string course under each range, the attic
 * parapet, and the channel on top. Schematic spacing, not a measured structure.
 *
 * A fill-extrusion is a vertical prism, so an arch cannot be a hole in one shape.
 * Each arch is a run of narrow slices whose base follows the arch curve and whose
 * top is the springing of the range above; at city zoom the slices read as a curve.
 */
export function aqueductArcade(routes: GeoJSON.FeatureCollection<GeoJSON.LineString, { name: string; from: number }>,
  clip?: { center: [number, number]; radiusM: number }): GeoJSON.FeatureCollection<GeoJSON.Polygon> {
  const features: GeoJSON.Feature<GeoJSON.Polygon>[] = [];
  // A city view only ever shows the last couple of kilometres of a course, so the
  // bays outside that radius are never built at all: building the whole network
  // and filtering it afterwards cost a full main-thread stall on the cities with
  // the longest courses.
  const [clipLon, clipLat] = clip?.center ?? [0, 0];
  const clipKx = 111320 * Math.cos((clipLat * Math.PI) / 180), clipKy = 110540;
  const reachM = clip ? clip.radiusM + 25 : Infinity;
  const withinReach = (lon: number, lat: number) =>
    Math.hypot((lon - clipLon) * clipKx, (lat - clipLat) * clipKy) <= reachM;
  // Heights are metres above the datum the piers stand on, and the channel keeps
  // the course it had on the old pier-and-beam version. `arches` splits a bay into
  // that many openings with a mullion between them; `slices` is the resolution of
  // one arch curve.
  const RANGES = [
    { spring: 1.4, crown: 11.2, top: 14.5, arches: 1, slices: 12 },
    { spring: 14.85, crown: 24.2, top: 27.5, arches: 1, slices: 12 },
  ];
  // The attic is a solid parapet, not a third row of small arches: the small
  // openings read as a serrated comb on the skyline at city zoom, and a level
  // parapet is what the arcade's silhouette needs to stay smooth.
  const ATTIC = { spring: 27.85, top: 32.0 };
  const PIER_HALF = 1.45;  // half the thickness of a pier along the run
  const MULLION_HALF = 0.9; // half the thickness of the pier between attic arches
  const WALL_HALF = 3.1;   // half the width of the arcade across the run
  const COURSE = 0.35;     // height of a string course
  const FOOTING = -14;     // piers run below the surface so a dip still has masonry
  for (const route of routes.features) {
    const path = route.geometry.coordinates as Position[];
    const props = route.properties;
    for (let i = 1; i < path.length; i++) {
      const [ax, ay] = path[i - 1], [bx, by] = path[i];
      const kx = 111320 * Math.cos(ay * Math.PI / 180), ky = 110540;
      const dx = (bx - ax) * kx, dy = (by - ay) * ky;
      const length = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.round(length / 17));
      const bay = length / steps;
      const angle = Math.atan2(dx, dy);
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const base = { name: props.name, from: props.from, later: false, approximate: true, kind: "landmark", stone: "#ddcaa2", aqueduct: true };
      for (let s = 0; s < steps; s++) {
        const t = (s + 0.5) / steps;
        const lon = ax + (bx - ax) * t, lat = ay + (by - ay) * t;
        if (!withinReach(lon, lat)) continue;
        // Local frame: u runs along the route, v across it.
        const at = (u: number, v: number): Position => [lon + (u * sin + v * cos) / kx, lat + (u * cos - v * sin) / ky];
        const strip = (u0: number, u1: number, half: number): Position[] =>
          [at(u0, -half), at(u1, -half), at(u1, half), at(u0, half), at(u0, -half)];
        const block = (u0: number, u1: number, half: number, from: number, to: number) => {
          features.push({ type: "Feature", geometry: { type: "Polygon", coordinates: [strip(u0, u1, half)] },
            properties: { ...base, base: from, height: to - from } });
        };
        // A pier at the joint the bay starts on; the next bay shares it.
        block(-bay / 2 - PIER_HALF, -bay / 2 + PIER_HALF, WALL_HALF, FOOTING, 32);
        // The arches span between pier faces, tucked just inside them at both ends.
        const a = -bay / 2 + PIER_HALF - 0.2, b = bay / 2 - PIER_HALF + 0.2;
        for (const range of RANGES) {
          const span = (b - a) / range.arches;
          for (let j = 0; j < range.arches; j++) {
            const ua = a + span * j, ub = ua + span;
            const middle = (ua + ub) / 2, half = span / 2;
            for (let k = 0; k < range.slices; k++) {
              const u0 = ua + span * k / range.slices, u1 = ua + span * (k + 1) / range.slices;
              const x = ((u0 + u1) / 2 - middle) / half;
              const curve = range.spring + (range.crown - range.spring) * Math.sqrt(Math.max(0, 1 - x * x));
              block(u0, u1, WALL_HALF, curve, range.top);
            }
            // The pier between two arches of the same range.
            if (j > 0) block(ua - MULLION_HALF, ua + MULLION_HALF, WALL_HALF, range.spring - 1, range.top);
          }
        }
        // The solid attic parapet over the upper range.
        block(-bay / 2 - 0.3, bay / 2 + 0.3, WALL_HALF, ATTIC.spring, ATTIC.top);
        // A string course under every range above the lowest, a little proud of the wall.
        for (const range of RANGES.slice(1)) block(-bay / 2, bay / 2, WALL_HALF + 0.3, range.spring - COURSE, range.spring);
        // The channel itself, continuous over the joints.
        block(-bay / 2 - 0.3, bay / 2 + 0.3, WALL_HALF - 0.3, 32.05, 35.2);
      }
    }
  }
  return { type: "FeatureCollection", features } as GeoJSON.FeatureCollection<GeoJSON.Polygon>;
}

/**
 * Where a source documents the channel carried on a solid substruction wall
 * rather than on arches, the city view draws a low continuous wall: the same
 * channel prism, a few metres above the ground, with no openings. Height and
 * width are schematic, as they are for the arcade.
 */
export function aqueductSubstructure(routes: GeoJSON.FeatureCollection<GeoJSON.LineString, { name: string; from: number }>,
  clip?: { center: [number, number]; radiusM: number }): GeoJSON.FeatureCollection<GeoJSON.Polygon> {
  const features: GeoJSON.Feature<GeoJSON.Polygon>[] = [];
  const [clipLon, clipLat] = clip?.center ?? [0, 0];
  const clipKx = 111320 * Math.cos((clipLat * Math.PI) / 180), clipKy = 110540;
  const reachM = clip ? clip.radiusM + 25 : Infinity;
  const withinReach = (lon: number, lat: number) =>
    Math.hypot((lon - clipLon) * clipKx, (lat - clipLat) * clipKy) <= reachM;
  const WALL_HALF = 2.6;  // half the width of the wall across the run
  const FOOTING = -2;     // the wall runs a little below the surface
  const TOP = 3.1;        // a low wall, not an arcade: the channel a few metres up
  for (const route of routes.features) {
    const path = route.geometry.coordinates as Position[];
    const props = route.properties;
    const base = { name: props.name, from: props.from, later: false, approximate: true, kind: "landmark", stone: "#ddcaa2", aqueduct: true, substructure: true };
    for (let i = 1; i < path.length; i++) {
      const [ax, ay] = path[i - 1], [bx, by] = path[i];
      const kx = 111320 * Math.cos(ay * Math.PI / 180), ky = 110540;
      const dx = (bx - ax) * kx, dy = (by - ay) * ky;
      const length = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.round(length / 17));
      const angle = Math.atan2(dx, dy);
      const sin = Math.sin(angle), cos = Math.cos(angle);
      const run = length / steps;
      for (let s = 0; s < steps; s++) {
        const t = (s + 0.5) / steps;
        const lon = ax + (bx - ax) * t, lat = ay + (by - ay) * t;
        if (!withinReach(lon, lat)) continue;
        const at = (u: number, v: number): Position => [lon + (u * sin + v * cos) / kx, lat + (u * cos - v * sin) / ky];
        const u0 = -run / 2 - 0.4, u1 = run / 2 + 0.4;
        features.push({ type: "Feature", geometry: { type: "Polygon",
          coordinates: [[at(u0, -WALL_HALF), at(u1, -WALL_HALF), at(u1, WALL_HALF), at(u0, WALL_HALF), at(u0, -WALL_HALF)]] },
          properties: { ...base, base: FOOTING, height: TOP - FOOTING } });
      }
    }
  }
  return { type: "FeatureCollection", features } as GeoJSON.FeatureCollection<GeoJSON.Polygon>;
}

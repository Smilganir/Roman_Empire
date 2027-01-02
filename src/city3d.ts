import { CENTRAL_MONUMENTS, COLONIAL_HOUSING_FROM } from "./centralMonuments";
import { CITY_PILOTS } from "./centralCities";
import type { ExpressionSpecification, FilterSpecification, Map as MapLibreMap, SymbolLayerSpecification } from "maplibre-gl";
import { asset } from "./constants";
import { buildIllustrativeBlocks } from "./cityBlocks";
import { HISTORIC_WATER, historicWaterFeatures } from "./cityHistoricWater";
import { cityWaterMask, cityWaterLineMask, cityWaterCrossings, cityWaterPoints } from "./cityWater";
import { CITY_MONUMENTS, showMonumentAtYear } from "./cityMonuments";
import { courtGeometry, monumentGeometry } from "./cityMassing";
import { clipStreetsToBoundary, ensureCypressSprite, ensureTreeSprite, loadPilotLandscape, nearestStreet, schematicLandscape, streetCollection, treeCollection } from "./cityLandscapeDraft";
import { aqueductArcade, aqueductSubstructure, romeTreeCollection } from "./romeLandscape";

/** The longest undocumented run that is bridged into town as a marked inferred link. */
const INFERRED_APPROACH_MAX = 1200;

/**
 * The last stretch of a course into the town, where the sources stop short. It
 * leaves on the bearing of the final surveyed segment and curves in to the edge of
 * the built area, so it reads as a channel following the ground rather than a ruler
 * line drawn between two points. Marked `inferred`, and the map draws it that way.
 */
function inferredApproach(
  candidate: { route: GeoJSON.Feature<GeoJSON.LineString>; path: [number, number][]; arrival: [number, number]; gap: number },
  city: number[],
  scale: { kx: number; ky: number },
): GeoJSON.Feature<GeoJSON.LineString> | undefined {
  const { arrival, path, gap, route } = candidate;
  const [kx, ky] = [scale.kx, scale.ky];
  const target = (metresFromCity: number): [number, number] => {
    const dx = city[0] - arrival[0], dy = city[1] - arrival[1];
    const span = Math.hypot(dx * kx, dy * ky) * 1000;
    const t = span > 0 ? Math.max(0, Math.min(1, 1 - metresFromCity / span)) : 1;
    return [arrival[0] + dx * t, arrival[1] + dy * t];
  };
  const end = target(200);
  // Start a few metres inside the documented end so the link overlaps the masonry
  // instead of butting against it with a visible seam.
  const origin = target(Math.max(0, gap - 45));
  // The bearing the channel had when the survey ends.
  const before = path[path.length - 2] ?? path[0];
  const bx = (arrival[0] - before[0]) * kx, by = (arrival[1] - before[1]) * ky;
  const bl = Math.hypot(bx, by);
  const turn = Math.min(gap * 0.45, 380);
  const corner: [number, number] = bl > 1
    ? [origin[0] + (bx / bl) * turn / kx, origin[1] + (by / bl) * turn / ky]
    : target(gap * 0.55);
  // A quadratic curve through that corner: it starts on the surveyed bearing and
  // settles onto the run into town.
  const coordinates: [number, number][] = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    coordinates.push([a * origin[0] + b * corner[0] + c * end[0], a * origin[1] + b * corner[1] + c * end[1]]);
  }
  return {
    type: "Feature",
    geometry: { type: "LineString", coordinates },
    properties: { ...route.properties, inferred: true, label: false } as GeoJSON.GeoJsonProperties,
  } as GeoJSON.Feature<GeoJSON.LineString>;
}

/**
 * Where a city's own courses are documented to end, so a run that already reaches
 * its terminus is left exactly as surveyed instead of being bridged further in.
 * The surveyed end is compared with the terminus; a course that ends at it, or
 * past it toward the town, needs no link and gets none.
 */
const CITY_AQUEDUCT_TERMINI: Record<string, { at: [number, number]; name: string; source: string }> = {
  "Aqua Claudia": { at: [12.5152419, 41.8914573], name: "Porta Maggiore", source: "https://en.wikipedia.org/wiki/Porta_Maggiore" },
  "Aqua Marcia": { at: [12.5152419, 41.8914573], name: "Porta Maggiore", source: "https://en.wikipedia.org/wiki/Porta_Maggiore" },
  "Aqua Traiana": { at: [12.4663, 41.8894], name: "the Janiculum", source: "https://en.wikipedia.org/wiki/Aqua_Traiana" },
};

export interface CityScene {
  name: string;
  title: string;
  kind: "landmarks" | "generic";
  center: [number, number];
  zoom: number;
  areaKm2?: number;
  pitch: number;
  bearing: number;
  note: string;
  landmarks: GeoJSON.FeatureCollection;
  buildings: GeoJSON.FeatureCollection;
  osmBuildings: GeoJSON.FeatureCollection;
  streets?: GeoJSON.FeatureCollection<GeoJSON.LineString>;
  /** Paved consular roads running into the city, drawn above the blocks. */
  roads?: GeoJSON.FeatureCollection<GeoJSON.LineString>;
  trees?: GeoJSON.FeatureCollection<GeoJSON.Point>;
  labels: GeoJSON.FeatureCollection;
  walls: GeoJSON.FeatureCollection;
  boundary: GeoJSON.FeatureCollection;
  /** Optional pre-117 extent used for the simulated blocks when the authored boundary is a later circuit. */
  boundaryPre117?: GeoJSON.FeatureCollection;
  /** Year the settlement's housing stops being drawn (a destruction). */
  destroyedFrom?: number;
  aqueducts?: GeoJSON.FeatureCollection<GeoJSON.LineString, AqueductProperties>;
  /** Arcaded aqueduct walls generated from the routes above. */
  aqueductArches?: GeoJSON.FeatureCollection<GeoJSON.Polygon>;
  hasLater: boolean;
  hasOsmBuildings: boolean;
}

export interface AqueductProperties {
  name: string;
  from: number;
  dateNote: string;
  dateSource: string;
  geometrySource: string;
}

export interface CityIndexEntry {
  file: string;
  kind: "landmarks" | "generic";
  title: string;
}

let cityIndex: Promise<Record<string, CityIndexEntry>> | undefined;
const recentScenes = new Map<string, CityScene>();

async function cityEntry(name: string): Promise<CityIndexEntry | undefined> {
  cityIndex ??= fetch(asset("data/cities3d/index.json"))
    .then((res) => {
      if (!res.ok) throw new Error("City index unavailable");
      return res.json() as Promise<Record<string, CityIndexEntry>>;
    })
    .catch((err) => {
      cityIndex = undefined;
      throw err;
    });
  return (await cityIndex)[name];
}

/** The drawn city outline alone, for fitting a phone camera before the blocks load. */
export async function loadCityBoundary(name: string): Promise<GeoJSON.FeatureCollection | undefined> {
  const entry = await cityEntry(name);
  if (!entry) return undefined;
  const res = await fetch(asset(`data/cities3d/${entry.file}`));
  if (!res.ok) return undefined;
  const scene = await res.json() as { boundary?: GeoJSON.FeatureCollection };
  return scene.boundary;
}

export async function loadCityScene(name: string): Promise<CityScene | null> {
  const cached = recentScenes.get(name);
  if (cached) {
    recentScenes.delete(name);
    recentScenes.set(name, cached);
    return cached;
  }
  cityIndex ??= fetch(asset("data/cities3d/index.json"))
    .then((res) => {
      if (!res.ok) throw new Error("City index unavailable");
      return res.json() as Promise<Record<string, CityIndexEntry>>;
    })
    .catch((err) => {
      cityIndex = undefined;
      throw err;
    });
  const entry = (await cityIndex)[name];
  if (!entry) return null;
  const [res, loadedLandscape] = await Promise.all([
    fetch(asset(`data/cities3d/${entry.file}`)),
    loadPilotLandscape(name).catch(() => undefined),
  ]);
  if (!res.ok) throw new Error("City scene unavailable");
  const scene = await res.json() as CityScene;
  // A city with no traced street network still gets the same treatment as the
  // ones that have one: a grid of streets, paving and street trees, with the
  // blocks hugging them. The grid is schematic, and the card says so.
  const pilot = loadedLandscape ?? (CITY_PILOTS[name] ? schematicLandscape(scene.boundary, CITY_PILOTS[name].bearing ?? 0, 95,
    name === "Alexandria (Aegyptus)" ? { mainEvery: 3, mainWidth: 21, laneWidth: 6, avenue: { name: "Canopic Way", width: 33 } } : undefined) : undefined);
  // Rome's curated streets are loaded before the blocks: the block grid is drawn
  // against them, so building it twice would only throw the first grid away.
  let romaStreets: GeoJSON.FeatureCollection<GeoJSON.LineString> | undefined;
  if (name === "Roma") {
    const [roads, streets] = await Promise.all([
      fetch(asset("data/city-roads-rome.v1.geojson")).then(r => r.ok ? r.json() : undefined).catch(() => undefined),
      fetch(asset("data/city-streets-roma.v1.geojson")).then(r => r.ok ? r.json() : undefined).catch(() => undefined),
    ]);
    if (roads?.type === "FeatureCollection") scene.roads = roads;
    if (streets?.type === "FeatureCollection") { scene.streets = streets; romaStreets = streets; }
  }
  const schematic = !!pilot?.streets.length && pilot.streets.every(street => street.way === "schematic");
  // Rome's drawn lanes come from its schematic grid, not from the curated Forum
  // streets: those carry the city's own bearing, so the block lattice has to be
  // turned to that bearing too, or the lanes cut across the rows of houses.
  const grid = romaStreets
    ? pilot
      ? { rotation: pilot.rotation, streetDistance: (p: [number, number]) => Math.min(nearestCuratedStreet(romaStreets!, p), nearestRoad(scene.roads, p)), clearance: 15,
          snap: pilot.streets.every(street => street.way.startsWith("schematic")) ? pilot.streets.map(street => street.points) : undefined }
      : { rotation: streetGridAngle(romaStreets), streetDistance: (p: [number, number]) => Math.min(nearestCuratedStreet(romaStreets!, p), nearestRoad(scene.roads, p)), clearance: 15 }
    : pilot && { rotation: pilot.rotation, streetDistance: (p: [number, number]) => nearestStreet(pilot, p), reach: schematic ? 75 : undefined, density: pilot.density, clearance: schematic ? undefined : 4 };
  scene.buildings = buildIllustrativeBlocks(scene, grid, !!CENTRAL_MONUMENTS[name] || name === "Roma");

  if (CITY_MONUMENTS[name]) addTimelineData(scene);
  if (pilot) {
    const streets = streetCollection(pilot);
    // A network projected from excavation polygons runs past the built area, so it
    // is cut to the drawn city outline. Authored schematic streets are left alone.
    scene.streets = pilot.streets.some(street => street.way !== "schematic") ? clipStreetsToBoundary(streets, scene.boundary) : streets;
    // Rome's trees are drawn by romeTreeCollection below, so the street planting
    // built here would be thrown away. Placement tests every candidate against
    // every block footprint, and against Rome's packed block set that is the
    // longest step in the whole city load - so it is skipped where it is wasted.
    if (name !== "Roma") {
      const trees = treeCollection(pilot, scene.boundary, {type:"FeatureCollection",features:[...scene.buildings.features,...scene.landmarks.features]});
      // Courtyard planting: one small tree in the open court of the houses that carry one.
      for (const court of scene.buildings.features.filter(f => f.properties?.courtyard).slice(0, 160)) {
        const ring = court.geometry.type === "Polygon" ? court.geometry.coordinates[0] : [];
        if (!ring.length) continue;
        const cx = ring.reduce((sum, p) => sum + p[0], 0) / ring.length;
        const cy = ring.reduce((sum, p) => sum + p[1], 0) / ring.length;
        trees.features.push({ type: "Feature" as const, geometry: { type: "Point" as const, coordinates: [cx, cy] }, properties: { size: 0.5, tint: 1 } });
      }
      // A Judean hillside is not a street avenue: the planting is scattered and
      // thinner than the regular rows the other cities carry, so the cypresses do
      // not read as a plantation. The jitter is hashed off the position, so the
      // same tree lands in the same place on every load.
      if (name === "Hierosolyma") {
        const kept = trees.features.filter((feature, i) => {
          const [x, y] = feature.geometry.coordinates as [number, number];
          const h = Math.abs(Math.sin(x * 12981.7 + y * 7831.3 + i * 1.7));
          return h > 0.42;
        });
        trees.features = kept.map((feature, i) => {
          const [x, y] = feature.geometry.coordinates as [number, number];
          const jx = Math.sin(i * 12.9898) * 0.000075, jy = Math.cos(i * 78.233) * 0.00006;
          // After the city fell the planting thins: a little over half the trees
          // carry an end year, and the layer filter drops them from AD 70 on.
          const thins = i % 9 < 5;
          return { ...feature, geometry: { type: "Point" as const, coordinates: [x + jx, y + jy] },
            properties: { ...feature.properties, size: Number((0.8 + Math.abs(Math.sin(i * 3.7)) * 0.45).toFixed(2)), ...(thins ? { until: 70 } : {}) } };
        });
      }
      scene.trees = trees;
    }
  }
  const aqueductFile = CITY_AQUEDUCT_FILES[name];
  if (aqueductFile) {
    const routes = await fetch(asset(aqueductFile)).then(res => res.ok ? res.json() : undefined).catch(() => undefined);
    if (routes?.type === "FeatureCollection") {
      // A city with its own sourced course still needs each course to reach the
      // built area: a run that stops short is bridged on the same terms as the
      // shared file below, marked inferred, and only when the gap is short enough
      // that the link follows the ground rather than inventing open country.
      const [cx, cy] = scene.center;
      const kx = 111.32 * Math.cos(cy * Math.PI / 180), ky = 110.57;
      const metres = (p: number[], q: number[]) => Math.hypot((p[0] - q[0]) * kx, (p[1] - q[1]) * ky) * 1000;
      const city: number[] = [cx, cy];
      const clip = { center: scene.center, radiusM: 2500 };
      const drawn: GeoJSON.Feature<GeoJSON.LineString>[] = [];
      const inferredWalls: GeoJSON.Feature<GeoJSON.Polygon>[] = [];
      for (const route of routes.features as GeoJSON.Feature<GeoJSON.LineString>[]) {
        drawn.push(route);
        const path = route.geometry.coordinates as [number, number][];
        const arrival = path.reduce((best, p) => metres(p, city) < metres(best, city) ? p : best) as [number, number];
        const gap = metres(arrival, city);
        if (gap <= 200 || gap > INFERRED_APPROACH_MAX) continue;
        const terminus = CITY_AQUEDUCT_TERMINI[String(route.properties?.name ?? "")];
        if (terminus && (metres(arrival, terminus.at) <= 300 || metres(arrival, city) <= metres(terminus.at, city))) continue;
        const approach = inferredApproach({ route, path, arrival, gap }, city, { kx, ky });
        if (!approach) continue;
        // Start the link on the surveyed end itself: the arcade is drawn along the
        // route, so anything less leaves a visible break where the two meet.
        approach.geometry.coordinates[0] = arrival;
        drawn.push(approach);
        inferredWalls.push(...aqueductSubstructure({ type: "FeatureCollection",
          features: [{ ...approach, properties: { ...(approach.properties as object), stone: "#e7dab8" } } as unknown as GeoJSON.Feature<GeoJSON.LineString, { name: string; from: number }>] }, clip).features);
      }
      scene.aqueducts = { ...routes, features: drawn };
      scene.aqueductArches = { type: "FeatureCollection",
        features: [...aqueductArcade(routes, clip).features, ...inferredWalls] };
    }
  } else {
    // A city without its own aqueduct file still draws every route the sources
    // bring to it, and each one runs all the way in: the documented course keeps
    // its own character, and the last stretch into the town is carried on an
    // arcade that starts where the channel comes above ground. The masonry is
    // illustrative, as the city card says.
    const empire = await fetch(asset("data/empire-aqueducts.v1.geojson")).then(res => res.ok ? res.json() : undefined).catch(() => undefined);
    if (empire?.type === "FeatureCollection") {
      const [cx, cy] = scene.center;
      const kx = 111.32 * Math.cos(cy * Math.PI / 180), ky = 110.57;
      const metres = (p: number[], q: number[]) => Math.hypot((p[0] - q[0]) * kx, (p[1] - q[1]) * ky) * 1000;
      const city: number[] = [cx, cy];
      const routes: GeoJSON.Feature<GeoJSON.LineString>[] = [];
      // Masonry follows only the stretch a source documents as standing on arches.
      // The line into town is extended below for the drawn course, but that
      // extension is not documented as elevated, so it is kept out of this set.
      const elevated: GeoJSON.Feature<GeoJSON.LineString>[] = [];
      // A stretch a source puts on a solid substruction wall is built as a low
      // wall, not as an arcade.
      const substructure: GeoJSON.Feature<GeoJSON.LineString>[] = [];
      type Candidate = { route: GeoJSON.Feature<GeoJSON.LineString>; path: [number, number][]; arrival: [number, number]; gap: number };
      const candidates: Candidate[] = [];
      for (const route of empire.features as GeoJSON.Feature<GeoJSON.LineString>[]) {
        const path = route.geometry.coordinates as [number, number][];
        const arrival = path.reduce((best, p) => metres(p, city) < metres(best, city) ? p : best) as [number, number];
        const gap = metres(arrival, city);
        if (gap > 2500) continue;
        if (route.properties?.arches === true) elevated.push(route);
        if (route.properties?.substructure === true) substructure.push(route);
        // The documented course is drawn exactly as surveyed.
        routes.push(route);
        candidates.push({ route, path, arrival, gap });
      }
      // Reconnect the course to the town. Only the segment that already comes
      // closest gets an approach: extending every segment stacked invented lines on
      // top of each other, and a straight one read as a ruler drawn across the
      // fields and the blocks. The approach leaves on the last surveyed bearing,
      // bends in to the edge of the built area, and is marked inferred so the map
      // says what it is. A course that stops kilometres out is left where it is:
      // bridging that much open country would be a guess, not a link.
      const nearest = candidates.reduce<Candidate | undefined>((best, c) => (!best || c.gap < best.gap ? c : best), undefined);
      const clip = { center: scene.center, radiusM: 2500 };
      // The link into town is built as a low wall too, in a paler stone, so the
      // aqueduct runs into the city as one continuous structure and the inferred
      // part is told apart by its stone and its dotted centre line rather than by
      // being a thread of dots with nothing under it.
      let inferredWalls: GeoJSON.FeatureCollection<GeoJSON.Polygon> | undefined;
      if (nearest && nearest.gap > 200 && nearest.gap <= INFERRED_APPROACH_MAX) {
        const approach = inferredApproach(nearest, city, { kx, ky });
        if (approach) {
          routes.push(approach);
          inferredWalls = aqueductSubstructure({ type: "FeatureCollection",
            features: [{ ...approach, properties: { ...(approach.properties as object), stone: "#e7dab8" } } as unknown as GeoJSON.Feature<GeoJSON.LineString, { name: string; from: number }>] }, clip);
        }
      }
      if (routes.length) {
        scene.aqueducts = { ...empire, features: routes };
        // Elevation is only shown where a source documents it: a route (or the
        // part of one) the sources describe as standing on arches is drawn as
        // masonry along its whole documented course. A covered or unsourced
        // stretch keeps the dashed line, and every route still runs into the town.
        const arches = elevated.length ? aqueductArcade({ ...empire, features: elevated }, clip) : undefined;
        const walls = substructure.length ? aqueductSubstructure({ ...empire, features: substructure }, clip) : undefined;
        if (arches || walls || inferredWalls) scene.aqueductArches = { type: "FeatureCollection",
          features: [...(arches?.features ?? []), ...(walls?.features ?? []), ...(inferredWalls?.features ?? [])] };
      }
    }
  }
/**
 * Rome's street plan comes from the excavated street network, which runs on past
 * the housing. Lanes are only drawn where there are blocks to line, so a street
 * keeps just the runs that pass within `margin` metres of a building.
 */
function clipStreetsToBuiltArea(
  streets: GeoJSON.FeatureCollection<GeoJSON.LineString>,
  buildings: GeoJSON.FeatureCollection,
  margin = 45,
): GeoJSON.FeatureCollection<GeoJSON.LineString> {
  const cell = 0.0006;
  const buckets = new Map<string, [number, number][]>();
  const key = (x: number, y: number) => `${Math.floor(x / cell)},${Math.floor(y / cell)}`;
  for (const feature of buildings.features as GeoJSON.Feature<GeoJSON.Polygon>[]) {
    const rings = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates[0]]
      : feature.geometry.type === "MultiPolygon" ? feature.geometry.coordinates.map(poly => poly[0]) : [];
    for (const ring of rings) {
      for (const p of ring as [number, number][]) {
        const k = key(p[0], p[1]);
        const list = buckets.get(k);
        if (list) list.push(p); else buckets.set(k, [p]);
      }
    }
  }
  const metres = (a: [number, number], b: [number, number]) =>
    Math.hypot((a[0] - b[0]) * 111320 * Math.cos((a[1] * Math.PI) / 180), (a[1] - b[1]) * 110540);
  const near = (p: [number, number]) => {
    const cx = Math.floor(p[0] / cell), cy = Math.floor(p[1] / cell);
    const reach = Math.ceil(margin / (cell * 111320 * Math.cos((p[1] * Math.PI) / 180))) + 1;
    for (let i = -reach; i <= reach; i++) {
      for (let j = -reach; j <= reach; j++) {
        const list = buckets.get(`${cx + i},${cy + j}`);
        if (!list) continue;
        for (const q of list) if (metres(p, q) <= margin) return true;
      }
    }
    return false;
  };
  const features: GeoJSON.Feature<GeoJSON.LineString>[] = [];
  for (const feature of streets.features) {
    const path = feature.geometry.coordinates as [number, number][];
    let run: [number, number][] = [];
    const flush = () => { if (run.length > 1) features.push({ ...feature, geometry: { type: "LineString", coordinates: run } }); run = []; };
    for (let i = 0; i < path.length; i++) {
      if (near(path[i])) {
        if (!run.length && i > 0) run.push(path[i - 1]);
        run.push(path[i]);
      } else flush();
    }
    flush();
  }
  return { type: "FeatureCollection", features };
}

  if (name === "Roma" && scene.streets) scene.streets = clipStreetsToBuiltArea(scene.streets, scene.buildings);
  // The masonry is drawn bay by bay along the whole documented course: tens of
  // thousands of polygons, most of them hundreds of kilometres outside the city
  // frame. Only the stretch a city view can show is worth building.
  if (scene.aqueductArches?.features.length) {
    const [ax, ay] = scene.center;
    const kx = 111.32 * Math.cos((ay * Math.PI) / 180), ky = 110.57;
    const near = (feature: GeoJSON.Feature) => {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      const walk = (positions: unknown) => {
        if (!Array.isArray(positions)) return;
        if (typeof positions[0] === "number") {
          const [x, y] = positions as number[];
          x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
        } else positions.forEach(walk);
      };
      if ("coordinates" in feature.geometry) walk(feature.geometry.coordinates);
      const dx = x1 < ax ? (ax - x1) * kx : x0 > ax ? (x0 - ax) * kx : 0;
      const dy = y1 < ay ? (ay - y1) * ky : y0 > ay ? (y0 - ay) * ky : 0;
      return Math.hypot(dx, dy) <= 2.5;
    };
    scene.aqueductArches = { ...scene.aqueductArches, features: scene.aqueductArches.features.filter(near) };
  }
  if (name === "Roma") scene.trees = romeTreeCollection(scene);
  recentScenes.set(name, scene);
  if (recentScenes.size > 16) recentScenes.delete(recentScenes.keys().next().value!);
  return scene;
}

/** Distance in metres from a point to the nearest curated street centreline. */
/** The paved consular roads are drawn across the city too, so a house has to keep
 * off them exactly as it keeps off the traced streets. */
function nearestRoad(roads: GeoJSON.FeatureCollection | undefined, [lon, lat]: [number, number]) {
  if (!roads?.features?.length) return Infinity;
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  let dist = Infinity;
  for (const feature of roads.features as GeoJSON.Feature<GeoJSON.LineString | GeoJSON.MultiLineString>[]) {
    const lines = feature.geometry.type === "LineString" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    for (const points of lines as [number, number][][]) {
      for (let i = 1; i < points.length; i++) {
        const x0 = (points[i-1][0] - lon) * kx, y0 = (points[i-1][1] - lat) * ky;
        const x1 = (points[i][0] - lon) * kx, y1 = (points[i][1] - lat) * ky;
        const dx = x1 - x0, dy = y1 - y0, span = dx*dx + dy*dy;
        const t = span ? Math.max(0, Math.min(1, -(x0*dx + y0*dy) / span)) : 0;
        dist = Math.min(dist, Math.hypot(x0 + t*dx, y0 + t*dy));
      }
    }
  }
  return dist;
}

function nearestCuratedStreet(streets: GeoJSON.FeatureCollection<GeoJSON.LineString>, [lon, lat]: [number, number]) {
  const kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540;
  let dist = Infinity;
  for (const feature of streets.features) {
    const points = feature.geometry.coordinates as [number, number][];
    for (let i = 1; i < points.length; i++) {
      const x0 = (points[i-1][0] - lon) * kx, y0 = (points[i-1][1] - lat) * ky;
      const x1 = (points[i][0] - lon) * kx, y1 = (points[i][1] - lat) * ky;
      const dx = x1 - x0, dy = y1 - y0, span = dx*dx + dy*dy;
      const t = span ? Math.max(0, Math.min(1, -(x0*dx + y0*dy) / span)) : 0;
      dist = Math.min(dist, Math.hypot(x0 + t*dx, y0 + t*dy));
    }
  }
  return dist;
}

/** Grid bearing in degrees, from the length-weighted mean of the street courses mod 90. */
function streetGridAngle(streets: GeoJSON.FeatureCollection<GeoJSON.LineString>) {
  let sx = 0, sy = 0;
  for (const feature of streets.features) {
    const points = feature.geometry.coordinates as [number, number][];
    for (let i = 1; i < points.length; i++) {
      const kx = 111320 * Math.cos(points[i-1][1] * Math.PI / 180);
      const dx = (points[i][0] - points[i-1][0]) * kx, dy = (points[i][1] - points[i-1][1]) * 110540;
      const length = Math.hypot(dx, dy);
      const angle = 4 * Math.atan2(dy, dx);
      sx += length * Math.cos(angle);
      sy += length * Math.sin(angle);
    }
  }
  return Math.atan2(sy, sx) / 4 * 180 / Math.PI;
}

const monumentColors = { landmark: "#dcad83", open: "#c8a47c" };
// Cities whose public buildings read as pale limestone or marble rather than the
// shared tan default. Rome and Ephesus are both documented marble cities.
const MARBLE_CITIES = new Set(["Roma", "Ephesus", "Lepcis Magna"]);
// Cities whose aqueducts are drawn raised in the 3D scene, from their own sourced course file.
const CITY_AQUEDUCT_FILES: Record<string, string> = {
  Roma: "data/city-aqueducts.v1.geojson",
  Ephesus: "data/city-aqueducts-ephesus.v1.geojson",
};

function addTimelineData(scene: CityScene) {
  const entries = CITY_MONUMENTS[scene.name];
  const byName = new Map(entries.flatMap(entry => (entry.names ?? []).map(name => [name, entry] as const)));
  const contextReserves = scene.landmarks.features.filter(feature => {
    const name = feature.properties?.name;
    return name === "Temple Mount platform" || !!byName.get(name)?.mass;
  });
  const scaleAbout = (ring: GeoJSON.Position[], factor: number): GeoJSON.Position[] => {
    const lon = ring.reduce((a, p) => a + p[0], 0) / ring.length;
    const lat = ring.reduce((a, p) => a + p[1], 0) / ring.length;
    return ring.map(([x, y]) => [lon + (x - lon) * factor, lat + (y - lat) * factor]);
  };
  const annotate = (feature: GeoJSON.Feature): GeoJSON.Feature[] => {
    // Anything already recorded as post-117 context is not shown at all: the scene
    // hides what did not exist yet instead of greying it.
    if (feature.properties?.later === true) return [];
    const entry = byName.get(feature.properties?.name);
    if (!entry || entry.mass) return []; // Undated or replaced by a dated form below.
    const annotated = { ...feature, properties: { ...feature.properties, name: entry.title, monumentId: entry.id, from: entry.from, later: false, ...(entry.labelSide ? { landmarkSide: entry.labelSide } : {}) } };
    if (entry.court && feature.geometry.type === "Polygon") {
      return courtGeometry(annotated as GeoJSON.Feature<GeoJSON.Polygon>, entry.court.roofHeight, entry.court.depth);
    }
    const out: GeoJSON.Feature[] = [annotated];
    // A tiled roof cap so plain landmark slabs read as roofed buildings.
    const height = Number(feature.properties?.height ?? 0);
    const named = String(feature.properties?.name ?? "");
    if (scene.name === "Roma" && feature.geometry.type === "Polygon" && feature.properties?.kind === "landmark" &&
        height >= 9 && !named.includes("Colosseum")) {
      out.push({ type: "Feature", geometry: { type: "Polygon", coordinates: [scaleAbout((feature.geometry as GeoJSON.Polygon).coordinates[0], 0.93)] },
        properties: { ...annotated.properties, kind: "landmark", base: height, height: 2.6, stone: "#a8623f" } });
    }
    return out;
  };
  scene.landmarks.features = scene.landmarks.features.flatMap(annotate);
  const named = new Set<string>();
  scene.labels.features = scene.labels.features.flatMap(annotate).filter(feature => {
    const id = String(feature.properties?.monumentId);
    if (named.has(id)) return false;
    named.add(id);
    return true;
  });
  for (const entry of entries) {
    // A monument that also draws a mass is labelled on the mass itself; a site
    // label at the same spot would print the name twice.
    if (entry.site && !entry.mass) scene.labels.features.push({type:"Feature", geometry:{type:"Point", coordinates:entry.site}, properties:{name:entry.title,monumentId:entry.id,from:entry.from,h:0,later:false,...(entry.labelSide ? {labelSide:entry.labelSide} : {})}});
    if (!entry.mass) continue;
    const features = monumentGeometry({ ...entry, mass: entry.mass });
    const [x,y] = entry.mass.center;
    scene.landmarks.features.push(...features);
    if (entry.noLabel) continue;
    scene.labels.features.push({type:"Feature", geometry:{type:"Point",coordinates:[x,y]}, properties:{name:entry.mapLabel ?? entry.title,monumentId:entry.id,from:entry.from,h:entry.mass.height,rank:entry.labelRank ?? entry.mass.height,later:false,...(entry.labelSide ? {labelSide: entry.labelSide} : {})}});
  }
  // On the Temple Mount the dated block carries the name on the map; the
  // precinct label printed across the block, so the dashed outline goes without
  // its own label and the card explains the precinct.
  scene.labels.features = scene.labels.features.filter(feature => String(feature.properties?.monumentId) !== "jerusalem-precinct");
  // Leave space around the sources' footprints even before the monuments'
  // timeline dates, so simulated structures cannot stand in for future sites.
  const bounds = (feature: GeoJSON.Feature): [number, number, number, number] => {
    const geometry = feature.geometry;
    if (geometry.type === "Point") { const [x,y] = geometry.coordinates; return [x,y,x,y]; }
    if (geometry.type !== "Polygon" && geometry.type !== "MultiPolygon") return [Infinity, Infinity, -Infinity, -Infinity];
    const rings = geometry.type === "Polygon" ? geometry.coordinates : geometry.coordinates.flat();
    let w = Infinity, s = Infinity, e = -Infinity, n = -Infinity;
    for (const ring of rings) for (const [x, y] of ring) {
      w = Math.min(w, x); s = Math.min(s, y); e = Math.max(e, x); n = Math.max(n, y);
    }
    return [w,s,e,n];
  };
  const padY = 22 / 110540, padX = 22 / (111320 * Math.cos(scene.center[1] * Math.PI / 180));
  const siteReserves = CENTRAL_MONUMENTS[scene.name] ? scene.labels.features.filter(f => f.properties?.h === 0) : [];
  const reserveFeatures = [...scene.landmarks.features, ...contextReserves, ...siteReserves];
  const cityBoxes = scene.boundary.features.map(bounds).filter(box => Number.isFinite(box[0]));
  const cityArea = cityBoxes.length
    ? (Math.max(...cityBoxes.map(box => box[2])) - Math.min(...cityBoxes.map(box => box[0])))
      * (Math.max(...cityBoxes.map(box => box[3])) - Math.min(...cityBoxes.map(box => box[1])))
    : 0;
  const reserves = reserveFeatures.map(feature => ({
    id: String(feature.properties?.monumentId ?? ""),
    box: bounds(feature),
    // The year the reserving monument appears: before it, the space it will
    // occupy is still ordinary city.
    from: (CITY_MONUMENTS[scene.name] ?? []).find(entry => entry.id === String(feature.properties?.monumentId ?? ""))?.from ?? Infinity,
  }))
    // A landmark whose box spans most of the city is its outline, not a building
    // site: Jerusalem's approximate city wall is one, and reserving against it
    // emptied the whole city of houses at every year.
    .filter(reserve => {
      const [w, s, e, n] = reserve.box;
      if (![w, s, e, n].every(Number.isFinite)) return true;
      return !(cityArea > 0 && (e - w) * (n - s) > cityArea * 0.5);
    });
  scene.buildings.features = scene.buildings.features.flatMap(feature => {
    const [w,s,e,n] = bounds(feature);
    const hits = reserves.filter(({ box: [x0,y0,x1,y1] }) => e > x0 - padX && w < x1 + padX && n > y0 - padY && s < y1 + padY);
    if (!hits.length) return [feature];
    // Jerusalem before AD 70: the platform precinct was not an empty field, so
    // its blocks stay until the platform itself appears (now 79 BC) instead of
    // leaving a hole in the middle of the city. A block on the platform edge
    // overlaps several monuments - the precinct, the Western Wall, a gate - so
    // the earliest of them dates it; taking only the first match left houses
    // standing inside the precinct until the AD 17 Herodian monuments.
    if (scene.name === "Hierosolyma") {
      const from = Math.min(...hits.map(hit => hit.from));
      if (!Number.isFinite(from)) return [];
      const until = Math.min(Number(feature.properties?.until ?? Infinity), from);
      // The platform's own ground is paved, not built on: those blocks leave no
      // ruin behind, while every other block does once the city falls.
      const onPlatform = hits.some(hit => hit.id === "jerusalem-precinct");
      return [{ ...feature, properties: { ...feature.properties, until, precinct: true, ...(onPlatform ? { platform: true } : {}) } }];
    }
    return [];
  });
  // The platform was paved, not planted: no street trees on it at any date.
  const platform = scene.landmarks.features.find(feature => String(feature.properties?.monumentId) === "jerusalem-precinct");
  if (scene.name === "Hierosolyma" && scene.trees && platform) {
    const [x0, y0, x1, y1] = bounds(platform);
    scene.trees.features = scene.trees.features.filter(({ geometry }) => {
      const [x, y] = geometry.coordinates as [number, number];
      return x < x0 || x > x1 || y < y0 || y > y1;
    });
  }
}

function filtersForYear(name: string, year: number, modelReady = false) {
  const entries = CITY_MONUMENTS[name];
  if (!entries) return null;
  const active = entries.filter(entry => showMonumentAtYear(name, entry.from, year, entry.until)).map(entry => entry.id);
  const allowed: FilterSpecification = ["in", ["get", "monumentId"], ["literal", active]];
  const massingAllowed: FilterSpecification = modelReady ? ["all", allowed, ["!=", ["get", "monumentId"], "colosseum"]] : allowed;
  return {
    landmarks: ["all", ["==", ["get", "kind"], "landmark"], massingAllowed] as FilterSpecification,
    track: ["all", ["==", ["get", "kind"], "track"], allowed] as FilterSpecification,
    open: ["all", ["in", ["get", "kind"], ["literal", ["open", "arena"]]], massingAllowed] as FilterSpecification,
    outline: ["all", ["==", ["get", "kind"], "outline"], allowed] as FilterSpecification,
    labels: allowed,
    gates: ["all", allowed, ["has", "labelSide"]] as FilterSpecification,
    regularLabels: ["all", allowed, ["!", ["has", "labelSide"]], ["!", ["has", "landmarkSide"]], ["!", ["has", "clampAnchor"]], ["!", ["has", "clampHidden"]]] as FilterSpecification,
    clampedLabels: ["all", allowed, ["!", ["has", "labelSide"]], ["!", ["has", "landmarkSide"]], ["has", "clampAnchor"]] as FilterSpecification,
    sidedLabels: ["all", allowed, ["has", "landmarkSide"], ["!", ["has", "clampHidden"]]] as FilterSpecification,
    activeKey: active.join("|"),
  };
}

const modelLayer = "city3d-colosseum-model";
const modelState = new WeakMap<MapLibreMap, { year: number; ready: boolean }>();
const chronologicalFilterVersions = new WeakMap<MapLibreMap, Map<string, string>>();
/** The label features as generated, before the edge clamp rewrites their anchors. */
const labelBases = new WeakMap<MapLibreMap, globalThis.Map<string, GeoJSON.FeatureCollection>>();
const labelSignatures = new WeakMap<MapLibreMap, globalThis.Map<string, string>>();
export function setMonumentYear(map: MapLibreMap, name: string, year: number) {
  for (const base of aqueductLayerIds) {
    const id = sceneId(base, name);
    if (map.getLayer(id)) map.setFilter(id, (base === "city3d-aqueduct-line" ? aqueductRouteFilter(year)
      : base === "city3d-aqueduct-inferred" ? aqueductInferredFilter(year)
      : aqueductFilter(year)) as Parameters<MapLibreMap["setFilter"]>[1]);
  }
  // Jerusalem's planting thins after the city fell: the trees marked with an end
  // year drop out from AD 70 on, so the hillside reads emptier over the ruins.
  const treeLayer = sceneId("city3d-trees", name);
  if (name === "Hierosolyma" && map.getLayer(treeLayer)) {
    map.setFilter(treeLayer, (year >= 70 ? ["!=", ["get", "until"], 70] : null) as Parameters<MapLibreMap["setFilter"]>[1]);
  }
  if (name === "Roma") {
    const hasRome = !!map.getSource(sceneId("city3d-landmarks", name));
    if (hasRome && year >= 80) {
      const current = modelState.get(map);
      if (current) current.year = year;
      else {
        const request = { year, ready: false };
        modelState.set(map, request);
        void import("./ColosseumModel").then(({ colosseumLayer }) => {
          if (modelState.get(map) !== request || !map.getLayer(sceneId("city3d-landmarks", "Roma"))) return;
          map.addLayer(colosseumLayer(map, ready => {
            if (modelState.get(map) !== request) return;
            request.ready = ready;
            setMonumentYear(map, name, request.year);
          }), sceneId("city3d-landmark-points", "Roma"));
        }).catch(() => { /* Keep dated massing as the fallback. */ });
      }
    } else clearColosseum(map);
  }
const ready = name === "Roma" && modelState.get(map)?.ready === true;
  const filters = filtersForYear(name, year, ready);
  if (!filters) return;
  let versions = chronologicalFilterVersions.get(map);
  if (!versions) chronologicalFilterVersions.set(map, versions = new Map());
  const standing = showMonumentAtYear(name, -Infinity, year);
  const housing = standing && year >= (COLONIAL_HOUSING_FROM[name] ?? -Infinity);
  const version = `${standing}:${housing}:${filters.activeKey}:${ready}:${year}`;
  if (versions.get(name) === version) return;
  versions.set(name, version);
  for (const [layer, filter] of Object.entries({
    "city3d-outline-fill": filters.outline, "city3d-outline": filters.outline,
    "city3d-track": filters.track, "city3d-open": filters.open, "city3d-landmarks": filters.landmarks,
    "city3d-labels": filters.regularLabels, "city3d-labels-clamped": filters.clampedLabels, "city3d-gate-labels": filters.gates, "city3d-landmark-points": filters.labels,
  })) if (map.getLayer(sceneId(layer, name))) map.setFilter(sceneId(layer, name), filter);
  const blocks = sceneId("city3d-simulated", name);
  if (map.getLayer(blocks)) {
    map.setLayoutProperty(blocks, "visibility", housing ? "visible" : "none");
    // Blocks carry the year they were built, so the city grows across the timeline.
    // Blocks can also end: Jerusalem's housing stops with the destruction of AD 70.
    map.setFilter(blocks, ["all",
      ["any", ["!", ["has", "built"]], ["<=", ["get", "built"], year]],
      ["any", ["!", ["has", "until"]], [">", ["get", "until"], year]],
    ]);
  }
  const ruinFeet = sceneId("city3d-ruin-footprints", name);
  if (map.getLayer(ruinFeet)) {
    // The footprints of the houses that ended: shown only once the site is in ruins.
    // Driven by the scene's own destruction year, not by `standing`, which only
    // tracks Pompeii's eruption.
    const ruined = year >= (ruinedFrom.get(name) ?? Infinity);
    map.setLayoutProperty(ruinFeet, "visibility", ruined ? "visible" : "none");
    // Blocks that give way to a precinct (Jerusalem before AD 17) leave nothing
    // behind: their ground is the platform, not a ruin field.
    // Only the houses that ended with the city leave a footprint: blocks that
    // gave way to a monument earlier (Jerusalem's platform, the AD 17 works)
    // carry an earlier `until` and their ground is the monument, not a ruin.
    map.setFilter(ruinFeet, ["all", ["has", "until"], ["<=", ["get", "until"], year], ["!", ["has", "platform"]]]);
  }
  // The legion's camp belongs to the ruined state for the same reason.
  for (const layer of ["city3d-legion-precinct", "city3d-legion-tents", "city3d-legion-banners", "city3d-legion-label"]) {
    const legionLayer = sceneId(layer, name);
    if (map.getLayer(legionLayer)) map.setLayoutProperty(legionLayer, "visibility", year >= (ruinedFrom.get(name) ?? Infinity) ? "visible" : "none");
  }
  const buried = sceneId("city3d-buried-site", name);
  if (map.getLayer(buried)) map.setLayoutProperty(buried, "visibility", standing ? "none" : "visible");
  // Pompeii after the eruption: the excavated footprints stand in for the town.
  const ruins = sceneId("city3d-ruins", name);
  if (map.getLayer(ruins)) map.setLayoutProperty(ruins, "visibility", standing ? "none" : "visible");
}

const aqueductLayerIds = ["city3d-aqueduct-line", "city3d-aqueduct-inferred", "city3d-aqueduct-label", "city3d-aqueduct-arcade"];
const aqueductFilter = (year: number): FilterSpecification => ["<=", ["get", "from"], year];
/**
 * The dashed course line marks where the route is documented but its structure is
 * not: covered channels, tunnels, the straight links between surveyed ways. Where
 * a source puts the channel on arches or on a substruction wall the masonry is
 * drawn, and the line drawn over it turned the arcade into a string of beads at
 * every zoom below the city's own. Those segments keep the masonry only.
 */
const aqueductRouteFilter = (year: number): FilterSpecification => ["all",
  ["<=", ["get", "from"], year], ["!", ["get", "arches"]], ["!", ["get", "substructure"]], ["!", ["get", "inferred"]]];
/** The undocumented link into town, drawn as a lighter dotted run. */
const aqueductInferredFilter = (year: number): FilterSpecification => ["all",
  ["<=", ["get", "from"], year], ["get", "inferred"]];
const sceneLayerIds = [...aqueductLayerIds, "city3d-track", "city3d-historic-water-fill", "city3d-historic-water-edge", "city3d-historic-water-label", "city3d-simulated", "city3d-ruin-footprints", "city3d-buried-site", "city3d-ruins", "city3d-legion-precinct", "city3d-legion-tents", "city3d-legion-banners", "city3d-legion-label", "city3d-road-kerb", "city3d-road-paving", "city3d-road-joints", "city3d-street-edge", "city3d-street-paving", "city3d-street-names", "city3d-trees", "city3d-outline-fill", "city3d-outline", "city3d-open", "city3d-landmarks", "city3d-landmark-points", "city3d-labels", "city3d-labels-clamped", "city3d-gate-labels", "city3d-landmark-side-labels", "city3d-bridge"];
const sceneSourceIds = ["city3d-aqueducts", "city3d-historic-water", "city3d-aqueduct-arches", "city3d-aqueduct-anchors", "city3d-buildings", "city3d-roads", "city3d-ruins", "city3d-legion-camp", "city3d-landmarks", "city3d-labels", "city3d-city-boundary", "city3d-streets", "city3d-trees", "city3d-bridges"];

function sceneId(base: string, name: string) {
  return `${base}:${name}`;
}

/** Year each scene's houses end; drives the ruin-footprint and legion layers. */
const ruinedFrom = new Map<string, number>();

/** The legionary camp drawn south-west of the Temple Mount after AD 70. */
const LEGION_CAMP = { center: [35.2295, 31.7740] as [number, number], width: 240, depth: 190, bearing: -18 };

function legionCamp(): GeoJSON.FeatureCollection {
  const { center, width, depth, bearing } = LEGION_CAMP;
  const rad = (bearing * Math.PI) / 180;
  const toLngLat = (x: number, y: number): [number, number] => {
    const dx = x * Math.cos(rad) - y * Math.sin(rad);
    const dy = x * Math.sin(rad) + y * Math.cos(rad);
    return [center[0] + dx / (111320 * Math.cos((center[1] * Math.PI) / 180)), center[1] + dy / 111320];
  };
  const ring = (cx: number, cy: number, hx: number, hy: number): [number, number][] => [
    toLngLat(cx - hx, cy - hy), toLngLat(cx + hx, cy - hy), toLngLat(cx + hx, cy + hy), toLngLat(cx - hx, cy + hy), toLngLat(cx - hx, cy - hy),
  ];
  const features: GeoJSON.Feature[] = [
    { type: "Feature", properties: { kind: "precinct" }, geometry: { type: "LineString", coordinates: ring(0, 0, width / 2, depth / 2) } },
  ];
  const rows = 4, cols = 5;
  for (const side of [-1, 1]) {
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = (col - (cols - 1) / 2) * (width / (cols + 1.4));
        const y = side * (20 + row * (depth / (rows * 2 + 0.8)));
        features.push({ type: "Feature", properties: { kind: "tent", height: 3.4, tone: row % 2 ? "#cdb894" : "#c3ad86" },
          geometry: { type: "Polygon", coordinates: [ring(x, y, 9, 7)] } });
      }
    }
  }
  for (const [x, y] of [[-width / 2 + 18, -depth / 2 + 18], [width / 2 - 18, -depth / 2 + 18], [-width / 2 + 18, depth / 2 - 18], [width / 2 - 18, depth / 2 - 18], [0, 0]] as [number, number][]) {
    features.push({ type: "Feature", properties: { kind: "banner", height: 9 }, geometry: { type: "Polygon", coordinates: [ring(x, y, 1.8, 0.7)] } });
  }
  features.push({ type: "Feature", properties: { kind: "label", name: "Legio X Fretensis camp (approximate site)" },
    geometry: { type: "Point", coordinates: toLngLat(0, -depth / 2 - 26) } });
  return { type: "FeatureCollection", features };
}

function clearColosseum(map: MapLibreMap) {
  modelState.delete(map);
  if (map.getLayer(modelLayer)) map.removeLayer(modelLayer);
}

/**
 * PROBE (switch-bug diagnosis): remove and re-add this city's building source,
 * with the layers that use it, once the mount has settled. The terrain toggle
 * proves the tile pipeline can be reset; this tries the same reset without
 * touching the terrain.
 */
export function recycleCitySource(map: MapLibreMap, scene: CityScene, year: number, streetsVisible = true) {
  const suffix = `:${scene.name}`;
  const sourceId = `city3d-buildings${suffix}`;
  const style = map.getStyle();
  const specs = style.layers
    .filter((layer) => (layer as { source?: string }).source === sourceId)
    .map((layer) => ({ layer, index: style.layers.findIndex((entry) => entry.id === layer.id) }));
  if (!specs.length || !map.getSource(sourceId)) return;
  for (const { layer } of specs) if (map.getLayer(layer.id)) map.removeLayer(layer.id);
  if (map.getSource(sourceId)) map.removeSource(sourceId);
  map.addSource(sourceId, { type: "geojson", data: scene.buildings });
  for (const { layer, index } of specs) {
    const before = style.layers[index + 1]?.id;
    if (before && map.getLayer(before)) map.addLayer(layer as unknown as Parameters<MapLibreMap["addLayer"]>[0], before);
    else map.addLayer(layer as unknown as Parameters<MapLibreMap["addLayer"]>[0]);
  }
  setMonumentYear(map, scene.name, year);
  void streetsVisible;
}

export function removeSceneLayers(map: MapLibreMap, name: string) {
  if (name === "Roma") clearColosseum(map);
  chronologicalFilterVersions.get(map)?.delete(name);
  labelSignatures.get(map)?.delete(name);
  for (const base of sceneLayerIds) {
    const id = sceneId(base, name);
    if (map.getLayer(id)) map.removeLayer(id);
  }
  // The lists above are the layers this file adds today. A layer added by a
  // later change and left off them outlives its own teardown, and its source
  // then refuses to be removed (a source in use throws), which aborts the rest
  // of the teardown and leaves the city half built. Sweeping by the scene's own
  // suffix makes the teardown complete whatever the lists say.
  const suffix = `:${name}`;
  for (const layer of map.getStyle().layers) {
    if (layer.id.endsWith(suffix) && map.getLayer(layer.id)) map.removeLayer(layer.id);
  }
  for (const base of sceneSourceIds) {
    const id = sceneId(base, name);
    if (map.getSource(id)) map.removeSource(id);
  }
  for (const id of Object.keys(map.getStyle().sources)) {
    if (id.endsWith(suffix) && map.getSource(id)) map.removeSource(id);
  }
}

export function addSceneLayers(map: MapLibreMap, scene: CityScene, year: number, streetsVisible = true) {
  const id = (base: string) => sceneId(base, scene.name);
  const add = (base: string, data: GeoJSON.FeatureCollection) => {
    map.addSource(id(base), { type: "geojson", data });
    // TEMP PROBE (switch-bug diagnosis): what the scene actually handed the style.
    console.log("[city3d] add source", id(base), "features=" + (data?.features?.length ?? -1));
  };
  // Keep city markers above monuments, and monuments distinct from the fill.
  const addLayer = (layer: Parameters<MapLibreMap["addLayer"]>[0]) => map.addLayer(layer, "cities");
  // A basin whose edge has moved since antiquity: a dashed approximate outline
  // and a name. The block mask treats the same ring as water, so nothing is
  // built where the drawing says the sea was.
  const basins = HISTORIC_WATER[scene.name];
  if (basins?.length) {
    map.addSource(id("city3d-historic-water"), { type: "geojson", data: {
      type: "FeatureCollection",
      features: basins.flatMap(basin => {
        const rings = basin.ring;
        const at = basin.labelAt ?? [
          rings.reduce((sum, p) => sum + p[0], 0) / rings.length,
          rings.reduce((sum, p) => sum + p[1], 0) / rings.length,
        ];
        const polygon = { type: "Feature" as const,
          geometry: { type: "Polygon" as const, coordinates: [rings] }, properties: { label: "" } };
        return basin.label
          ? [polygon, { type: "Feature" as const, geometry: { type: "Point" as const, coordinates: at },
              properties: { label: basin.label } }]
          : [polygon];
      }),
    } });
    // Painted as water, not just outlined: the basin is drawn in the same tone as
    // the mapped sea so it reads as a harbour the city sits around, while the
    // dashed edge keeps the outline's approximation visible.
    addLayer({ id: id("city3d-historic-water-fill"), type: "fill", source: id("city3d-historic-water"),
      filter: ["==", ["geometry-type"], "Polygon"],
      paint: { "fill-color": "#b5cdca", "fill-opacity": 1 } });
    addLayer({ id: id("city3d-historic-water-edge"), type: "line", source: id("city3d-historic-water"),
      layout: { "line-join": "round", "line-cap": "round" },
      paint: { "line-color": "#5f8785", "line-width": ["interpolate", ["linear"], ["zoom"], 12, 1.4, 16, 2.4],
        "line-dasharray": [2.2, 1.6], "line-opacity": 0.85 } });
    addLayer({ id: id("city3d-historic-water-label"), type: "symbol", source: id("city3d-historic-water"),
      filter: ["all", ["==", ["geometry-type"], "Point"], ["!=", ["get", "label"], ""]],
      layout: { "text-field": ["get", "label"], "text-font": ["Noto Sans Bold"],
        "text-size": ["interpolate", ["linear"], ["zoom"], 12.2, 9.5, 16, 11.5],
        "text-max-width": 8, "text-allow-overlap": true, "text-ignore-placement": true },
      paint: { "text-color": "#2f504d", "text-halo-color": "#eef4f2", "text-halo-width": 1.4 } });
  }
  if (scene.streets?.features.length) {
    add("city3d-streets", scene.streets);
    const layout = { "line-join": "round" as const, "line-cap": "round" as const,
      visibility: streetsVisible ? "visible" as const : "none" as const };
    // Roman road surfaces: a narrow basalt kerb and a grey limestone carriageway,
    // kept thin so the streets read as lanes rather than as ribbons.
    addLayer({ id: id("city3d-street-edge"), type:"line", source:id("city3d-streets"), minzoom:13.2, layout,
      paint: {"line-color":"#8d8578","line-opacity":0.8,
        "line-width":["interpolate",["linear"],["zoom"],13.2,1.3,16,["+",1.1,["*",0.40,["get","width"]]],18,["+",1.8,["*",0.48,["get","width"]]]]} });
    addLayer({ id: id("city3d-street-paving"), type:"line", source:id("city3d-streets"), minzoom:13.2, layout,
      paint: {"line-color":"#cdc8ba","line-opacity":0.95,
        "line-width":["interpolate",["linear"],["zoom"],13.2,0.9,16,["*",0.52,["get","width"]],18,["+",0.9,["*",0.60,["get","width"]]]]} });
    addLayer({ id:id("city3d-street-names"), type:"symbol", source:id("city3d-streets"), minzoom:14.75,
      layout:{visibility:layout.visibility,"symbol-placement":"line","symbol-spacing":520,"text-field":["get","name"],
        "text-size":10,"text-font":["Noto Sans Bold"],"text-offset":[0,0.9],"text-padding":4,"text-optional":true},
      paint:{"text-color":"#6e5137","text-halo-color":"#fbedd7","text-halo-width":1.2} });
  }
  add("city3d-buildings", scene.buildings);
  addLayer({
    id: id("city3d-simulated"), type: "fill-extrusion", source: id("city3d-buildings"), minzoom: 10.3,
    paint: {
      "fill-extrusion-color": ["case", ["has","tone"], ["to-color",["get","tone"]],
        ["interpolate", ["linear"], ["get", "height"], 6, "#b59b7c", 16, "#977d60"]],
      "fill-extrusion-height": ["get", "height"],
      "fill-extrusion-base": ["coalesce", ["get", "base"], 0],
      "fill-extrusion-opacity": 0.88,
    },
  });
  if (scene.destroyedFrom != null) {
    // Mirror of the Pompeii convention: after the destruction the same footprints
    // stay on the map as flat excavated masses, in the ruin tone and at the same
    // 1.8 m the excavated Pompeii outlines use, instead of vanishing outright.
    ruinedFrom.set(scene.name, scene.destroyedFrom);
    addLayer({
      id: id("city3d-ruin-footprints"), type: "fill-extrusion", source: id("city3d-buildings"), minzoom: 10.3,
      layout: { visibility: "none" },
      paint: { "fill-extrusion-color": "#c0ab90", "fill-extrusion-height": 1.8, "fill-extrusion-opacity": 0.9 },
      filter: ["all", ["has", "until"], ["<=", ["get", "until"], 117]],
    });
  }
  if (scene.name === "Hierosolyma" && scene.destroyedFrom != null) {
    // The legion's camp after AD 70. Its site is debated, so it is drawn as an
    // explicit illustration - a dashed precinct, rows of tents and Roman standards -
    // and the city card says the location is approximate.
    add("city3d-legion-camp", legionCamp());
    addLayer({ id: id("city3d-legion-precinct"), type: "line", source: id("city3d-legion-camp"),
      filter: ["==", ["get", "kind"], "precinct"], layout: { visibility: "none" },
      paint: { "line-color": "#8d5c36", "line-width": 2.2, "line-dasharray": [2, 1.5] } });
    addLayer({ id: id("city3d-legion-tents"), type: "fill-extrusion", source: id("city3d-legion-camp"),
      filter: ["==", ["get", "kind"], "tent"], layout: { visibility: "none" },
      paint: { "fill-extrusion-color": ["get", "tone"], "fill-extrusion-height": ["get", "height"], "fill-extrusion-opacity": 0.92 } });
    addLayer({ id: id("city3d-legion-banners"), type: "fill-extrusion", source: id("city3d-legion-camp"),
      filter: ["==", ["get", "kind"], "banner"], layout: { visibility: "none" },
      paint: { "fill-extrusion-color": "#9d3b31", "fill-extrusion-height": ["get", "height"], "fill-extrusion-opacity": 0.95 } });
    addLayer({ id: id("city3d-legion-label"), type: "symbol", source: id("city3d-legion-camp"),
      filter: ["==", ["get", "kind"], "label"], layout: { visibility: "none", "text-field": ["get", "name"],
        "text-size": 11, "text-font": ["Noto Sans Bold"], "text-offset": [0, -0.7], "text-padding": 3 },
      paint: { "text-color": "#6e5137", "text-halo-color": "#fbedd7", "text-halo-width": 1.3 } });
  }
  if (scene.roads?.features.length) {
    // Paved consular roads. A dark kerb, a pale limestone surface and a jointed
    // slab band on top read as Roman stone paving; screen-space widths keep the
    // four-metre road visible at city scale.
    add("city3d-roads", scene.roads);
    const roadLayout = { "line-join": "round" as const, "line-cap": "round" as const };
    const roadWidth = (k: number): ExpressionSpecification => ["interpolate", ["linear"], ["zoom"], 11, 1.6 * k, 14, 2.9 * k, 16, 4.3 * k, 18, 6.6 * k];
    addLayer({ id: id("city3d-road-kerb"), type: "line", source: id("city3d-roads"), layout: roadLayout,
      paint: { "line-color": "#6f6759", "line-opacity": 0.92, "line-blur": 0.3, "line-width": roadWidth(1.32) } });
    addLayer({ id: id("city3d-road-paving"), type: "line", source: id("city3d-roads"), layout: roadLayout,
      paint: { "line-color": "#dccbaa", "line-opacity": 0.96, "line-width": roadWidth(1) } });
    addLayer({ id: id("city3d-road-joints"), type: "line", source: id("city3d-roads"),
      layout: { "line-join": "round" as const, "line-cap": "butt" as const },
      paint: { "line-color": "#9c8f79", "line-opacity": 0.7, "line-dasharray": [1.2, 0.5], "line-width": roadWidth(1) } });
  }
  if (scene.trees?.features.length) {
    // Judea is planted with cypress: a tall dark column, not the round Italian crown.
    const sprite = (scene.name === "Hierosolyma" ? ensureCypressSprite(map) : undefined) ?? ensureTreeSprite(map);
    if (sprite) {
      add("city3d-trees", scene.trees);
      // Pompeii's street planting read too large against its houses at close zoom.
      const treeScale = scene.name === "Pompeii" ? 0.62 : 1;
      addLayer({ id:id("city3d-trees"), type:"symbol", source:id("city3d-trees"),minzoom:14.2,
        layout:{"icon-image":sprite,"icon-anchor":"bottom","icon-pitch-alignment":"viewport","icon-allow-overlap":true,
          // The cypress art is a tall narrow column, so it takes a smaller icon-size
          // than the round crown to stand at the same height on the street.
          "icon-ignore-placement":true,"icon-size":["interpolate",["linear"],["zoom"],14.2,["*",treeScale * (scene.name === "Hierosolyma" ? 0.17 : 0.25),["get","size"]],16,["*",treeScale * (scene.name === "Hierosolyma" ? 0.44 : 0.66),["get","size"]],17.5,["*",treeScale * (scene.name === "Hierosolyma" ? 0.70 : 1.05),["get","size"]]]} });
    }
  }
  // Aqueducts are drawn whether or not the city has monument massing: a route that
  // reaches the town is part of the scene, not a decoration of the monuments.
  if (scene.aqueducts?.features.length) {
    add("city3d-aqueducts", scene.aqueducts);
    add("city3d-aqueduct-anchors", {
      type: "FeatureCollection", features: scene.aqueducts.features.filter(route => (route.properties as unknown as { label?: boolean })?.label !== false).map(route => {
        const path = route.geometry.coordinates;
        // Anchor the label on the route vertex nearest the city, so the aqueduct
        // can be found from the city view instead of only far out in the hills.
        const [cx, cy] = scene.center;
        const kx = 111.32 * Math.cos(cy * Math.PI / 180), ky = 110.57;
        const gapTo = ([x, y]: GeoJSON.Position) => Math.hypot((x - cx) * kx, (y - cy) * ky) * 1000;
        const last = path[path.length - 1];
        // Anchor the label on the route's own approach just outside the town, so it
        // lands in the default frame instead of on a far vertex out in the hills.
        const onApproach = gapTo(last) <= 400;
        const coordinates = onApproach
          ? (() => {
            // Sit the label about a third of a kilometre out on the approach: far
            // enough from the town's own monument labels not to collide with them,
            // close enough to stay in the default frame.
            const before = path[path.length - 2] ?? last;
            const span = Math.hypot((last[0] - before[0]) * kx, (last[1] - before[1]) * ky) * 1000;
            const t = span > 0 ? Math.min(1, 70 / span) : 0;
            return [last[0] + (before[0] - last[0]) * t, last[1] + (before[1] - last[1]) * t] as [number, number];
          })()
          : path.reduce((best, p) => gapTo(p) < gapTo(best) ? p : best);
        return { type: "Feature", properties: route.properties, geometry: { type: "Point", coordinates } };
      }),
    });
    if (scene.aqueductArches?.features.length) {
      add("city3d-aqueduct-arches", scene.aqueductArches);
      addLayer({
        id: id("city3d-aqueduct-arcade"), type: "fill-extrusion", source: id("city3d-aqueduct-arches"),
        filter: ["<=", ["get", "from"], year],
        paint: { "fill-extrusion-color": ["coalesce", ["get", "stone"], "#e2d2ad"],
          "fill-extrusion-base": ["coalesce", ["get", "base"], 0], "fill-extrusion-height": ["+", ["coalesce", ["get", "base"], 0], ["get", "height"]] },
      });
    }
    addLayer({
      id: id("city3d-aqueduct-line"), type: "line", source: id("city3d-aqueducts"), filter: aqueductRouteFilter(year),
      paint: { "line-color": "#286d70", "line-dasharray": [2, 1.6], "line-width": 3.4, "line-opacity": 0.96 },
    });
    addLayer({
      id: id("city3d-aqueduct-inferred"), type: "line", source: id("city3d-aqueducts"), filter: aqueductInferredFilter(year),
      paint: { "line-color": "#286d70", "line-dasharray": [1.7, 1.5], "line-width": 3.2, "line-opacity": 0.95 },
    });
    addLayer({
      id: id("city3d-aqueduct-label"), type: "symbol", source: id("city3d-aqueduct-anchors"), filter: aqueductFilter(year),
      layout: {
        // Republican aqueducts carry negative years, so the era word has to follow the sign.
        "text-field": ["case", ["<", ["get", "from"], 0],
          ["concat", ["get", "name"], " · ", ["to-string", ["abs", ["get", "from"]]], " BC"],
          ["concat", ["get", "name"], " · AD ", ["to-string", ["get", "from"]]]],
        "text-font": ["Noto Sans Bold"], "text-size": 11, "text-variable-anchor": ["top", "bottom", "right", "left"], "text-radial-offset": 0.55, "text-padding": 4,
      },
      paint: { "text-color": "#174b50", "text-halo-color": "#fffdf6", "text-halo-width": 2 },
    });
  }

  const byYear = filtersForYear(scene.name, year);
  if (!byYear) return;
  // Rome reads as a city of marble monuments among terracotta roofs, so its
  // undecorated landmark volumes take the pale stone tone rather than the tan
  // default used by the other settlements.
  const landmarkTone = MARBLE_CITIES.has(scene.name) ? "#e9dec6" : monumentColors.landmark;
  const openTone = MARBLE_CITIES.has(scene.name) ? "#dbc9a7" : monumentColors.open;
  add("city3d-landmarks", scene.landmarks);
  if (scene.name === "Pompeii") {
    add("city3d-city-boundary", scene.boundary);
    addLayer({ id: id("city3d-buried-site"), type: "line", source: id("city3d-city-boundary"),
      layout: { visibility: "none" }, paint: { "line-color": "#8d5c36", "line-width": 2.5, "line-dasharray": [2, 1.5] } });
    if (scene.osmBuildings?.features.length) {
      // The excavated footprints are what the site is after AD 79, so the buried
      // state shows the ruins rather than an empty outline.
      add("city3d-ruins", scene.osmBuildings);
      addLayer({ id: id("city3d-ruins"), type: "fill-extrusion", source: id("city3d-ruins"),
        layout: { visibility: "none" },
        paint: { "fill-extrusion-color": "#c0ab90", "fill-extrusion-height": 1.8, "fill-extrusion-opacity": 0.9 } });
    }
  }
  if (scene.landmarks.features.some(feature => feature.properties?.kind === "outline")) {
    addLayer({ id: id("city3d-outline-fill"), type: "fill", source: id("city3d-landmarks"), filter: byYear.outline,
      paint: { "fill-color": "#c9b391", "fill-opacity": 0.5 } });
    addLayer({ id: id("city3d-outline"), type: "line", source: id("city3d-landmarks"), filter: byYear.outline,
      paint: { "line-color": "#875235", "line-width": 2.6, "line-dasharray": [2, 1.2] } });
  }

  if (scene.landmarks.features.some(feature => feature.properties?.kind === "track")) addLayer({
    id: id("city3d-track"), type: "fill", source: id("city3d-landmarks"), filter: byYear.track,
    paint: { "fill-color": "#c69359", "fill-outline-color": "#986e44", "fill-opacity": 0.83 },
  });
  addLayer({
    id: id("city3d-open"),
    type: "fill-extrusion",
    source: id("city3d-landmarks"),
    filter: byYear.open,
    paint: { "fill-extrusion-color": openTone, "fill-extrusion-height": ["get", "height"] },
  });
  addLayer({
    id: id("city3d-landmarks"),
    type: "fill-extrusion",
    source: id("city3d-landmarks"),
    filter: byYear.landmarks,
    paint: {
      "fill-extrusion-color": ["coalesce", ["get", "stone"], landmarkTone],
      "fill-extrusion-base": ["coalesce", ["get", "base"], 0],
      "fill-extrusion-height": ["+", ["coalesce", ["get", "base"], 0], ["get", "height"]],
      "fill-extrusion-opacity": 1,
    },
  });
  add("city3d-labels", scene.labels);
  const bases = labelBases.get(map) ?? new globalThis.Map<string, GeoJSON.FeatureCollection>();
  bases.set(scene.name, scene.labels);
  labelBases.set(map, bases);
  addLayer({
    id: id("city3d-landmark-points"), type: "circle", source: id("city3d-labels"), minzoom: 10.3,
    filter: byYear.labels,
    paint: {
      "circle-radius": ["interpolate", ["linear"], ["zoom"], 11.5, 2.3, 16, 2.8],
      "circle-color": "#773f27",
      "circle-stroke-color": "#fff7e6", "circle-stroke-width": 1,
    },
  });
  addLayer({
    id: id("city3d-labels"),
    type: "symbol",
    source: id("city3d-labels"),
    filter: byYear.regularLabels,
    layout: {
      "text-field": ["get", "name"],
      "text-font": ["Noto Sans Bold"],
      "text-size": ["interpolate", ["linear"], ["zoom"], 12.2, 10, 16, 12],
      "text-variable-anchor": ["top", "bottom", "left", "right"],
      "text-radial-offset": 0.6,
      "text-max-width": 7,
      "text-padding": scene.name === "Hierosolyma" ? 3 : scene.streets ? 4 : 10,
      "text-allow-overlap": false,
      "text-ignore-placement": false,
      "text-optional": true,
      "symbol-sort-key": ["-", 0, ["coalesce", ["get", "rank"], ["get", "h"], 0]],
    },
    paint: {
      "text-color": "#3b2d1c",
      "text-halo-color": "#fffaf0",
      "text-halo-width": 1.6,
    },
  });
  // The gate and stair labels go in after the general labels, so a minor gate
  // yields its text to a monument that was already labelled on the map.
  if (scene.labels.features.some(feature => feature.properties?.labelSide)) addLayer({
    id: id("city3d-gate-labels"), type: "symbol", source: id("city3d-labels"), filter: byYear.gates,
    layout: {
      "text-field": ["get", "name"], "text-font": ["Noto Sans Bold"], "text-size": 10,
      "text-anchor": ["case", ["==", ["get", "labelSide"], "left"], "top-right", "bottom-left"],
      "text-offset": ["case", ["==", ["get", "labelSide"], "left"], ["literal", [-0.2, 0.8]], ["literal", [0.2, -0.8]]],
      "text-max-width": 8, "text-padding": 1,
    },
    paint: { "text-color": "#463321", "text-halo-color": "#fff7e6", "text-halo-width": 1.3 },
  });
  const labelLayout = {
    "text-field": ["get", "name"],
    "text-font": ["Noto Sans Bold"],
    "text-size": ["interpolate", ["linear"], ["zoom"], 12.2, 10, 16, 12],
    "text-max-width": 7,
    "text-padding": scene.name === "Hierosolyma" ? 3 : scene.streets ? 4 : 10,
    "text-allow-overlap": false,
    "text-ignore-placement": false,
    "text-optional": true,
    "symbol-sort-key": ["-", 0, ["coalesce", ["get", "rank"], ["get", "h"], 0]],
  } as Record<string, unknown>;
  // Same label, same style: this copy differs only in taking an explicit anchor,
  // used for the labels clampCityLabels moves back inside the canvas edge.
  addLayer({
    id: id("city3d-labels-clamped"),
    type: "symbol",
    source: id("city3d-labels"),
    filter: byYear.clampedLabels,
    layout: {
      ...labelLayout,
      "text-anchor": ["get", "clampAnchor"],
      "text-offset": ["get", "clampOffset"],
    } as unknown as SymbolLayerSpecification["layout"],
    paint: {
      "text-color": "#3b2d1c",
      "text-halo-color": "#fffaf0",
      "text-halo-width": 1.6,
    },
  });
  // A landmark whose name sits too close to a bigger neighbour gets an explicit
  // side instead of the collision-aware variable anchor, which would drop it.
  addLayer({
    id: id("city3d-landmark-side-labels"),
    type: "symbol",
    source: id("city3d-labels"),
    filter: byYear.sidedLabels,
    layout: {
      ...labelLayout,
      "text-anchor": ["case", ["==", ["get", "landmarkSide"], "left"], "top-right", "bottom-left"],
      "text-offset": ["case", ["==", ["get", "landmarkSide"], "left"], ["literal", [-0.35, 0.15]], ["literal", [0.35, -0.15]]],
    } as unknown as SymbolLayerSpecification["layout"],
    paint: {
      "text-color": "#3b2d1c",
      "text-halo-color": "#fffaf0",
      "text-halo-width": 1.6,
    },
  });
  setMonumentYear(map, scene.name, year);
  // TEMP PROBE B (switch-bug diagnosis): what the style holds right after the
  // scene is built, and whether anything about it changes over the next seconds.
  const probeSuffix = `:${scene.name}`;
  const probeB = (tag: string) => {
    const style = map.getStyle();
    const srcKeys = Object.keys(style.sources).filter((key) => key.endsWith(probeSuffix));
    const layerCount = style.layers.filter((layer) => layer.id.endsWith(probeSuffix)).length;
    console.log("[city3d] probeB", tag, "sources=" + srcKeys.length, "layers=" + layerCount,
      "styleLoaded=" + String(map.isStyleLoaded()), "loaded=" + String(map.loaded()),
      "keys=" + srcKeys.join("|"));
  };
  // TEMP PROBE C: what keeps the style un-loaded. Every source with its loaded
  // state, any layer pointing at a source that is no longer in the style, and
  // the sprite/glyph state.
  const probeC = () => {
    const style = map.getStyle();
    const sourceIds = Object.keys(style.sources);
    const loadedMap = sourceIds.map((key) => key + "=" + String(map.isSourceLoaded(key))).join(",");
    const dangling = style.layers
      .filter((layer) => "source" in layer && layer.source && !sourceIds.includes(String(layer.source)))
      .map((layer) => layer.id + "->" + String((layer as { source?: string }).source));
    const stillCity = style.layers.filter((layer) => layer.id.includes("city3d")).length;
    console.log("[city3d] probeC", "styleLoaded=" + String(map.isStyleLoaded()), "loaded=" + String(map.loaded()),
      "sources=" + sourceIds.length, "loadedMap=" + loadedMap,
      "dangling=" + dangling.length + (dangling.length ? ":" + dangling.join("|") : ""),
      "city3dLayers=" + stillCity,
      "sprite=" + String((style as { sprite?: unknown }).sprite ? "set" : "none"),
      "glyphs=" + String((style as { glyphs?: unknown }).glyphs ? "set" : "none"));
  };
  // TEMP PROBE D: the new sources' caches, and whether removing and re-adding
  // one layer bound to them arms the cache. Opt-in per page via window.__probeReadd.
  const probeD = () => {
    const styleCaches = (map as unknown as { style?: { sourceCaches?: Record<string, { used?: boolean; _sourceLoaded?: boolean; _tiles?: Record<string, unknown> }> } }).style?.sourceCaches ?? {};
    const cacheKeys = Object.keys(styleCaches).filter((key) => key.endsWith(probeSuffix));
    const info = cacheKeys.map((key) => key + "{used=" + String(styleCaches[key].used) + ",srcLoaded=" + String(styleCaches[key]._sourceLoaded) + ",tiles=" + Object.keys(styleCaches[key]._tiles ?? {}).length + "}").join(" ");
    console.log("[city3d] probeD", "caches=" + cacheKeys.length, info);
    if (!(window as unknown as { __probeReadd?: boolean }).__probeReadd) return;
    const simId = "city3d-simulated" + probeSuffix;
    const style = map.getStyle();
    const index = style.layers.findIndex((layer) => layer.id === simId);
    if (index < 0) { console.log("[city3d] probeD no sim layer", simId); return; }
    const spec = style.layers[index] as unknown as Parameters<MapLibreMap["addLayer"]>[0];
    const before = index + 1 < style.layers.length ? style.layers[index + 1].id : undefined;
    map.removeLayer(simId);
    map.addLayer(spec, before);
    console.log("[city3d] probeD readded", simId, "before=" + String(before));
    const buildingKey = "city3d-buildings" + probeSuffix;
    window.setTimeout(() => {
      const rendered = map.queryRenderedFeatures({ layers: [simId] }).length;
      const source = map.getSource(buildingKey) as unknown as { _data?: { features?: Array<{ geometry?: { coordinates?: unknown }; properties?: Record<string, unknown> }> } } | undefined;
      const features = source?._data?.features ?? [];
      const first = features[0];
      let coord: [number, number] | null = null;
      const geometry = first?.geometry as unknown as { type?: string; coordinates?: unknown } | undefined;
      if (geometry?.type === "Point") coord = geometry.coordinates as [number, number];
      else if (Array.isArray(geometry?.coordinates)) {
        const ring = (geometry?.coordinates as unknown[])[0];
        if (Array.isArray(ring) && Array.isArray(ring[0])) coord = ring[0] as [number, number];
      }
      const point = coord ? map.project(coord) : null;
      const at = point ? { x: Math.round(point.x), y: Math.round(point.y) } : null;
      const hitAtPoint = point ? map.queryRenderedFeatures([point.x, point.y], { layers: [simId] }).length : -1;
      const centre = map.project(map.getCenter());
      console.log("[city3d] probeD after", "srcLoaded=" + String(map.isSourceLoaded(buildingKey)),
        "rendered=" + rendered, "features=" + features.length,
        "coord=" + (coord ? coord.join(",") : "none"),
        "px=" + (at ? at.x + "," + at.y : "none"),
        "canvas=" + map.getCanvas().clientWidth + "x" + map.getCanvas().clientHeight,
        "centrePx=" + Math.round(centre.x) + "," + Math.round(centre.y),
        "hitAtPx=" + hitAtPoint,
        "color=" + String(map.getPaintProperty(simId, "fill-extrusion-color")),
        "opacity=" + String(map.getPaintProperty(simId, "fill-extrusion-opacity")),
        "height=" + String(map.getPaintProperty(simId, "fill-extrusion-height")),
        "base=" + String(map.getPaintProperty(simId, "fill-extrusion-base")),
        "visibility=" + String(map.getLayoutProperty(simId, "visibility")));
    }, 3500);
  };
  probeB("now");
  window.setTimeout(() => probeB("t+2s"), 2000);
  window.setTimeout(() => probeB("t+6s"), 6000);
  window.setTimeout(probeC, 6000);
  window.setTimeout(probeD, 6500);
}
/** Floating map controls on the phone sit over the canvas: clear them when
 * deciding whether a label still has room. */
const INSET = { left: 6, right: 54, top: 6, bottom: 40 };

/** MapLibre clips symbol text at the canvas edge instead of moving it, so a label
 * whose anchor point sits close to a phone-sized edge loses its first or last
 * letters. Labels that close to an edge take an explicit anchor that points the
 * text back into the map; the rest keep the collision-aware variable anchor. */
export function clampCityLabels(map: MapLibreMap, name: string) {
  const source = map.getSource(sceneId("city3d-labels", name)) as import("maplibre-gl").GeoJSONSource | undefined;
  const base = labelBases.get(map)?.get(name);
  if (!source || !base) return;
  const canvas = map.getCanvas();
  const width = canvas.clientWidth || canvas.width;
  const height = canvas.clientHeight || canvas.height;
  const edges: string[] = [];
  const features = base.features.map(feature => {
    const properties: Record<string, unknown> = { ...(feature.properties ?? {}) };
    delete properties.clampAnchor;
    delete properties.clampOffset;
    const geometry = feature.geometry;
    if (!properties.labelSide && !properties.landmarkSide && geometry.type === "Point") {
      const point = map.project(geometry.coordinates as [number, number]);
      // City labels run 10-12px, wrap at 7em, and sit 0.6em off the marker.
      const size = 11;
      const half = Math.min(7 * size, String(properties.name ?? "").length * size * 0.62) / 2 + size * 1.6;
      // The phone view keeps floating controls over the map (back, info, credits),
      // so the usable box is inset from the canvas: a name that runs under them is
      // as lost as one that runs off the edge. A marker just outside the box pulls
      // its own text back in, so the name still shows next to where the site is.
      const clamp = (ems: number) => Math.min(9, Math.max(0.6, ems));
      let anchor: string | null = null;
      let offset: [number, number] | null = null;
      // A marker outside the canvas keeps no label at all: a name pinned to the
      // edge reads as if the site were there. It returns when panned into view.
      if (point.x < 0 || point.x > width || point.y < 0 || point.y > height) {
        properties.clampHidden = true;
        edges.push(`${properties.monumentId}:hidden`);
      } else if (point.x < INSET.left + half) {
        anchor = "left"; offset = [clamp((INSET.left + 4 - point.x) / size), 0];
      } else if (point.x > width - INSET.right - half) {
        anchor = "right"; offset = [-clamp((point.x - width + INSET.right + 4) / size), 0];
      } else if (point.y < INSET.top + 26) {
        anchor = "top"; offset = [0, clamp((INSET.top + 4 - point.y) / size)];
      } else if (point.y > height - INSET.bottom - 26) {
        anchor = "bottom"; offset = [0, -clamp((point.y - height + INSET.bottom + 4) / size)];
      }
      if (anchor && offset) {
        properties.clampAnchor = anchor;
        properties.clampOffset = offset;
        edges.push(`${properties.monumentId}:${anchor}:${offset[0]},${offset[1]}`);
      }
    }
    return { ...feature, properties };
  });
  const signature = `${Math.round(width)}x${Math.round(height)}|${edges.join(",")}`;
  const signatures = labelSignatures.get(map) ?? new globalThis.Map<string, string>();
  labelSignatures.set(map, signatures);
  if (signatures.get(name) === signature) return;
  signatures.set(name, signature);
  source.setData({ type: "FeatureCollection", features });
}

// Reuse the basemap's mapped modern water for every reconstruction. This is an
// illustration mask, not a claim about ancient shorelines or river courses.
export function visibleCityWaterMask(map: MapLibreMap) {
  const source = "openmaptiles";
  if (!map.getSource(source) || !map.isSourceLoaded(source)) return null;
  const water = [...map.querySourceFeatures(source, { sourceLayer: "water" }), ...historicWaterFeatures()];
  const waterways = map.querySourceFeatures(source, { sourceLayer: "waterway" })
    .filter(f => ["river", "stream", "canal"].includes(f.properties.class));
  return { buildings: cityWaterMask(water, waterways), lines: cityWaterLineMask(water, waterways),
    points: cityWaterPoints(water, waterways), crossings: cityWaterCrossings(water, waterways) };
}

/** Replace a city's street geometry, for the schematic grids that get cut at
 * the mapped modern shoreline. */
export function setCityStreets(map: MapLibreMap, name: string, streets: GeoJSON.FeatureCollection<GeoJSON.LineString>) {
  const source = map.getSource(sceneId("city3d-streets", name)) as import("maplibre-gl").GeoJSONSource | undefined;
  source?.setData(streets);
}

/** An illustrative bridge wherever a drawn road crosses mapped water: a stone
 * deck on piers, the same masonry palette as the aqueduct arcades. No source
 * records a bridge at these points, so the data carries `illustrative: true` and
 * the city card says the same. */
export function setCityBridges(map: MapLibreMap, name: string, spans: GeoJSON.FeatureCollection<GeoJSON.LineString>) {
  const features: GeoJSON.Feature<GeoJSON.Polygon>[] = [];
  for (const span of spans.features) {
    const path = span.geometry.coordinates as [number, number][];
    if (path.length < 2) continue;
    const kx = 111320 * Math.cos((path[0][1] * Math.PI) / 180), ky = 110540;
    // One polygon for the whole crossing, not one per 14m piece: a piece-per-
    // feature deck leaves a hairline seam at every joint, and at phone scale
    // those seams turn the bridge into a row of loose blocks.
    const normals: [number, number][] = [];
    for (let i = 0; i < path.length; i++) {
      const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)];
      const dx = (b[0] - a[0]) * kx, dy = (b[1] - a[1]) * ky;
      const len = Math.hypot(dx, dy) || 1;
      normals.push([-dy / len, dx / len]);
    }
    const at = (i: number, across: number): [number, number] =>
      [path[i][0] + (normals[i][0] * across) / kx, path[i][1] + (normals[i][1] * across) / ky];
    const ribbon = (from: number, to: number): [number, number][] => {
      const left = path.map((_, i) => at(i, from));
      const right = path.map((_, i) => at(i, to)).reverse();
      return [...left, ...right, left[0]];
    };
    const props = { illustrative: true, bridge: true };
    // The deck, a little wider than the road it carries.
    features.push({ type: "Feature", geometry: { type: "Polygon", coordinates: [ribbon(-4.6, 4.6)] },
      properties: { ...props, base: 4.2, height: 3.2 } });
    // A parapet along each edge, not a slab across the top.
    for (const side of [-1, 1]) {
      const a = side * 4.6, b = side * 5.4;
      features.push({ type: "Feature", geometry: { type: "Polygon", coordinates: [ribbon(Math.min(a, b), Math.max(a, b))] },
        properties: { ...props, base: 7.4, height: 1.6 } });
    }
    // A pier roughly every 9m, running down below the water: close enough that the
    // spans read as arches rather than as a row of separate blocks at phone scale.
    for (let i = 1; i < path.length; i++) {
      const [ax, ay] = path[i - 1], [bx, by] = path[i];
      const dx = (bx - ax) * kx, dy = (by - ay) * ky;
      const length = Math.hypot(dx, dy);
      if (!length) continue;
      const ux = dx / length, uy = dy / length, nx = -uy, ny = ux;
      const steps = Math.max(1, Math.round(length / 9));
      for (let s = 0; s < steps; s++) {
        const t = (s + 0.5) / steps;
        const lon = ax + (bx - ax) * t, lat = ay + (by - ay) * t;
        const P = (u: number, v: number): [number, number] =>
          [lon + (u * ux + v * nx) / kx, lat + (u * uy + v * ny) / ky];
        const half = 3.8, along = 1.4;
        features.push({ type: "Feature",
          geometry: { type: "Polygon", coordinates: [[P(-along, -half), P(along, -half), P(along, half), P(-along, half), P(-along, -half)]] },
          properties: { ...props, base: -9, height: 13.2 } });
      }
    }
  }
  const data = { type: "FeatureCollection", features } as GeoJSON.FeatureCollection;
  const sourceId = sceneId("city3d-bridges", name);
  const existing = map.getSource(sourceId) as import("maplibre-gl").GeoJSONSource | undefined;
  if (existing) { existing.setData(data); return; }
  map.addSource(sourceId, { type: "geojson", data });
  map.addLayer({ id: sceneId("city3d-bridge", name), type: "fill-extrusion", source: sourceId,
    paint: { "fill-extrusion-color": "#ddcaa2", "fill-extrusion-height": ["get", "height"],
      "fill-extrusion-base": ["get", "base"], "fill-extrusion-opacity": 1 } });
}

/** Street planting keeps off mapped water: the scatter follows the street
 * lines, and a riverside street runs over the river. */
export function setCityTrees(map: MapLibreMap, name: string, trees: GeoJSON.FeatureCollection<GeoJSON.Point>) {
  const source = map.getSource(sceneId("city3d-trees", name)) as import("maplibre-gl").GeoJSONSource | undefined;
  source?.setData(trees);
}

export function setSimulatedBuildings(map: MapLibreMap, name: string, buildings: GeoJSON.FeatureCollection) {
  const source = map.getSource(sceneId("city3d-buildings", name)) as import("maplibre-gl").GeoJSONSource | undefined;
  source?.setData(buildings);
}

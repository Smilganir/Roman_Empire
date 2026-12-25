import type { FilterSpecification, Map as MapLibreMap } from "maplibre-gl";
import { asset } from "./constants";
import { buildIllustrativeBlocks } from "./cityBlocks";
import { cityWaterMask } from "./cityWater";
import { CITY_MONUMENTS, showMonumentAtYear } from "./cityMonuments";
import { monumentGeometry } from "./cityMassing";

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
  labels: GeoJSON.FeatureCollection;
  walls: GeoJSON.FeatureCollection;
  boundary: GeoJSON.FeatureCollection;
  hasLater: boolean;
  hasOsmBuildings: boolean;
}

export interface CityIndexEntry {
  file: string;
  kind: "landmarks" | "generic";
  title: string;
}

let cityIndex: Promise<Record<string, CityIndexEntry>> | undefined;
const recentScenes = new Map<string, CityScene>();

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
  const res = await fetch(asset(`data/cities3d/${entry.file}`));
  if (!res.ok) throw new Error("City scene unavailable");
  const scene = await res.json() as CityScene;
  // A closed line in the source is a LineString in GeoJSON, not a LinearRing.
  for (const wall of scene.walls.features) {
    if ((wall.geometry.type as string) === "LinearRing") {
      const ring = wall.geometry as unknown as { coordinates: GeoJSON.Position[] };
      wall.geometry = { type: "LineString", coordinates: ring.coordinates };
    }
  }
  if (scene.kind === "generic") {
    scene.buildings = buildIllustrativeBlocks(scene);
    scene.note = "The modeled extent uses the dashboard's city area. A seeded street grid places about 500 illustrative blocks per km² before shoreline clipping, with a minimum target of 100 and a cap of 2,000. These are not excavated footprints or a historical building count.";
  }
  if (CITY_MONUMENTS[name]) addTimelineData(scene);
  recentScenes.set(name, scene);
  if (recentScenes.size > 16) recentScenes.delete(recentScenes.keys().next().value!);
  return scene;
}

const monumentColors = { landmark: "#dcad83", open: "#c8a47c", mapped: "#cfb394", blockLow: "#b49577", blockHigh: "#a47c5d" };

function addTimelineData(scene: CityScene) {
  const entries = CITY_MONUMENTS[scene.name];
  const byName = new Map(entries.flatMap(entry => (entry.names ?? []).map(name => [name, entry] as const)));
  const annotate = (feature: GeoJSON.Feature): GeoJSON.Feature[] => {
    const entry = byName.get(feature.properties?.name);
    if (!entry) return []; // Undated landmarks are not added as if present in every era.
    return [{ ...feature, properties: { ...feature.properties, name: entry.title, monumentId: entry.id, from: entry.from, later: false } }];
  };
  scene.landmarks.features = scene.landmarks.features.flatMap(annotate);
  scene.labels.features = scene.labels.features.flatMap(annotate);
  // Exclude anonymous context blocks at the footprint of an authored landmark or new mass.
  // A future monument should not already appear as an extra building in its own footprint.
  const newBounds: number[][] = [];
  const boxes = (geometry: GeoJSON.Geometry) => {
    let w = Infinity, e = -Infinity, s = Infinity, n = -Infinity;
    const visit = (positions: unknown) => {
      if (!Array.isArray(positions)) return;
      if (typeof positions[0] === "number" && typeof positions[1] === "number") {
        w = Math.min(w, positions[0]); e = Math.max(e, positions[0]);
        s = Math.min(s, positions[1]); n = Math.max(n, positions[1]);
      } else positions.forEach(visit);
    };
    if ("coordinates" in geometry) visit(geometry.coordinates);
    return [w,s,e,n];
  };
  const skip = new Map<string, number[]>();
  for (const feature of scene.landmarks.features) {
    const id = feature.properties?.monumentId;
    if (!id) continue;
    const next = boxes(feature.geometry), previous = skip.get(id);
    if (!previous) skip.set(id, next);
    else skip.set(id, [Math.min(previous[0],next[0]), Math.min(previous[1],next[1]), Math.max(previous[2],next[2]), Math.max(previous[3],next[3])]);
  }
  newBounds.push(...skip.values());
  for (const entry of entries) {
    if (!entry.mass) continue;
    const features = monumentGeometry({ ...entry, mass: entry.mass });
    const [x,y] = entry.mass.center;
    const span = Math.max(...entry.mass.span) / 2;
    const rx = span/(111320*Math.cos(y*Math.PI/180)), ry = span/110540;
    newBounds.push([x-rx,y-ry,x+rx,y+ry]);
    scene.landmarks.features.push(...features);
    scene.labels.features.push({type:"Feature", geometry:{type:"Point",coordinates:[x,y]}, properties:{name:entry.title,monumentId:entry.id,from:entry.from,h:entry.mass.height,later:false}});
  }
  const outsideMonuments = (feature: GeoJSON.Feature) => {
    const [w,s,e,n] = boxes(feature.geometry);
    return !newBounds.some(([x0,y0,x1,y1]) => e>x0 && w<x1 && n>y0 && s<y1);
  };
  scene.buildings.features = scene.buildings.features.filter(outsideMonuments);
  scene.osmBuildings.features = scene.osmBuildings.features.filter(outsideMonuments);
}

function filtersForYear(name: string, year: number) {
  const entries = CITY_MONUMENTS[name];
  if (!entries) return null;
  const active = entries.filter(entry => showMonumentAtYear(name, entry.from, year)).map(entry => entry.id);
  const allowed: FilterSpecification = ["in", ["get", "monumentId"], ["literal", active]];
  return {
    landmarks: ["all", ["==", ["get", "kind"], "landmark"], allowed] as FilterSpecification,
    open: ["all", ["in", ["get", "kind"], ["literal", ["open", "arena"]]], allowed] as FilterSpecification,
    labels: allowed,
    activeKey: active.join("|"),
  };
}

const chronologicalFilterVersions = new WeakMap<MapLibreMap, Map<string, string>>();
export function setMonumentYear(map: MapLibreMap, name: string, year: number) {
  const filters = filtersForYear(name, year);
  if (!filters) return;
  let versions = chronologicalFilterVersions.get(map);
  if (!versions) chronologicalFilterVersions.set(map, versions = new Map());
  const alive = showMonumentAtYear(name, -Infinity, year);
  const version = `${alive}:${filters.activeKey}`;
  if (versions.get(name) === version) return;
  versions.set(name, version);
  for (const [layer, filter] of Object.entries({
    "city3d-open": filters.open, "city3d-landmarks": filters.landmarks,
    "city3d-labels": filters.labels, "city3d-landmark-points": filters.labels,
  })) if (map.getLayer(sceneId(layer, name))) map.setFilter(sceneId(layer, name), filter);
  for (const layer of ["city3d-boundary", "city3d-simulated", "city3d-osm-buildings", "city3d-walls"]) {
    const id = sceneId(layer, name);
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", alive ? "visible" : "none");
  }
}

// Use a few readable anchors at city scale. Near the Forum, reveal the
// complexes before labels for individual buildings; never force overlaps.
const ROME_OVERVIEW_LABELS = new Set([
  "Colosseum", "Pantheon", "Circus Maximus", "Theatre of Marcellus",
  "Trajan's Forum", "Mausoleum of Augustus",
  "Hadrian's Mausoleum (Castel Sant'Angelo)",
]);
const ROME_DISTRICT_LABELS = new Set([
  "Forum of Augustus", "Forum of Caesar", "Forum of Nerva", "Temple of Peace",
  "Temple of Saturn", "Curia Julia (Senate House)", "Trajan's Markets",
  "Domus Flavia", "Baths of Trajan", "Ara Pacis",
]);

function romeDisplayData(collection: GeoJSON.FeatureCollection): GeoJSON.FeatureCollection {
  return {
    ...collection,
    features: collection.features.map((feature) => {
      const name: string = feature.properties?.name ?? "";
      return {
        ...feature,
        properties: {
          ...feature.properties,
          // The outline used here is the standing Hadrianic rebuild, not Agrippa's temple.
          later: name === "Pantheon" || Boolean(feature.properties?.later),
          labelPriority: ROME_OVERVIEW_LABELS.has(name) ? 0 : ROME_DISTRICT_LABELS.has(name) ? 1 : 2,
        },
      };
    }),
  };
}

const sceneLayerIds = [
  "city3d-boundary", "city3d-simulated", "city3d-osm-buildings", "city3d-open",
  "city3d-landmarks", "city3d-walls", "city3d-landmark-points", "city3d-labels",
];
const sceneSourceIds = [
  "city3d-boundary", "city3d-walls", "city3d-buildings", "city3d-osm",
  "city3d-landmarks", "city3d-labels",
];

function sceneId(base: string, name: string) {
  return `${base}:${name}`;
}

export function removeSceneLayers(map: MapLibreMap, name: string) {
  chronologicalFilterVersions.get(map)?.delete(name);
  for (const base of sceneLayerIds) {
    const id = sceneId(base, name);
    if (map.getLayer(id)) map.removeLayer(id);
  }
  for (const base of sceneSourceIds) {
    const id = sceneId(base, name);
    if (map.getSource(id)) map.removeSource(id);
  }
}

export function addSceneLayers(map: MapLibreMap, scene: CityScene, year: number) {
  const id = (base: string) => sceneId(base, scene.name);
  const add = (base: string, data: GeoJSON.FeatureCollection) => {
    map.addSource(id(base), { type: "geojson", data });
  };
  // Keep every city marker above the buildings so it remains visible and clickable.
  const addLayer = (layer: Parameters<MapLibreMap["addLayer"]>[0]) => map.addLayer(layer, "cities");
  add("city3d-boundary", scene.boundary);
  add("city3d-buildings", scene.buildings);
  const isRome = scene.name === "Roma";
  const byYear = filtersForYear(scene.name, year);

  addLayer({
    id: id("city3d-boundary"),
    type: "line",
    source: id("city3d-boundary"),
    paint: { "line-color": "#8c3b2e", "line-width": 1.2, "line-dasharray": [3, 2], "line-opacity": 0.75 },
  });
  addLayer({
    id: id("city3d-simulated"),
    type: "fill-extrusion",
    source: id("city3d-buildings"),
    paint: {
      "fill-extrusion-color": ["interpolate", ["linear"], ["get", "height"], 6, monumentColors.blockLow, 16, monumentColors.blockHigh],
      "fill-extrusion-height": ["get", "height"],
      "fill-extrusion-opacity": 0.94,
    },
  });
  if (scene.kind === "generic" && !byYear) return;
  if (scene.osmBuildings.features.length) {
    add("city3d-osm", scene.osmBuildings);
    addLayer({
      id: id("city3d-osm-buildings"),
      type: "fill-extrusion",
      source: id("city3d-osm"),
      paint: {
        "fill-extrusion-color": monumentColors.mapped,
        "fill-extrusion-height": ["get", "height"],
        "fill-extrusion-opacity": 0.97,
      },
    });
  }
  add("city3d-landmarks", isRome ? romeDisplayData(scene.landmarks) : scene.landmarks);
  addLayer({
    id: id("city3d-open"),
    type: "fill-extrusion",
    source: id("city3d-landmarks"),
    filter: byYear?.open ?? ["in", ["get", "kind"], ["literal", ["open", "arena"]]],
    paint: { "fill-extrusion-color": monumentColors.open, "fill-extrusion-height": ["get", "height"] },
  });
  addLayer({
    id: id("city3d-landmarks"),
    type: "fill-extrusion",
    source: id("city3d-landmarks"),
    filter: byYear?.landmarks ?? ["==", ["get", "kind"], "landmark"],
    paint: {
      "fill-extrusion-color": ["case", ["boolean", ["get", "later"], false], "#aeadac", monumentColors.landmark],
      "fill-extrusion-base": ["coalesce", ["get", "base"], 0],
      "fill-extrusion-height": ["+", ["coalesce", ["get", "base"], 0], ["get", "height"]],
      "fill-extrusion-opacity": 1,
    },
  });
  if (scene.walls.features.length) {
    add("city3d-walls", scene.walls);
    addLayer({
    id: id("city3d-walls"),
    type: "line",
    source: id("city3d-walls"),
    paint: {
      "line-color": "#8c3b2e",
      "line-width": ["interpolate", ["linear"], ["zoom"], 12, 1.5, 16, 4],
    },
    });
  }
  add("city3d-labels", isRome && !byYear ? romeDisplayData(scene.labels) : {
    ...scene.labels,
    // The first named landmarks in the authored scene are its orientation anchors.
    features: scene.labels.features.map((feature, index) => ({
      ...feature, properties: { ...feature.properties, labelPriority: byYear || index < 3 ? 0 : 1 },
    })),
  });
  addLayer({
    id: id("city3d-landmark-points"), type: "circle", source: id("city3d-labels"), minzoom: 12.2,
    filter: byYear?.labels ?? ["==", ["get", "labelPriority"], 0],
    paint: {
      "circle-radius": ["interpolate", ["linear"], ["zoom"], 12.2, 2.1, 16, 2.8],
      "circle-color": ["case", ["boolean", ["get", "later"], false], "#5e5a52", "#773f27"],
      "circle-stroke-color": "#fff7e6", "circle-stroke-width": 1,
    },
  });
  addLayer({
    id: id("city3d-labels"),
    type: "symbol",
    source: id("city3d-labels"),
    filter: byYear?.labels,
    layout: {
      "text-field": byYear ? ["get", "name"] : isRome ? [
        "step", ["zoom"],
        ["case", ["==", ["get", "labelPriority"], 0], ["get", "name"], ""],
        15.1, ["case", ["<=", ["get", "labelPriority"], 1], ["get", "name"], ""],
        16.1, ["get", "name"],
      ] : [
        "step", ["zoom"],
        ["case", ["==", ["get", "labelPriority"], 0], ["get", "name"], ""],
        14.6, ["get", "name"],
      ],
      "text-font": ["Noto Sans Bold"],
      "text-size": ["interpolate", ["linear"], ["zoom"], 12.2, 10, 16, 12],
      "text-variable-anchor": ["top", "bottom", "left", "right"],
      "text-radial-offset": 0.6,
      "text-max-width": 7,
      "text-padding": isRome ? 8 : 14,
      "text-allow-overlap": false,
      "text-ignore-placement": false,
      "text-optional": true,
      "symbol-sort-key": ["-", ["*", ["get", "labelPriority"], 1000], ["coalesce", ["get", "h"], 0]],
    },
    paint: {
      "text-color": ["case", ["boolean", ["get", "later"], false], "#5e5a52", "#3b2d1c"],
      "text-halo-color": "#fffaf0",
      "text-halo-width": 1.6,
    },
  });
  if (byYear) setMonumentYear(map, scene.name, year);
}

// Reuse the basemap's mapped modern water for every reconstruction. This is an
// illustration mask, not a claim about ancient shorelines or river courses.
export function visibleCityWaterMask(map: MapLibreMap) {
  const source = "openmaptiles";
  if (!map.getSource(source) || !map.isSourceLoaded(source)) return null;
  const water = map.querySourceFeatures(source, { sourceLayer: "water" });
  const waterways = map.querySourceFeatures(source, { sourceLayer: "waterway" })
    .filter(f => ["river", "stream", "canal"].includes(f.properties.class));
  return cityWaterMask(water, waterways);
}

export function setSimulatedBuildings(map: MapLibreMap, name: string, buildings: GeoJSON.FeatureCollection) {
  const source = map.getSource(sceneId("city3d-buildings", name)) as import("maplibre-gl").GeoJSONSource | undefined;
  source?.setData(buildings);
}

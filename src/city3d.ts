import type { Map as MapLibreMap } from "maplibre-gl";
import { asset } from "./constants";

export interface CityScene {
  name: string;
  title: string;
  kind: "landmarks" | "generic";
  center: [number, number];
  zoom: number;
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
  recentScenes.set(name, scene);
  if (recentScenes.size > 16) recentScenes.delete(recentScenes.keys().next().value!);
  return scene;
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
  "city3d-landmarks", "city3d-walls", "city3d-labels",
];
const sceneSourceIds = [
  "city3d-boundary", "city3d-walls", "city3d-buildings", "city3d-osm",
  "city3d-landmarks", "city3d-labels",
];

function sceneId(base: string, name: string) {
  return `${base}:${name}`;
}

export function removeSceneLayers(map: MapLibreMap, name: string) {
  for (const base of sceneLayerIds) {
    const id = sceneId(base, name);
    if (map.getLayer(id)) map.removeLayer(id);
  }
  for (const base of sceneSourceIds) {
    const id = sceneId(base, name);
    if (map.getSource(id)) map.removeSource(id);
  }
}

export function addSceneLayers(map: MapLibreMap, scene: CityScene) {
  const id = (base: string) => sceneId(base, scene.name);
  const add = (base: string, data: GeoJSON.FeatureCollection) => {
    map.addSource(id(base), { type: "geojson", data });
  };
  // Keep every city marker above the buildings so it remains visible and clickable.
  const addLayer = (layer: Parameters<MapLibreMap["addLayer"]>[0]) => map.addLayer(layer, "cities");
  add("city3d-boundary", scene.boundary);
  add("city3d-buildings", scene.buildings);
  const isRome = scene.name === "Roma";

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
      "fill-extrusion-color": ["interpolate", ["linear"], ["get", "height"], 6, "#d2b08a", 15, "#b98f66"],
      "fill-extrusion-height": ["get", "height"],
      "fill-extrusion-opacity": 0.94,
    },
  });
  if (scene.kind === "generic") return;
  if (scene.osmBuildings.features.length) {
    add("city3d-osm", scene.osmBuildings);
    addLayer({
      id: id("city3d-osm-buildings"),
      type: "fill-extrusion",
      source: id("city3d-osm"),
      paint: {
        "fill-extrusion-color": "#dcc9a3",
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
    filter: ["in", ["get", "kind"], ["literal", ["open", "arena"]]],
    paint: { "fill-extrusion-color": "#e6dcc4", "fill-extrusion-height": ["get", "height"] },
  });
  addLayer({
    id: id("city3d-landmarks"),
    type: "fill-extrusion",
    source: id("city3d-landmarks"),
    filter: ["==", ["get", "kind"], "landmark"],
    paint: {
      "fill-extrusion-color": ["case", ["get", "later"], "#cfcbc3", "#f1ebdd"],
      "fill-extrusion-base": ["coalesce", ["get", "base"], 0],
      "fill-extrusion-height": ["+", ["coalesce", ["get", "base"], 0], ["get", "height"]],
      "fill-extrusion-opacity": 1,
    },
  });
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
  add("city3d-labels", isRome ? romeDisplayData(scene.labels) : scene.labels);
  addLayer({
    id: id("city3d-labels"),
    type: "symbol",
    source: id("city3d-labels"),
    layout: {
      "text-field": isRome ? [
        "step", ["zoom"],
        ["case", ["==", ["get", "labelPriority"], 0], ["get", "name"], ""],
        15.1, ["case", ["<=", ["get", "labelPriority"], 1], ["get", "name"], ""],
        16.1, ["get", "name"],
      ] : ["get", "name"],
      "text-font": ["Noto Sans Regular"],
      "text-size": ["interpolate", ["linear"], ["zoom"], 13, 10, 16, 12],
      "text-variable-anchor": ["top", "bottom", "left", "right"],
      "text-radial-offset": 0.6,
      "text-max-width": 7,
      "text-padding": isRome ? 8 : 14,
      "text-allow-overlap": false,
      "text-ignore-placement": false,
      "text-optional": true,
      "symbol-sort-key": isRome
        ? ["-", ["*", ["get", "labelPriority"], 1000], ["coalesce", ["get", "h"], 0]]
        : ["-", 0, ["coalesce", ["get", "h"], 0]],
    },
    paint: {
      "text-color": ["case", ["get", "later"], "#5e5a52", "#3b2d1c"],
      "text-halo-color": "#fffaf0",
      "text-halo-width": 1.6,
    },
  });
}

function pointInRing(lon: number, lat: number, ring: number[][]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function nearRing(lon: number, lat: number, ring: number[][], tol: number) {
  for (let i = 1; i < ring.length; i++) {
    const ax = ring[i - 1][0], ay = ring[i - 1][1];
    const bx = ring[i][0], by = ring[i][1];
    const dx = bx - ax, dy = by - ay;
    const len = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((lon - ax) * dx + (lat - ay) * dy) / len));
    const px = ax + t * dx, py = ay + t * dy;
    if (Math.hypot(lon - px, lat - py) < tol) return true;
  }
  return false;
}

export function hideSimulatedBuildingsInWater(map: MapLibreMap, scene: CityScene): boolean {
  const style = map.getStyle();
  const sourceId = style.sources?.openmaptiles ? "openmaptiles" : Object.keys(style.sources ?? {})[0];
  if (!sourceId) return false;
  let water: GeoJSON.Feature[] = [];
  try {
    water = map.querySourceFeatures(sourceId, { sourceLayer: "water" }) as GeoJSON.Feature[];
  } catch {
    return false;
  }
  if (!water.length) return false;
  const rings: number[][][] = [];
  for (const feat of water) {
    const geom = feat.geometry;
    if (!geom) continue;
    if (geom.type === "Polygon") rings.push(geom.coordinates[0] as number[][]);
    if (geom.type === "MultiPolygon") {
      for (const poly of geom.coordinates) rings.push(poly[0] as number[][]);
    }
  }
  if (!rings.length) return false;
  const kept = scene.buildings.features.filter((feat) => {
    if (feat.geometry.type !== "Polygon") return true;
    const ring = feat.geometry.coordinates[0];
    return !ring.some((pt) => rings.some((waterRing) => pointInRing(pt[0], pt[1], waterRing) || nearRing(pt[0], pt[1], waterRing, 0.0012)));
  });
  const source = map.getSource(sceneId("city3d-buildings", scene.name)) as import("maplibre-gl").GeoJSONSource | undefined;
  source?.setData({ type: "FeatureCollection", features: kept });
  return true;
}

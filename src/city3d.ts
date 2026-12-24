import type { Map as MapLibreMap, StyleSpecification } from "maplibre-gl";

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

const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

export async function loadBasemap(): Promise<StyleSpecification> {
  try {
    const res = await fetch(STYLE_URL);
    if (!res.ok) throw new Error(`style ${res.status}`);
    const style = (await res.json()) as StyleSpecification;
    const hide = /^(building|highway|road_|tunnel_|bridge_|railway|aeroway|boundary|label_|airport|highway-|place_)/;
    style.layers = (style.layers ?? []).filter((layer) => !hide.test(layer.id) && layer.type !== "symbol");
    for (const layer of style.layers) {
      if (layer.id === "background" && layer.type === "background") {
        layer.paint = { ...(layer.paint ?? {}), "background-color": "#ece4d2" };
      }
      if (layer.id === "water" && layer.type === "fill") {
        layer.paint = { ...(layer.paint ?? {}), "fill-color": "#a9c3d1" };
      }
      if (
        layer.id === "park" ||
        layer.id.startsWith("landcover") ||
        layer.id.startsWith("landuse")
      ) {
        layer.layout = { ...(layer.layout ?? {}), visibility: "none" };
      }
    }
    style.layers = style.layers.filter((layer) => layer.layout?.visibility !== "none");
    return style;
  } catch {
    return {
      version: 8,
      sources: {},
      layers: [{ id: "background", type: "background", paint: { "background-color": "#ece4d2" } }],
    };
  }
}

export function addSceneLayers(map: MapLibreMap, scene: CityScene) {
  const add = (id: string, data: GeoJSON.FeatureCollection) => {
    if (!map.getSource(id)) map.addSource(id, { type: "geojson", data });
  };
  add("city-boundary", scene.boundary);
  add("city-walls", scene.walls);
  add("city-buildings", scene.buildings);
  add("city-osm", scene.osmBuildings);
  add("city-landmarks", scene.landmarks);
  add("city-labels", scene.labels);

  map.addLayer({
    id: "city-boundary",
    type: "line",
    source: "city-boundary",
    paint: { "line-color": "#8c3b2e", "line-width": 1.2, "line-dasharray": [3, 2], "line-opacity": 0.75 },
  });
  map.addLayer({
    id: "city-simulated",
    type: "fill-extrusion",
    source: "city-buildings",
    paint: {
      "fill-extrusion-color": ["interpolate", ["linear"], ["get", "height"], 6, "#d2b08a", 15, "#b98f66"],
      "fill-extrusion-height": ["get", "height"],
      "fill-extrusion-opacity": 0.94,
    },
  });
  if (scene.osmBuildings.features.length) {
    map.addLayer({
      id: "city-osm-buildings",
      type: "fill-extrusion",
      source: "city-osm",
      paint: {
        "fill-extrusion-color": "#dcc9a3",
        "fill-extrusion-height": ["get", "height"],
        "fill-extrusion-opacity": 0.97,
      },
    });
  }
  map.addLayer({
    id: "city-open",
    type: "fill-extrusion",
    source: "city-landmarks",
    filter: ["in", ["get", "kind"], ["literal", ["open", "arena"]]],
    paint: { "fill-extrusion-color": "#e6dcc4", "fill-extrusion-height": ["get", "height"] },
  });
  map.addLayer({
    id: "city-landmarks",
    type: "fill-extrusion",
    source: "city-landmarks",
    filter: ["==", ["get", "kind"], "landmark"],
    paint: {
      "fill-extrusion-color": ["case", ["get", "later"], "#cfcbc3", "#f1ebdd"],
      "fill-extrusion-base": ["coalesce", ["get", "base"], 0],
      "fill-extrusion-height": ["+", ["coalesce", ["get", "base"], 0], ["get", "height"]],
      "fill-extrusion-opacity": 1,
    },
  });
  map.addLayer({
    id: "city-walls",
    type: "line",
    source: "city-walls",
    paint: {
      "line-color": "#8c3b2e",
      "line-width": ["interpolate", ["linear"], ["zoom"], 12, 1.5, 16, 4],
    },
  });
  map.addLayer({
    id: "city-labels",
    type: "symbol",
    source: "city-labels",
    layout: {
      "text-field": ["get", "name"],
      "text-font": ["Noto Sans Regular"],
      "text-size": ["interpolate", ["linear"], ["zoom"], 13, 10, 16, 12],
      "text-variable-anchor": ["top", "bottom", "left", "right"],
      "text-radial-offset": 0.6,
      "text-max-width": 7,
      "text-padding": 14,
      "text-allow-overlap": false,
      "text-ignore-placement": false,
      "text-optional": true,
      "symbol-sort-key": ["-", 0, ["coalesce", ["get", "h"], 0]],
    },
    paint: {
      "text-color": ["case", ["get", "later"], "#5e5a52", "#3b2d1c"],
      "text-halo-color": "#fffaf0",
      "text-halo-width": 1.6,
    },
  });
}

import "./globeShadow.css";
import type { FilterSpecification, Map } from "maplibre-gl";
import { ROAD_BASE_OPACITY, ROAD_FLAT_WIDTH } from "./constants";

const ELEVATION = "oblique-elevation";
const RELIEF = "oblique-relief";
// The outer corners of the story extent, including northern Britain, the
// western coast, the temporary eastern extent and the southern Nile frontier.
const FOOTPRINT: [number, number][] = [
  [-6.881, 34.001], [-8.988, 37.017], [-9.414, 38.704], [-9.253, 43.06],
  [-4.61, 53.319], [-3.491, 54.72], [-1.574, 55.168], [24.468, 47.714],
  [43.109, 39.695], [43.752, 38.948], [42.89, 36.997], [33.266, 22.959],
];

/** Choose a camera, not new borders. All the existing story layers are reused. */
export function frameObliqueEmpire(map: Map) {
  const canvas = map.getCanvas();
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const narrow = w < 550;
  const pitch = narrow ? 43 : 46;
  const bearing = narrow ? 3 : -5;
  const center: [number, number] = [18, narrow ? 35.5 : 36.5];
  const padding = { top: 0, bottom: h * (narrow ? 0.18 : 0.16), left: 0, right: 0 };
  let lo = 0.75, hi = 5;
  for (let i = 0; i < 10; i++) {
    const zoom = (lo + hi) / 2;
    map.jumpTo({ center, zoom, pitch, bearing, padding });
    const fits = FOOTPRINT.every((point) => {
      const { x, y } = map.project(point);
      return x >= w * 0.025 && x <= w * 0.975 && y >= h * 0.12 && y <= h * 0.94;
    });
    if (fits) lo = zoom; else hi = zoom;
  }
  map.jumpTo({ center, zoom: lo, pitch, bearing, padding });
}

export function showObliqueRelief(map: Map, show: boolean) {
  if (!show) {
    if (map.getLayer(RELIEF)) map.removeLayer(RELIEF);
    if (map.getSource(ELEVATION)) map.removeSource(ELEVATION);
    return;
  }
  if (map.getLayer(RELIEF)) return;
  map.addSource(ELEVATION, {
    type: "raster-dem", encoding: "terrarium", tileSize: 256, maxzoom: 12,
    tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
    attribution: "Mapzen Terrain Tiles",
  });
  const below = map.getLayer("water") ? "water" : "province-fill";
  map.addLayer({
    id: RELIEF, type: "hillshade", source: ELEVATION,
    paint: {
      "hillshade-illumination-anchor": "map",
      "hillshade-illumination-direction": 315,
      "hillshade-exaggeration": 0.53,
      "hillshade-shadow-color": "rgba(79,74,63,0.66)",
      "hillshade-highlight-color": "rgba(255,249,230,0.58)",
      "hillshade-accent-color": "rgba(100,91,70,0.18)",
    },
  }, below);
}

// Reference-scale landmarks; their coordinates and display dates come from the same city data.
const MAJOR_CITIES = ["London", "Tunis", "Milan", "Rome", "Istanbul", "Alexandria", "Antakya", "Córdoba"];
const EXTRA_CITIES = ["Athens", "Tarragona", "Lyon", "Thessaloniki", "Lebda"];
const DETAIL_LAYERS = ["cities", "city-labels", "province-label", "legion-label"];
export function styleObliqueMapDetails(map: Map, show: boolean) {
  for (const id of DETAIL_LAYERS) {
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", show ? "none" : "visible");
  }
  if (!show) {
    for (const id of ["oblique-city-labels", "oblique-city-points"]) if (map.getLayer(id)) map.removeLayer(id);
    return;
  }
  if (!map.getSource("cities")) return;
  const modernNames = map.getCanvas().clientWidth < 550 ? MAJOR_CITIES : [...MAJOR_CITIES, ...EXTRA_CITIES];
  const filter = ["in", ["get", "modern"], ["literal", modernNames]] as const;
  const narrow = map.getCanvas().clientWidth < 550;
  if (!map.getLayer("oblique-city-points")) {
    map.addLayer({ id: "oblique-city-points", source: "cities", type: "circle",
      paint: {
        "circle-color": ["case", ["get", "obliqueLandmark"], "#244c58", "#323a48"],
        "circle-radius": ["case", ["get", "obliqueLandmark"], 5.6, narrow ? 1.6 : 2.25],
        "circle-opacity": ["case", ["get", "obliqueLandmark"], 1, 0.84],
        "circle-stroke-color": ["case", ["get", "central"], "#efbf61", "#fffdf8"],
        "circle-stroke-width": ["case", ["get", "central"], 2.2, ["get", "obliqueLandmark"], 1.8, 0.7],
      },
      layout: { "circle-sort-key": ["case", ["get", "central"], 2, ["get", "obliqueLandmark"], 1, 0] },
    });
    map.addLayer({ id: "oblique-city-labels", source: "cities", type: "symbol",
      layout: {
        "text-field": ["format", ["get", "obliqueName"], {}, "\n", {}, ["get", "modern"], { "font-scale": 0.83 }],
        "text-font": ["Noto Sans Bold"], "text-size": narrow ? 13 : 14,
        "text-variable-anchor": ["bottom", "top", "right", "left"], "text-radial-offset": 0.62,
        "text-allow-overlap": false, "text-padding": 2, "text-max-width": 8,
        "symbol-sort-key": ["match", ["get", "obliqueName"], "Roma", 0, ["Londinium", "Carthago", "Alexandria", "Byzantium"], 1, 2],
      },
      paint: { "text-color": "#17333d", "text-halo-color": "#fffdf8", "text-halo-width": 2 },
    });
  }
  // Exclude modern names that coincide with other ancient sites in the dataset.
  const keep = ["all", filter, ["get", "obliqueLandmark"], ["!=", ["get", "ancient"], "Roma"]] as unknown as FilterSpecification;
  // Keep all date-eligible city points; select labels separately to avoid clutter.
  map.setFilter("oblique-city-labels", keep);
  map.setFilter("oblique-city-points", ["!=", ["get", "ancient"], "Roma"]);
}

export function styleOverviewRoads(map: Map, show: boolean, selected?: string | null) {
  for (const [kind, id, globeWidth, dim] of [
    ["Major Road", "major-roads", 1.95, 0.08],
    ["Minor Road", "minor-roads", 0.85, 0.06],
  ] as const) {
    if (!map.getLayer(id)) continue;
    // Keep the same ink, classification, endpoints and slice selection in both views.
    map.setPaintProperty(id, "line-width", show ? globeWidth : ROAD_FLAT_WIDTH[kind]);
    map.setPaintProperty(id, "line-opacity", selected === "all" ? (kind === "Major Road" ? 0.94 : 0.79)
      : selected && selected !== kind ? dim : ROAD_BASE_OPACITY[kind]);
  }
}

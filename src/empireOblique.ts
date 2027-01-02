import "./globeShadow.css";
import { LngLat, type FilterSpecification, type Map } from "maplibre-gl";
import { MODERN_COVER } from "./cityMapStyle";
import { ROAD_BASE_OPACITY, ROAD_FLAT_WIDTH } from "./constants";

const ELEVATION = "oblique-elevation";
const RELIEF = "oblique-relief";
const TINT = "overview-elevation-tone";
const TERRITORY_RELIEF = "overview-relief-on-territory";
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
  // Compute the overview from the map pane, with no dependence on the prior
  // viewport's minimum. Reuse that same zoom as the gesture floor.
  const view = map.transform.clone();
  view.setMinZoom(0);
  view.setPadding(padding);
  view.setPitch(pitch);
  view.setBearing(bearing);
  view.setCenter(new LngLat(...center));
  let lo = 0.75, hi = 5;
  for (let i = 0; i < 10; i++) {
    const zoom = (lo + hi) / 2;
    view.setZoom(zoom);
    const fits = FOOTPRINT.every((point) => {
      const { x, y } = view.locationToScreenPoint(new LngLat(...point));
      return x >= w * 0.025 && x <= w * 0.975 && y >= h * 0.12 && y <= h * 0.94;
    });
    if (fits) lo = zoom; else hi = zoom;
  }
  // MapLibre's globe minimum is expressed at the equator; a centered camera
  // uses the latitude-adjusted zoom. Normalize the fitted reference so a
  // pinch cannot back out to a smaller globe as the center shifts north/south.
  map.setMinZoom(lo - Math.log2(Math.cos(center[1] * Math.PI / 180)));
  map.jumpTo({ center, zoom: lo, pitch, bearing, padding });
}

export function showObliqueRelief(map: Map, show: boolean, globe = false) {
  if (!show) {
    if (map.getLayer(RELIEF)) map.removeLayer(RELIEF);
    if (map.getLayer(TINT)) map.removeLayer(TINT);
    if (map.getLayer(TERRITORY_RELIEF)) map.removeLayer(TERRITORY_RELIEF);
    if (map.getSource(ELEVATION)) map.removeSource(ELEVATION);
    return;
  }
  if (!map.getSource(ELEVATION)) map.addSource(ELEVATION, {
    type: "raster-dem", encoding: "terrarium", tileSize: 256, maxzoom: 12,
    tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
    attribution: "Mapzen Terrain Tiles",
  });
  const below = map.getLayer("water") ? "water" : "province-fill";
  if (globe && map.getLayer(TINT)) map.removeLayer(TINT);
  if (!globe && !map.getLayer(TINT)) map.addLayer({
    id: TINT, type: "color-relief", source: ELEVATION,
    paint: {
      "color-relief-opacity": .46,
      "color-relief-color": ["interpolate", ["linear"], ["elevation"],
        -420, "#ece9e0", 0, "#eeeee8", 180, "#e7e9df", 550, "#d8dcd2",
        1000, "#c7cbc1", 1900, "#b0b6b3", 3000, "#bcc4c8", 4700, "#e4e9e9"],
    },
  }, map.getLayer(MODERN_COVER) ? MODERN_COVER : below);
  if (!map.getLayer(RELIEF)) map.addLayer({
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
  styleReliefAcrossTerritory(map);
  repaintSeaAboveRelief(map);
}

export function styleReliefAcrossTerritory(map: Map) {
  if (!map.getSource(ELEVATION) || !map.getLayer("minor-roads") || map.getLayer(TERRITORY_RELIEF)) return;
  // Keep ridges visible inside political fills, below roads and labels.
  map.addLayer({
    id: TERRITORY_RELIEF, type: "hillshade", source: ELEVATION, maxzoom: 10,
    paint: {
      "hillshade-illumination-anchor": "map", "hillshade-illumination-direction": 315,
      "hillshade-exaggeration": .31, "hillshade-shadow-color": "rgba(62,63,59,.46)",
      "hillshade-highlight-color": "rgba(255,255,249,.19)", "hillshade-accent-color": "rgba(80,80,78,.08)",
    },
  }, "minor-roads");
}

// Reference-scale landmarks; their coordinates and display dates come from the same city data.
const MAJOR_CITIES = ["London", "Tunis", "Milan", "Rome", "Istanbul", "Alexandria", "Antakya", "Córdoba"];
const EXTRA_CITIES = ["Athens", "Tarragona", "Lyon", "Thessaloniki", "Lebda"];
const DETAIL_LAYERS = ["cities", "city-labels", "province-label", "legion-label"];
// The settlements / major-cities split applies to the globe view too. The
// flags live here so a style pass can pick them up without threading props
// through every call site.
let cityGroups = { settlements: true, major: true };
export function setObliqueCityGroups(settlements: boolean, major: boolean) {
  cityGroups = { settlements, major };
}
function cityGroupFilter() {
  return ["any",
    ["all", ["!", ["get", "central"]], cityGroups.settlements],
    ["all", ["get", "central"], cityGroups.major]] as unknown as FilterSpecification;
}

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
  const keep = ["all", filter, ["get", "obliqueLandmark"], ["!=", ["get", "ancient"], "Roma"], cityGroupFilter()] as unknown as FilterSpecification;
  // Keep all date-eligible city points; select labels separately to avoid clutter.
  map.setFilter("oblique-city-labels", keep);
  map.setFilter("oblique-city-points", ["all", ["!=", ["get", "ancient"], "Roma"], cityGroupFilter()] as unknown as FilterSpecification);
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

// The territory hillshade sits above the water layer, so the elevation tiles' sea-floor
// depth is shaded as if it were land and the open sea carries pale diagonal bands.
// Repaint the sea flat over that hillshade, keeping the wave tile above the repaint so
// close city views still show waves.
function repaintSeaAboveRelief(map: Map) {
  if (map.getLayer("water-flat")) return;
  const water = map.getStyle().layers.find(layer => layer.id === "water");
  if (!water || water.type !== "fill") return;
  const before = map.getLayer("minor-roads") ? "minor-roads" : undefined;
  map.addLayer({
    id: "water-flat", type: "fill", source: water.source,
    "source-layer": water["source-layer"], filter: water.filter,
    paint: { "fill-color": "#dce5e4" },
  }, before);
  if (map.getLayer("water-waves")) map.moveLayer("water-waves", before);
}

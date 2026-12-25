import type { FilterSpecification, Map } from "maplibre-gl";

const ELEVATION = "oblique-elevation";
const RELIEF = "oblique-relief";
const FOOTPRINT: [number, number][] = [
  [-10, 37], [-9, 43], [-4, 55], [10, 51], [27, 49],
  [44, 41], [50, 32], [35, 26], [31, 23.5], [14.5, 28], [-8, 33],
];

/** Choose a camera, not new borders. All the existing story layers are reused. */
export function frameObliqueEmpire(map: Map) {
  const canvas = map.getCanvas();
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const pitch = w < 550 ? 44 : 53;
  const bearing = 13;
  const center: [number, number] = [18.5, 37.4];
  const padding = { top: h * 0.06, bottom: 0, left: 0, right: 0 };
  let lo = 0.75, hi = 5;
  for (let i = 0; i < 10; i++) {
    const zoom = (lo + hi) / 2;
    map.jumpTo({ center, zoom, pitch, bearing, padding });
    const fits = FOOTPRINT.every((point) => {
      const { x, y } = map.project(point);
      return x >= w * 0.06 && x <= w * 0.94 && y >= h * 0.13 && y <= h * 0.86;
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
      "hillshade-exaggeration": 0.29,
      "hillshade-shadow-color": "rgba(79,74,63,0.66)",
      "hillshade-highlight-color": "rgba(255,249,230,0.58)",
      "hillshade-accent-color": "rgba(100,91,70,0.18)",
    },
  }, below);
}

// Reference-scale landmarks; their coordinates and display dates come from the same city data.
const MAJOR_CITIES = ["London", "Tunis", "Milan", "Rome", "Istanbul", "Alexandria", "Antakya", "Córdoba"];
const EXTRA_CITIES = ["Athens", "Tarragona", "Lyon", "Thessaloniki", "Lebda"];
const DETAIL_LAYERS = ["cities", "city-labels", "province-label", "legion-label", "roma-label", "roma-coin"];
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
  if (!map.getLayer("oblique-city-points")) {
    map.addLayer({ id: "oblique-city-points", source: "cities", type: "circle",
      paint: { "circle-color": "#323a48", "circle-radius": 2.7, "circle-stroke-color": "#f4f4f4", "circle-stroke-width": 0.75 },
    }, map.getLayer("events") ? "events" : undefined);
    map.addLayer({ id: "oblique-city-labels", source: "cities", type: "symbol",
      layout: {
        "text-field": ["format", ["get", "obliqueName"], {}, "\n", {}, ["get", "modern"], { "font-scale": 0.83 }],
        "text-font": ["Noto Sans Bold"], "text-size": 11, "text-anchor": "top", "text-offset": [0, 0.45],
        "text-allow-overlap": false, "text-padding": 2, "text-max-width": 8,
      },
      paint: { "text-color": "#333333", "text-halo-color": "rgba(255,255,255,0.88)", "text-halo-width": 1.2 },
    });
  }
  // Exclude modern names that coincide with other ancient sites in the dataset.
  const keep = ["all", filter, ["get", "obliqueLandmark"]] as unknown as FilterSpecification;
  map.setFilter("oblique-city-points", keep);
  map.setFilter("oblique-city-labels", keep);
}

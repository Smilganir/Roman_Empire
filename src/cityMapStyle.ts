import type { Map as MapLibreMap, LineLayerSpecification } from "maplibre-gl";
import { ROAD_BASE_OPACITY, ROAD_INK } from "./constants";

const DEM = "city-relief-elevation";
const RELIEF = "city-relief-shading";
const TINT = "city-relief-tint";
const TERRAIN = "city-terrain-elevation";
const demSource = {
  type: "raster-dem", encoding: "terrarium", tileSize: 256, maxzoom: 14,
  tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
  attribution: "Mapzen Terrain Tiles · EU-DEM (Copernicus/EU), USGS SRTM and other terrain sources",
} as const;
const ROAD_CLASSES = ["Minor Road", "Major Road"] as const;
const roadId = (kind: string) => kind === "Major Road" ? "major-roads" : "minor-roads";

export function setCityTerrain(map: MapLibreMap, show: boolean) {
  if (!show) {
    if (map.getTerrain()?.source === TERRAIN) map.setTerrain(null);
    return;
  }
  if (map.getTerrain()?.source === TERRAIN) return;
  // Give the texture and the terrain mesh their own level-of-detail caches.
  if (!map.getSource(TERRAIN)) map.addSource(TERRAIN, { ...demSource, maxzoom: 13, tiles: [...demSource.tiles] });
  map.setTerrain({ source: TERRAIN, exaggeration: 1.55 });
}

const PILOT_COVER = "city-modern-surface-cover";

export function stylePilotLandCover(map: MapLibreMap, show: boolean) {
  if (show && !map.getLayer(PILOT_COVER) && map.getLayer(RELIEF) && map.getSource("openmaptiles")) {
    // Reuse the basemap's existing vector tiles and leave hill shading above the colors.
    // No vegetation, sand or ice is inferred where the cover fields are missing.
    map.addLayer({
      id: PILOT_COVER, type: "fill", source: "openmaptiles", "source-layer": "landcover", minzoom: 10,
      filter: ["match", ["get", "class"], ["farmland", "ice", "wood", "rock", "grass", "wetland", "sand"], true, false],
      paint: {
        "fill-color": ["match", ["get", "class"], "farmland", "#b5b77d", "ice", "#eef3f2", "wood", "#7d9768", "rock", "#b7a590", "grass", "#a7b67d", "wetland", "#96ab9a", "sand", "#dbbb82", "#e7dec5"],
        "fill-opacity": ["match", ["get", "class"], "ice", 0.8, "wood", 0.67, "sand", 0.65, "wetland", 0.51, 0.49],
        "fill-antialias": false,
      },
    }, RELIEF);
  }
  setVisibility(map, PILOT_COVER, show);
}

function setVisibility(map: MapLibreMap, id: string, show: boolean) {
  if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", show ? "visible" : "none");
}

export function styleCityRoadHighlight(map: MapLibreMap, selected?: string | null) {
  for (const kind of ROAD_CLASSES) {
    const id = `city-${roadId(kind)}-base`;
    if (map.getLayer(id)) map.setPaintProperty(id, "line-opacity", selected === "all" ? (kind === "Major Road" ? 0.94 : 0.79)
      : selected && selected !== kind ? 0.1 : ROAD_BASE_OPACITY[kind]);
  }
}

export function styleCityLandscape(map: MapLibreMap, show: boolean, roadHighlight?: string | null) {
  if (!show) setCityTerrain(map, false);
  if (map.getLayer("background")) map.setPaintProperty("background", "background-color", show ? "#e8dfca" : "#f4f4f4");
  if (map.getLayer("water")) map.setPaintProperty("water", "fill-color", show ? "#b5cdca" : "#dce5e4");
  if (show && !map.getLayer(RELIEF) && map.getLayer("water")) {
    map.addSource(DEM, { ...demSource, tiles: [...demSource.tiles] });
    map.addLayer({
      id: TINT, type: "color-relief", source: DEM,
      paint: {
        "color-relief-opacity": 0.82,
        "color-relief-color": ["interpolate", ["linear"], ["elevation"],
          0, "#e9dec0", 200, "#dbceac", 550, "#d7c7a7", 1000, "#c8bb9c", 1400, "#b6ad92",
          1900, "#a39d83", 2450, "#bbb1a2", 3200, "#d3ccc3", 4600, "#e9e5de"],
      },
    }, "water");
    map.addLayer({
      id: RELIEF, type: "hillshade", source: DEM,
      paint: {
        "hillshade-illumination-anchor": "map", "hillshade-illumination-direction": 305,
        "hillshade-exaggeration": 0.68, "hillshade-shadow-color": "#625d4f",
        "hillshade-highlight-color": "#fff4d8", "hillshade-accent-color": "#70634e",
      },
    }, "water");
  }
  setVisibility(map, TINT, show);
  setVisibility(map, RELIEF, show);

  for (const kind of ROAD_CLASSES) {
    const original = roadId(kind), id = `city-${original}-base`;
    if (show && !map.getLayer(id) && map.getSource("roads") && map.getLayer("cities")) {
      const major = kind === "Major Road";
      const layer: LineLayerSpecification = {
        id, type: "line", source: "roads", filter: ["==", ["get", "class"], kind],
        layout: { "line-join": "round", "line-cap": "round" },
        paint: { "line-color": ROAD_INK,
          "line-width": ["interpolate", ["linear"], ["zoom"], 10, major ? 1.55 : 0.8, 14, major ? 2.45 : 1.3, 17, major ? 3.95 : 2.15],
        },
      };
      // Render the road as a draped vector line in the same map as the monuments.
      map.addLayer(layer, original);
    }
    setVisibility(map, original, !show);
    setVisibility(map, id, show);
  }
  styleCityRoadHighlight(map, roadHighlight);
}

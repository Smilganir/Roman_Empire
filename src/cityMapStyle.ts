import type { Map as MapLibreMap, LineLayerSpecification } from "maplibre-gl";

const DEM = "city-relief-elevation";
const RELIEF = "city-relief-shading";
const OVERVIEW_RELIEF = "atlas-relief-shading";
export const ATLAS_LAND = "#e9dec8";
export const ATLAS_WATER = "#cad8cf";
export const ATLAS_ROAD_MAJOR = "#83392f";
export const ATLAS_ROAD_MINOR = "#975542";
export const ATLAS_SERIF = ["Georgia", "serif"];

const SEAS: GeoJSON.FeatureCollection<GeoJSON.Point> = {
  type: "FeatureCollection",
  features: [
    { type: "Feature", properties: { label: "MARE NOSTRUM" }, geometry: { type: "Point", coordinates: [18.1, 34.3] } },
    { type: "Feature", properties: { label: "PONTUS EUXINUS" }, geometry: { type: "Point", coordinates: [34.6, 43.05] } },
  ],
};

function ensureReliefSource(map: MapLibreMap) {
  if (map.getSource(DEM)) return;
  map.addSource(DEM, {
    type: "raster-dem", encoding: "terrarium", tileSize: 256, maxzoom: 12,
    tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
    attribution: "Mapzen Terrain Tiles · EU-DEM (Copernicus/EU), USGS SRTM and other terrain sources",
  });
}

export function styleAtlasOverview(map: MapLibreMap) {
  if (map.getLayer("background")) map.setPaintProperty("background", "background-color", ATLAS_LAND);
  if (!map.getLayer("water")) return;
  map.setPaintProperty("water", "fill-color", ATLAS_WATER);
  ensureReliefSource(map);
  if (!map.getLayer(OVERVIEW_RELIEF)) map.addLayer({
    id: OVERVIEW_RELIEF, type: "hillshade", source: DEM,
    paint: {
      "hillshade-illumination-anchor": "map", "hillshade-illumination-direction": 314,
      "hillshade-exaggeration": 0.53,
      "hillshade-shadow-color": "rgba(102,86,57,0.65)",
      "hillshade-highlight-color": "rgba(255,250,231,0.74)",
      "hillshade-accent-color": "rgba(144,112,66,0.20)",
    },
  }, "water");
  if (!map.getSource("atlas-seas")) map.addSource("atlas-seas", { type: "geojson", data: SEAS });
  for (const sea of [
    { id: "atlas-sea-label", name: "MARE NOSTRUM", minzoom: 0 },
    { id: "atlas-pontus-label", name: "PONTUS EUXINUS", minzoom: 3.15 },
  ]) {
    if (map.getLayer(sea.id)) continue;
    map.addLayer({
      id: sea.id, type: "symbol", source: "atlas-seas", minzoom: sea.minzoom, maxzoom: 7.7,
      filter: ["==", ["get", "label"], sea.name],
      layout: {
        "text-field": ["get", "label"], "text-font": ATLAS_SERIF,
        "text-size": ["interpolate", ["linear"], ["zoom"], 2, 8.5, 4, 12, 7.7, 14],
        "text-letter-spacing": 0.19, "text-max-width": 30,
        "text-rotate": -7, "text-pitch-alignment": "viewport",
        "text-allow-overlap": true, "text-ignore-placement": true,
      },
      paint: { "text-color": "#495c51", "text-halo-color": ATLAS_WATER, "text-halo-width": 1.1 },
    });
  }
}
const FOREST = "city-illustrative-trees";
const STONE_IMAGE = "city-paving-stone";
const TREE_IMAGE = "city-tree-pattern";
const ROAD_CLASSES = ["Minor Road", "Major Road"] as const;
const roadId = (kind: string) => kind === "Major Road" ? "major-roads" : "minor-roads";

function addIllustration(map: MapLibreMap, name: string, size: [number, number], draw: (ctx: CanvasRenderingContext2D) => void) {
  if (map.hasImage(name)) return;
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  draw(ctx);
  map.addImage(name, ctx.getImageData(0, 0, ...size), { pixelRatio: 2 });
}

function drawStones(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#786a53";
  ctx.fillRect(0, 0, 64, 16);
  const stones = ["#c4b693", "#b2a489", "#d6c5a4", "#a5977c", "#cec0a2", "#bab19a", "#d5cbb6", "#b6a481"];
  for (let row = 0; row < 2; row++) {
    for (let col = -1; col < 4; col++) {
      const x = col * 16 + (row ? 8 : 0), y = row * 8;
      ctx.fillStyle = stones[(col + 4 + row * 3) % stones.length];
      ctx.beginPath();
      ctx.moveTo(x + 1, y + 2);
      ctx.lineTo(x + 4, y + 1);
      ctx.lineTo(x + 13.8, y + 1.3);
      ctx.lineTo(x + 15, y + 3.8);
      ctx.lineTo(x + 14, y + 7.1);
      ctx.lineTo(x + 2, y + 7);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawTrees(ctx: CanvasRenderingContext2D) {
  const positions = [[17, 24, 5], [65, 13, 4], [98, 35, 6], [42, 54, 5], [10, 82, 4], [87, 76, 5], [52, 98, 6], [107, 108, 4]];
  for (const [x, y, r] of positions) {
    ctx.fillStyle = "rgba(73, 77, 52, 0.28)";
    ctx.beginPath(); ctx.ellipse(x + 3, y + 2.5, r + 1, r * 0.72, 0.42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#5d7554";
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#95a986";
    ctx.beginPath(); ctx.arc(x - r * 0.28, y - r * 0.3, r * 0.6, 0, Math.PI * 2); ctx.fill();
  }
}

function setVisibility(map: MapLibreMap, id: string, show: boolean) {
  if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", show ? "visible" : "none");
}

export function styleCityRoadHighlight(map: MapLibreMap, selected?: string | null) {
  for (const kind of ROAD_CLASSES) {
    const dimmed = Boolean(selected && selected !== kind);
    const id = roadId(kind);
    for (const suffix of ["base", "paving"]) {
      const layer = `city-${id}-${suffix}`;
      if (map.getLayer(layer)) map.setPaintProperty(layer, "line-opacity", dimmed ? 0.14 : kind === "Major Road" ? 0.92 : 0.67);
    }
  }
}

export function styleCityLandscape(map: MapLibreMap, show: boolean, roadHighlight?: string | null) {
  if (map.getLayer("background")) map.setPaintProperty("background", "background-color", show ? "#f3efdf" : ATLAS_LAND);
  if (map.getLayer("water")) map.setPaintProperty("water", "fill-color", show ? "#cedfda" : ATLAS_WATER);
  for (const [id, color] of [["park", "#dde5cb"], ["landcover_wood", "#d4dec0"], ["waterway", "#aecbc4"]]) {
    if (!map.getLayer(id)) continue;
    if (show) {
      map.setPaintProperty(id, id === "waterway" ? "line-color" : "fill-color", color);
      if (id !== "waterway") map.setPaintProperty(id, "fill-opacity", id === "park" ? 0.52 : 0.61);
    }
    setVisibility(map, id, show);
  }
  if (show && !map.getLayer(RELIEF) && map.getLayer("water")) {
    ensureReliefSource(map);
    map.addLayer({
      id: RELIEF, type: "hillshade", source: DEM,
      paint: {
        "hillshade-illumination-anchor": "map", "hillshade-illumination-direction": 313,
        "hillshade-exaggeration": 0.35, "hillshade-shadow-color": "rgba(114,113,81,0.60)",
        "hillshade-highlight-color": "rgba(255,252,232,0.65)", "hillshade-accent-color": "rgba(122,108,73,0.14)",
      },
    }, "water");
  }
  if (show && !map.getLayer(FOREST) && map.getSource("openmaptiles") && map.getLayer("water")) {
    addIllustration(map, TREE_IMAGE, [128, 128], drawTrees);
    if (map.hasImage(TREE_IMAGE)) map.addLayer({
      id: FOREST, type: "fill", source: "openmaptiles", "source-layer": "landcover", minzoom: 12.6,
      filter: ["==", ["get", "class"], "wood"],
      paint: { "fill-pattern": TREE_IMAGE, "fill-opacity": ["interpolate", ["linear"], ["zoom"], 12.6, 0.15, 14.4, 0.75] },
    }, "water");
    if (map.hasImage(TREE_IMAGE) && map.getLayer("park")) map.addLayer({
      id: `${FOREST}-parks`, type: "fill", source: "openmaptiles", "source-layer": "park", minzoom: 13.2,
      paint: { "fill-pattern": TREE_IMAGE, "fill-opacity": ["interpolate", ["linear"], ["zoom"], 13.2, 0, 14.5, 0.53] },
    }, "water");
  }
  setVisibility(map, OVERVIEW_RELIEF, !show);
  setVisibility(map, "atlas-sea-label", !show);
  setVisibility(map, "atlas-pontus-label", !show);
  setVisibility(map, RELIEF, show);
  setVisibility(map, FOREST, show);
  setVisibility(map, `${FOREST}-parks`, show);

  if (show) addIllustration(map, STONE_IMAGE, [64, 16], drawStones);
  for (const kind of ROAD_CLASSES) {
    const original = roadId(kind);
    const id = `city-${original}`;
    const base = `${id}-base`, paving = `${id}-paving`;
    if (show && !map.getLayer(base) && map.getSource("roads") && map.getLayer("cities")) {
      const isMajor = kind === "Major Road";
      const layers: Pick<LineLayerSpecification, "type" | "source" | "filter" | "layout"> = {
        type: "line", source: "roads", filter: ["==", ["get", "class"], kind], layout: { "line-join": "round", "line-cap": "round" },
      };
      const width = ((add: number) => ["interpolate", ["linear"], ["zoom"],
        9, (isMajor ? 1.5 : 0.9) + add, 12.2, (isMajor ? 3.4 : 2.3) + add,
        14.4, (isMajor ? 6.4 : 3.8) + add, 17, (isMajor ? 10 : 6.5) + add,
      ]) as (add: number) => NonNullable<LineLayerSpecification["paint"]>["line-width"];
      // Add before city geometry, so the route remains on the ground under footprints.
      map.addLayer({ ...layers, id: base, paint: { "line-color": isMajor ? "#8b7455" : "#a58f6b", "line-width": width(0.75) } }, original);
      if (map.hasImage(STONE_IMAGE)) map.addLayer({
        ...layers, id: paving, minzoom: 12,
        paint: { "line-pattern": STONE_IMAGE, "line-width": width(0) },
      }, original);
    }
    setVisibility(map, original, !show);
    setVisibility(map, base, show);
    setVisibility(map, paving, show);
  }
  styleCityRoadHighlight(map, roadHighlight);
}

import type { ExpressionSpecification, FilterSpecification, Map as MapLibreMap, LineLayerSpecification } from "maplibre-gl";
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


// City massing is drawn at its own base and does not ride the terrain mesh, so an
// enabled terrain surface (elevation x exaggeration) rises over it and hides the
// city. Raise each city's extrusions to the ground it stands on: the DEM elevation
// at the scene centre times the terrain exaggeration, re-read as the DEM refines.
export const CITY_TERRAIN_EXAGGERATION = 1.55;
// Metres of lift a city can carry and still sit where it belongs in frame.
export const CITY_TERRAIN_MAX_OFFSET = 250;
type MassingLift = { offset: number; base: unknown; height: unknown; originalBase: unknown; originalHeight: unknown; dirty: boolean };
const massingLifts = new Map<string, MassingLift>();
const paintKey = (value: unknown) => JSON.stringify(value ?? null);

function cityTerrainOffset(map: MapLibreMap, center: [number, number]): number {
  const elevation = map.queryTerrainElevation(center);
  if (typeof elevation !== "number" || !Number.isFinite(elevation)) return 0;
  return Math.round(elevation * CITY_TERRAIN_EXAGGERATION);
}

function shiftMassing(map: MapLibreMap, id: string, offset: number): boolean {
  // A scene that has just been torn down leaves its lift behind: drop it rather
  // than ask the style about a layer that is gone, which throws inside the style.
  if (!map.getLayer(id)) { massingLifts.delete(id); return false; }
  const height = map.getPaintProperty(id, "fill-extrusion-height") ?? 0;
  const base = map.getPaintProperty(id, "fill-extrusion-base") ?? 0;
  const previous = massingLifts.get(id);
  // A rebuilt layer carries its own untouched paint, so treat that as a fresh start
  // and always shift the original value rather than nesting offsets.
  const fresh = !previous || paintKey(previous.base) !== paintKey(base) || paintKey(previous.height) !== paintKey(height);
  const originalBase = fresh ? base : previous.originalBase;
  const originalHeight = fresh ? height : previous.originalHeight;
  const applied = fresh ? 0 : previous.offset;
  if (offset === applied) {
    if (!offset) { massingLifts.delete(id); return false; }
    // The first set lands while the layer is still uploading and does not reach the
    // built extrusion bucket, so repeat it once on a later pass.
    if (!previous || !previous.dirty) return false;
    map.setPaintProperty(id, "fill-extrusion-base", previous.base as never);
    map.setPaintProperty(id, "fill-extrusion-height", previous.height as never);
    massingLifts.set(id, { ...previous, dirty: false });
    return false;
  }
  const nextBase = offset ? ["+", offset, originalBase] : originalBase;
  const nextHeight = offset ? ["+", offset, originalHeight] : originalHeight;
  map.setPaintProperty(id, "fill-extrusion-base", nextBase as never);
  map.setPaintProperty(id, "fill-extrusion-height", nextHeight as never);
  if (offset) massingLifts.set(id, { offset, base: nextBase, height: nextHeight, originalBase, originalHeight, dirty: true });
  else massingLifts.delete(id);
  return true;
}

// A paint change made while a scene is still uploading does not reach the built
// extrusion bucket, so repeat the stored shift once the scene has settled.
export function refreshCityMassing(map: MapLibreMap) {
  for (const [id, lift] of massingLifts) {
    if (!map.getLayer(id)) { massingLifts.delete(id); continue; }
    map.setPaintProperty(id, "fill-extrusion-base", lift.base as never);
    map.setPaintProperty(id, "fill-extrusion-height", lift.height as never);
  }
  map.triggerRepaint();
}

// Re-apply from a fresh scene rebuild too: a rebuilt layer no longer matches the
// paint value recorded here, so the shift is recomputed from its own base.
let refreshTimer: ReturnType<typeof setTimeout> | undefined;

export function syncCityMassingTerrain(map: MapLibreMap, cities: Iterable<{ name: string; center: [number, number] }>) {
  const terrainOn = map.getTerrain()?.source === TERRAIN;
  const seen = new Set<string>();
  let changed = false;
  if (terrainOn) {
    for (const { name, center } of cities) {
      const suffix = `:${name}`;
      const offset = cityTerrainOffset(map, center);
      for (const layer of map.getStyle().layers) {
        if (layer.type !== "fill-extrusion" || !layer.id.endsWith(suffix)) continue;
        seen.add(layer.id);
        if (shiftMassing(map, layer.id, offset)) changed = true;
      }
    }
  }
  for (const id of [...massingLifts.keys()]) {
    if (!seen.has(id) && shiftMassing(map, id, 0)) changed = true;
  }
  // The DEM settles a moment after the shift is applied; repeat it then, because a
  // paint set made during upload does not reach the built extrusion bucket.
  if (changed) {
    clearTimeout(refreshTimer);
    refreshTimer = undefined;
    // Repeat the shift once the DEM has finished loading: until then the paint set
    // does not reach the built extrusion bucket and the city stays hidden.
    const settle = () => {
      if (map.getTerrain()?.source !== TERRAIN) return;
      if (!map.isSourceLoaded(TERRAIN)) { map.once("idle", settle); return; }
      refreshCityMassing(map);
    };
    map.once("idle", settle);
  }
}

export const MODERN_COVER = "city-modern-surface-cover";
export const MODERN_RIVERS = "modern-geographic-rivers";

export function styleModernGeography(map: MapLibreMap) {
  if (map.getLayer(MODERN_COVER) || !map.getLayer("water") || !map.getSource("openmaptiles")) return;
  // One geographic basis at every scale. Blank tiles keep the neutral surface;
  // do not infer vegetation, farmland, or historically accurate shorelines.
  map.addLayer({
    id: MODERN_COVER, type: "fill", source: "openmaptiles", "source-layer": "landcover",
    filter: ["match", ["get", "class"], ["farmland", "ice", "wood", "rock", "grass", "wetland", "sand"], true, false],
    paint: {
      "fill-color": ["match", ["get", "class"], "farmland", "#b6bf96", "ice", "#f3f6f6", "wood", "#829a7e", "rock", "#acaa9f", "grass", "#a5b694", "wetland", "#91b5af", "sand", "#d8c9a8", "#ebe9e3"],
      "fill-opacity": ["interpolate", ["linear"], ["zoom"], 2, .28, 7, .38, 11, .60, 15, .74],
      "fill-antialias": false,
    },
  }, "water");
  map.addLayer({
    id: MODERN_RIVERS, type: "line", source: "openmaptiles", "source-layer": "waterway",
    filter: ["all", ["==", ["get", "class"], "river"], ["!=", ["get", "brunnel"], "tunnel"], ["!=", ["get", "intermittent"], 1]],
    layout: { "line-cap": "round", "line-join": "round" },
    paint: {
      "line-color": "#8baaaa",
      "line-width": ["interpolate", ["linear"], ["zoom"], 3, .4, 8, .9, 12, 1.45, 16, 2.9],
      "line-opacity": ["interpolate", ["linear"], ["zoom"], 3, .35, 8, .52, 15, .7],
    },
  }, "water");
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

const PAVED_IDS = ["city-major-roads-bed", "city-major-roads-surface", "city-major-roads-joints"];
// Inside a city the road is close enough to read as built stone, not as the dark
// ink line the empire view uses at a distance.
const CITY_ROAD_STONE = "#bda98a";

export function styleCityLandscape(map: MapLibreMap, show: boolean, roadHighlight?: string | null, paved = false) {
  if (!show) setCityTerrain(map, false);
  if (map.getLayer("background")) map.setPaintProperty("background", "background-color", show ? "#e3e2d9" : "#f4f4f4");
  if (map.getLayer("water")) map.setPaintProperty("water", "fill-color", show ? "#b5cdca" : "#dce5e4");
  if (show && !map.getLayer(RELIEF) && map.getLayer("water")) {
    map.addSource(DEM, { ...demSource, tiles: [...demSource.tiles] });
    map.addLayer({
      id: TINT, type: "color-relief", source: DEM,
      paint: {
        "color-relief-opacity": 0.72,
        "color-relief-color": ["interpolate", ["linear"], ["elevation"],
          -420, "#e7e4da", 0, "#e7e5dc", 180, "#dedfd2", 550, "#c7c8bc", 1000, "#b8bab1", 1450, "#a7a8a2",
          1900, "#9fa29e", 2450, "#b1b4b4", 3200, "#d1d3d3", 4600, "#e9e9e7"],
      },
    }, map.getLayer(MODERN_COVER) ? MODERN_COVER : "water");
    map.addLayer({
      id: RELIEF, type: "hillshade", source: DEM,
      paint: {
        "hillshade-illumination-anchor": "map", "hillshade-illumination-direction": 305,
        "hillshade-exaggeration": 0.68, "hillshade-shadow-color": "#5a5c55",
        "hillshade-highlight-color": "#f9f7ed", "hillshade-accent-color": "#66665d",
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
        paint: { "line-color": paved ? ROAD_INK : CITY_ROAD_STONE,
          "line-width": ["interpolate", ["linear"], ["zoom"], 10, major ? 1.55 : 0.8, 14, major ? 2.45 : 1.3, 17, major ? 3.95 : 2.15],
        },
      };
      // Render the road as a draped vector line in the same map as the monuments.
      map.addLayer(layer, original);
    }
    setVisibility(map, original, !show);
    setVisibility(map, id, show);
    if (map.getLayer(id)) map.setPaintProperty(id, "line-color", paved ? ROAD_INK : CITY_ROAD_STONE);
  }
  // Rome's consular roads read as stone-paved highways on the approach and
  // through the city, so the dark line gains a kerb, a limestone surface and a
  // jointed slab band. Other cities keep the plain line.
  if (show && paved && !map.getLayer(PAVED_IDS[0]) && map.getSource("roads") && map.getLayer("cities")) {
    const major = ["==", ["get", "class"], "Major Road"] as FilterSpecification;
    const layout = { "line-join": "round" as const, "line-cap": "round" as const };
    const width = (k: number): ExpressionSpecification => ["interpolate", ["linear"], ["zoom"], 10, 1.5 * k, 14, 2.6 * k, 17, 4.6 * k];
    map.addLayer({ id: PAVED_IDS[0], type: "line", source: "roads", filter: major, layout,
      paint: { "line-color": "#6f6759", "line-opacity": 0.9, "line-blur": 0.3, "line-width": width(1.35) } }, "cities");
    map.addLayer({ id: PAVED_IDS[1], type: "line", source: "roads", filter: major, layout,
      paint: { "line-color": "#dccbaa", "line-opacity": 0.95, "line-width": width(1) } }, "cities");
    map.addLayer({ id: PAVED_IDS[2], type: "line", source: "roads", filter: major, layout,
      paint: { "line-color": "#9c8f79", "line-opacity": 0.7, "line-dasharray": [1.2, 0.5], "line-width": width(1) } }, "cities");
  }
  for (const id of PAVED_IDS) setVisibility(map, id, show && paved);
  styleCityRoadHighlight(map, roadHighlight);
}

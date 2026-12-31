/**
 * "Atlas look": the Shepherd (1923-26) plate register applied to this map.
 *
 * Nir asked to see how the map would look in the design of the historical atlas
 * plate he likes (emersonkent.com rome_expansion_264_180, Historical Atlas by
 * William Shepherd). The plate's own ink and paper were sampled from the scan;
 * the fill palette is a set of tints in the same register, because the plate
 * colours seven acquisition periods while this map colours sixteen rulers.
 *
 * Everything here is additive and switched by `?look=atlas`: the default look
 * is untouched.
 */
import type { Map } from "maplibre-gl";
import { asset } from "./constants";

export const ATLAS_LOOK = (() => {
  if (typeof window === "undefined") return false;
  try {
    return new URLSearchParams(window.location.search).get("look") === "atlas";
  } catch {
    return false;
  }
})();

/** Colours sampled from the reference plate and lifted for a lit screen. */
export const ATLAS = {
  paper: "#e9dfc4",
  paperShade: "#e1d4b6",
  paperDim: "#f0e8d3",
  water: "#c7d1c2",
  waterDeep: "#bcc7b7",
  coast: "#6d6450",
  ink: "#3a2e23",
  inkSoft: "#5b4c39",
  rule: "#6a5a44",
  hatchInk: "#6a5940",
  road: "#6b5a44",
  event: { fill: "#b06a5f", edge: "#6d3a33" },
  city: "#3f3226",
  majorCity: "#8a6a3f",
  // MapLibre draws these with the browser's own font rasteriser when the glyph
  // server has no range for the stack, so the stack names are CSS font families.
  serif: "Georgia",
  serifBold: "Georgia",
} as const;

/**
 * Sixteen ruler tints in the plate's register: low chroma, high value, the same
 * family of ochres, sages, slates and dusty roses the seven legend chips use.
 */
const ATLAS_RULERS: Record<string, string> = {
  Rome: "#c9c0a2",
  Nerva: "#a8b6bb",
  Vespasian: "#93a4a9",
  Caligula: "#b8c2b2",
  "Julius Caesar": "#bda69c",
  Augustus: "#c6c39a",
  Trajan: "#c9ad7f",
  "Pompey the Great": "#b3a6a6",
  Domitian: "#a9a59c",
  Titus: "#c69a94",
  Nero: "#c3a08c",
  Claudius: "#d2c39b",
  Tiberius: "#d6ba8b",
  Galba: "#bdb2a1",
  Otho: "#c2b6a4",
  Vitellius: "#ada393",
};

const ATLAS_GROUPS = { Republic: "#a9b3a6", Empire: "#b39a90" } as const;

export function rulerColor(name: string | null | undefined, fallback: string): string {
  if (!ATLAS_LOOK) return fallback;
  return ATLAS_RULERS[name ?? ""] ?? ATLAS_RULERS.Rome;
}

export function groupColor(group: "Empire" | "Republic", fallback: string): string {
  return ATLAS_LOOK ? ATLAS_GROUPS[group] : fallback;
}

export function dimColor(): string {
  return ATLAS_LOOK ? ATLAS.paperDim : "#ffffff";
}

/**
 * The atlas look borrows the browser's serif through MapLibre's local glyph
 * rasteriser: the glyph template points at a stack folder we do not ship, so
 * each range falls back to drawing the stack name as a CSS family.
 */
export function atlasGlyphsUrl(): string {
  return asset("fonts/{fontstack}/{range}.pbf");
}

/** The atlas plate is printed on paper, so the map ground carries a fibre grain. */
function paperPattern(): ImageData | null {
  const size = 160;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(size, size);
  let seed = 20261231;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      // Two scales: a slow mottle and a per-pixel tooth.
      const mottle = Math.sin(x / 23 + 1.7) * Math.cos(y / 19 - 0.6) * 5;
      const tooth = (rand() - 0.5) * 11;
      const v = 246 + mottle + tooth;
      image.data[i] = v;
      image.data[i + 1] = v - 2;
      image.data[i + 2] = v - 12;
      image.data[i + 3] = 255;
    }
  }
  return image;
}

const GRATICULE_STEP = 5;

function graticule() {
  const lines: GeoJSON.FeatureCollection<GeoJSON.LineString, { kind: string }> = {
    type: "FeatureCollection",
    features: [],
  };
  const labels: GeoJSON.FeatureCollection<GeoJSON.Point, { text: string }> = {
    type: "FeatureCollection",
    features: [],
  };
  for (let lon = -15; lon <= 60; lon += GRATICULE_STEP) {
    const coords: [number, number][] = [];
    for (let lat = 15; lat <= 65; lat += 1) coords.push([lon, lat]);
    lines.features.push({ type: "Feature", properties: { kind: "meridian" }, geometry: { type: "LineString", coordinates: coords } });
    labels.features.push({ type: "Feature", properties: { text: `${Math.abs(lon)}°` }, geometry: { type: "Point", coordinates: [lon, 51] } });
  }
  for (let lat = 20; lat <= 60; lat += GRATICULE_STEP) {
    const coords: [number, number][] = [];
    for (let lon = -15; lon <= 60; lon += 1) coords.push([lon, lat]);
    lines.features.push({ type: "Feature", properties: { kind: "parallel" }, geometry: { type: "LineString", coordinates: coords } });
    labels.features.push({ type: "Feature", properties: { text: `${lat}°` }, geometry: { type: "Point", coordinates: [3, lat] } });
  }
  return { lines, labels };
}

/** Ground, sea and the engraved graticule: everything under the territory. */
export function styleAtlasBase(map: Map) {
  if (!ATLAS_LOOK) return;
  const pattern = paperPattern();
  if (pattern && !map.hasImage("atlas-paper")) {
    map.addImage("atlas-paper", pattern, { pixelRatio: 1 });
  }
  if (map.getLayer("background")) {
    map.setPaintProperty("background", "background-color", ATLAS.paper);
    if (map.hasImage("atlas-paper")) map.setPaintProperty("background", "background-pattern", "atlas-paper");
  }
  if (map.getLayer("water")) {
    map.setPaintProperty("water", "fill-color", ATLAS.water);
    map.setPaintProperty("water", "fill-outline-color", ATLAS.coast);
  }
  if (map.getLayer("water-waves")) {
    map.setPaintProperty("water-waves", "fill-opacity", 0.16);
  }
  if (map.getSource("atlas-graticule")) return;
  const { lines, labels } = graticule();
  map.addSource("atlas-graticule", { type: "geojson", data: lines });
  map.addSource("atlas-graticule-labels", { type: "geojson", data: labels });
  const before = map.getLayer("territory-context") ? "territory-context" : undefined;
  map.addLayer({
    id: "atlas-graticule",
    type: "line",
    source: "atlas-graticule",
    paint: { "line-color": ATLAS.rule, "line-width": 0.55, "line-opacity": 0.34 },
  }, before);
  map.addLayer({
    id: "atlas-graticule-labels",
    type: "symbol",
    source: "atlas-graticule-labels",
    layout: {
      "text-field": ["get", "text"],
      "text-font": [ATLAS.serif],
      "text-size": 10,
      "text-allow-overlap": true,
      "text-ignore-placement": true,
    },
    paint: { "text-color": ATLAS.inkSoft, "text-halo-color": ATLAS.paper, "text-halo-width": 0.8, "text-opacity": 0.6 },
  }, before);
}

/** Every styled layer this app owns, moved into the plate's register. */
export function styleAtlasLayers(map: Map) {
  if (!ATLAS_LOOK) return;
  try {
  const set = (id: string, prop: string, value: unknown) => {
    if (map.getLayer(id)) map.setPaintProperty(id, prop, value as never);
  };
  const layout = (id: string, prop: string, value: unknown) => {
    if (map.getLayer(id)) map.setLayoutProperty(id, prop, value as never);
  };
  set("province-fill", "fill-opacity", 0.94);
  set("province-line", "line-color", ["case", ["get", "selected"], ATLAS.ink, ["get", "white"], ATLAS.paperDim, ATLAS.inkSoft]);
  set("province-line", "line-width", ["case", ["get", "selected"], 1.4, 0.6]);
  set("province-line", "line-opacity", 0.85);
  set("group-fill", "fill-opacity", 0.45);
  set("territory-context", "fill-color", ATLAS.paperShade);
  set("awmc-gap-fill", "fill-color", ATLAS_RULERS.Rome);

  for (const id of ["minor-road-kerb", "major-road-kerb"]) {
    set(id, "line-color", ATLAS.paperShade);
  }
  for (const id of ["minor-roads", "major-roads", "approximate-roads"]) {
    set(id, "line-color", ["interpolate", ["linear"], ["zoom"], 4, ATLAS.road, 7.5, "#8b7659"]);
  }

  set("cities", "circle-color", ["case", ["==", ["get", "roma"], 1], "rgba(0,0,0,0)", ["==", ["get", "ruin"], 1], "#8d6a4a", ATLAS.city]);
  set("cities", "circle-stroke-color", ["case", ["all", ["get", "central"], ["!=", ["get", "roma"], 1]], ATLAS.majorCity, ATLAS.inkSoft]);

  for (const id of ["province-label", "legion-label", "city-labels", "roma-label"]) {
    layout(id, "text-font", [id === "city-labels" ? ATLAS.serif : ATLAS.serifBold]);
  }
  layout("province-label", "text-letter-spacing", 0.16);
  layout("province-label", "text-size", 12);
  layout("city-labels", "text-letter-spacing", 0.04);
  set("province-label", "text-color", ["case", ["get", "selected"], ATLAS.ink, ["get", "white"], ATLAS.inkSoft, ATLAS.ink]);
  set("province-label", "text-halo-color", ATLAS.paper);
  set("province-label", "text-halo-width", 1.3);
  set("legion-label", "text-color", ATLAS.ink);
  set("legion-label", "text-halo-color", ATLAS.paper);
  set("city-labels", "text-color", ATLAS.ink);
  set("city-labels", "text-halo-color", ATLAS.paper);
  set("city-labels", "text-halo-width", 1.2);
  set("roma-label", "text-color", "#7c332c");
  set("roma-label", "text-halo-color", ATLAS.paper);

  set("events", "text-color", ATLAS.ink);
  set("events", "text-halo-color", ATLAS.paper);
  set("event-labels", "text-color", ATLAS.ink);
  } catch (error) {
    console.error("[atlas] styling failed", error);
  }
}

/**
 * The plate's key: a ruled paper box of rectangular chips. It is the one piece
 * of the reference's furniture the map itself does not already have.
 */
export const ATLAS_KEY: { label: string; color: string; pattern?: "hatch" }[] = [
  { label: "Roman territory, in the ruler's tint", color: ATLAS_RULERS.Trajan },
  { label: "Roman Republic, no ruling emperor", color: ATLAS_GROUPS.Republic },
  { label: "Empire", color: ATLAS_GROUPS.Empire },
  { label: "Uncertain attribution (hatched)", color: "#d8cdb2", pattern: "hatch" },
  { label: "Major city", color: ATLAS.majorCity },
  { label: "Event on the map", color: ATLAS.event.fill },
];

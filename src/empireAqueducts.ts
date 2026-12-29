import type { Map as MapLibreMap, FilterSpecification, PointLike } from "maplibre-gl";
import { asset } from "./constants";
import type { AqueductProperties } from "./city3d";

export const AQUEDUCT_FILE = "data/empire-aqueducts.v1.geojson";
const ROUTES = "empire-aqueduct-routes";
const POINTS = "empire-aqueduct-points";
const ROME_POINTS = "empire-aqueduct-points-rome";
const ARCADE = "empire-aqueduct-arcade";
const TRANSITIONS = "empire-aqueduct-transitions";
export const AQUEDUCT_COLOR = "#286d70";
export interface EmpireAqueductProperties extends AqueductProperties { place: string; era: string; }
export type EmpireAqueducts = GeoJSON.FeatureCollection<GeoJSON.LineString, EmpireAqueductProperties>;

export async function loadEmpireAqueducts(signal: AbortSignal): Promise<EmpireAqueducts> {
  const res = await fetch(asset(AQUEDUCT_FILE), { signal });
  if (!res.ok) throw new Error("Aqueduct data unavailable");
  return res.json();
}

/** One arch bay, drawn once and repeated along every route at city zoom. */
function ensureAqueductSprite(map: MapLibreMap) {
  const name = "empire-aqueduct-arch";
  if (map.hasImage(name)) return name;
  const surface = document.createElement("canvas"); surface.width = 24; surface.height = 18;
  const ctx = surface.getContext("2d");
  if (!ctx) return undefined;
  ctx.fillStyle = "#dccba6"; ctx.fillRect(0, 0, 24, 18);
  ctx.fillStyle = "#c3ae87"; ctx.fillRect(0, 0, 24, 3);
  ctx.fillStyle = "#8a7a5f";
  ctx.beginPath(); ctx.moveTo(5, 18); ctx.lineTo(5, 10); ctx.arc(12, 10, 7, Math.PI, 0); ctx.lineTo(19, 18); ctx.closePath(); ctx.fill();
  map.addImage(name, ctx.getImageData(0, 0, 24, 18), { pixelRatio: 2 });
  return name;
}

export function addEmpireAqueducts(map: MapLibreMap, routes: EmpireAqueducts) {
  const anchors: GeoJSON.FeatureCollection<GeoJSON.Point, EmpireAqueductProperties> = {
    type: "FeatureCollection", features: routes.features.filter(f => (f.properties as unknown as { label?: boolean }).label !== false).map(f => {
      const path = f.geometry.coordinates;
      const [a,b] = [path[0],path[path.length-1]];
      const distance = ([x,y]: GeoJSON.Position) => (x-(a[0]+b[0])/2)**2 + (y-(a[1]+b[1])/2)**2;
      const coordinates = path.reduce((best,p) => distance(p) < distance(best) ? p : best);
      return { type: "Feature", id: f.id, properties: f.properties, geometry: { type:"Point", coordinates } };
    }),
  };
  // A channel that ran underground meets the built arcade at a transition point;
  // that point is what the map shows instead of inventing masonry over the covered part.
  const transitions: GeoJSON.FeatureCollection<GeoJSON.Point, EmpireAqueductProperties> = {
    type: "FeatureCollection",
    features: routes.features.flatMap(f => ((f.properties as unknown as { transitions?: number[][] }).transitions ?? []).map((coordinates: number[]) =>
      ({ type: "Feature" as const, properties: f.properties, geometry: { type: "Point" as const, coordinates: coordinates as [number, number] } }))),
  };
  for (const [id, data] of [[ROUTES, routes], [POINTS, anchors], [TRANSITIONS, transitions]] as const) {
    map.addSource(id, { type: "geojson", data });
  }
  const hidden = { visibility: "none" } as const;
  // At city zoom a dashed line does not say "aqueduct". A rhythm of arches along
  // the route reads as a built arcade; the masonry itself is illustrative, and the
  // card says so.
  const sprite = ensureAqueductSprite(map);
  map.addLayer({ id: ROUTES, type: "line", source: ROUTES, layout: hidden,
    paint: { "line-color": AQUEDUCT_COLOR, "line-width": 3.3, "line-dasharray": [2, 1.6] } });
  // Only routes whose source supports a standing arcade carry arches; a course that
  // ran underground keeps its dashed line and meets the built structure at a point.
  // Past this zoom the city scene draws the arcade as extruded masonry, so the
  // sprite would double it as a row of icons.
  if (sprite) map.addLayer({ id: ARCADE, type: "symbol", source: ROUTES, minzoom: 11.5, maxzoom: 13.5,
    filter: ["==", ["get", "arches"], true],
    layout: { ...hidden, "symbol-placement": "line", "symbol-spacing": 14, "icon-image": sprite,
      "icon-allow-overlap": true, "icon-ignore-placement": true,
      "icon-size": ["interpolate", ["linear"], ["zoom"], 11.5, 0.5, 14, 1.1, 17, 2.2] } });
  map.addLayer({ id: TRANSITIONS, type: "circle", source: TRANSITIONS, minzoom: 9.5, layout: hidden,
    paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 9.5, 2.6, 14, 4.2, 17, 6],
      "circle-color": "#8a7a5f", "circle-stroke-width": 1.4, "circle-stroke-color": "#f4ecd9" } });
  for (const id of [POINTS, ROME_POINTS]) map.addLayer({ id, type: "circle", source: POINTS, layout: hidden,
    paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 3, 4.5, 8, 4, 14, 2.7],
      "circle-color": AQUEDUCT_COLOR, "circle-stroke-width": 1.25, "circle-stroke-color": "#fffdf3",
      ...(id === ROME_POINTS ? { "circle-translate": ["interpolate", ["linear"], ["zoom"], 6, ["literal", [23, -14]], 9, ["literal", [0, 0]]], "circle-translate-anchor": "viewport" } : {}),
    } });
}

export function updateEmpireAqueducts(map: MapLibreMap, year: number, on: boolean, rome3d: boolean) {
  const filter: FilterSpecification = ["all", ["<=", ["get", "from"], year],
    rome3d ? ["!=", ["get", "place"], "Rome"] : ["has", "place"]];
  for (const id of [ROUTES, ARCADE, TRANSITIONS, POINTS, ROME_POINTS]) if (map.getLayer(id)) {
    map.setFilter(id, id === ROUTES ? filter : ["all", filter, [id === ROME_POINTS ? "==" : "!=", ["get", "place"], "Rome"]]);
    map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  }
}

export function empireAqueductHits(map: MapLibreMap, box: [PointLike,PointLike], year: number) {
  const layers = [POINTS, ROME_POINTS, ROUTES].filter(id => map.getLayer(id));
  if (!layers.length) return [];
  const hits = new Map<string, EmpireAqueductProperties>();
  for (const hit of map.queryRenderedFeatures(box, { layers })) {
    const props = hit.properties as EmpireAqueductProperties;
    if (props.from <= year) hits.set(`${props.place}:${props.name}`, props);
  }
  return [...hits.values()].sort((a,b) => a.place.localeCompare(b.place) || a.name.localeCompare(b.name));
}

export function aqueductDetails(card: HTMLElement, detail: AqueductProperties, titleText: string) {
  const title = document.createElement("strong"); title.textContent = titleText;
  const note = document.createElement("p"); note.textContent = detail.dateNote;
  card.append(title, note);
  for (const [label, url] of [["Date source", detail.dateSource], ["Map source", detail.geometrySource]]) {
    const source = document.createElement("a");
    source.href = url; source.target = "_blank"; source.rel = "noreferrer"; source.textContent = label;
    if (label === "Map source") card.append(" · ");
    card.append(source);
  }
}

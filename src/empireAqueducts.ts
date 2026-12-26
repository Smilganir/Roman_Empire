import type { Map as MapLibreMap, FilterSpecification, PointLike } from "maplibre-gl";
import { asset } from "./constants";
import type { AqueductProperties } from "./city3d";

export const AQUEDUCT_FILE = "data/empire-aqueducts.v1.geojson";
const ROUTES = "empire-aqueduct-routes";
const POINTS = "empire-aqueduct-points";
const ROME_POINTS = "empire-aqueduct-points-rome";
export const AQUEDUCT_COLOR = "#286d70";
export interface EmpireAqueductProperties extends AqueductProperties { place: string; era: string; }
export type EmpireAqueducts = GeoJSON.FeatureCollection<GeoJSON.LineString, EmpireAqueductProperties>;

export async function loadEmpireAqueducts(signal: AbortSignal): Promise<EmpireAqueducts> {
  const res = await fetch(asset(AQUEDUCT_FILE), { signal });
  if (!res.ok) throw new Error("Aqueduct data unavailable");
  return res.json();
}

export function addEmpireAqueducts(map: MapLibreMap, routes: EmpireAqueducts) {
  const anchors: GeoJSON.FeatureCollection<GeoJSON.Point, EmpireAqueductProperties> = {
    type: "FeatureCollection", features: routes.features.map(f => {
      const path = f.geometry.coordinates;
      const [a,b] = [path[0],path[path.length-1]];
      const distance = ([x,y]: GeoJSON.Position) => (x-(a[0]+b[0])/2)**2 + (y-(a[1]+b[1])/2)**2;
      const coordinates = path.reduce((best,p) => distance(p) < distance(best) ? p : best);
      return { type: "Feature", id: f.id, properties: f.properties, geometry: { type:"Point", coordinates } };
    }),
  };
  for (const [id, data] of [[ROUTES, routes], [POINTS, anchors]] as const) {
    map.addSource(id, { type: "geojson", data });
  }
  const hidden = { visibility: "none" } as const;
  map.addLayer({ id: ROUTES, type: "line", source: ROUTES, layout: hidden,
    paint: { "line-color": AQUEDUCT_COLOR, "line-width": 3.3, "line-dasharray": [2, 1.6] } });
  for (const id of [POINTS, ROME_POINTS]) map.addLayer({ id, type: "circle", source: POINTS, layout: hidden,
    paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 3, 4.5, 8, 4, 14, 2.7],
      "circle-color": AQUEDUCT_COLOR, "circle-stroke-width": 1.25, "circle-stroke-color": "#fffdf3",
      ...(id === ROME_POINTS ? { "circle-translate": ["interpolate", ["linear"], ["zoom"], 6, ["literal", [23, -14]], 9, ["literal", [0, 0]]], "circle-translate-anchor": "viewport" } : {}),
    } });
}

export function updateEmpireAqueducts(map: MapLibreMap, year: number, on: boolean, rome3d: boolean) {
  const filter: FilterSpecification = ["all", ["<=", ["get", "from"], year],
    rome3d ? ["!=", ["get", "place"], "Rome"] : ["has", "place"]];
  for (const id of [ROUTES, POINTS, ROME_POINTS]) if (map.getLayer(id)) {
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

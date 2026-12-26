import type { ExpressionSpecification, GeoJSONSource, Map } from "maplibre-gl";
import type { City } from "./types";

export const AREA_COLUMN_LAYER = "oblique-city-area-columns";
const SOURCE = "oblique-city-area-footings";
type LocatedCity = City & { lon: number; lat: number };

function footing(lon: number, lat: number): GeoJSON.Polygon {
  const radiusKm = 8.5;
  const latitude = radiusKm / 111.32;
  const longitude = latitude / Math.cos((lat * Math.PI) / 180);
  const ring = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4;
    return [lon + Math.cos(angle) * longitude, lat + Math.sin(angle) * latitude];
  });
  ring.push(ring[0]);
  return { type: "Polygon", coordinates: [ring] };
}

/** Display markers, not building footprints. Their heights are linear in the
 * existing city area at every scale. The scene exaggeration changes with zoom
 * so the markers still read as columns rather than skyscrapers at close range. */
export function styleCityAreaColumns(map: Map, show: boolean, cities: LocatedCity[]) {
  if (!show) {
    if (map.getLayer(AREA_COLUMN_LAYER)) map.removeLayer(AREA_COLUMN_LAYER);
    if (map.getSource(SOURCE)) map.removeSource(SOURCE);
    return;
  }
  const features: GeoJSON.Feature<GeoJSON.Polygon>[] = cities.flatMap(city =>
    city.area != null && Number.isFinite(city.area) && city.area > 0 ? [{
      type: "Feature", geometry: footing(city.lon, city.lat), properties: { ...city, areaKm2: city.area },
    }] : [],
  );
  const data: GeoJSON.FeatureCollection = { type: "FeatureCollection", features };
  const existing = map.getSource(SOURCE) as GeoJSONSource | undefined;
  if (existing) existing.setData(data);
  else map.addSource(SOURCE, { type: "geojson", data });
  if (map.getLayer(AREA_COLUMN_LAYER)) return;
  const perArea = (ratio: number): ExpressionSpecification => ["*", ["number", ["get", "areaKm2"]], ratio];
  map.addLayer({
    id: AREA_COLUMN_LAYER, type: "fill-extrusion", source: SOURCE, maxzoom: 8.5,
    paint: {
      "fill-extrusion-color": "#476c76",
      "fill-extrusion-base": 0,
      "fill-extrusion-height": ["interpolate", ["exponential", 0.68], ["zoom"],
        2, perArea(50000), 4, perArea(23500), 6, perArea(6000), 8.5, perArea(1000)],
      "fill-extrusion-opacity": 0.94,
      "fill-extrusion-vertical-gradient": true,
    },
  }, map.getLayer("oblique-city-labels") ? "oblique-city-labels" : undefined);
}

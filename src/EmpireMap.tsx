import { useEffect, useRef } from "react";
import maplibregl, { Map, MapMouseEvent } from "maplibre-gl";
import {
  EMPEROR_COLORS,
  GROUP_COLORS,
  MAP_BOUNDS,
  MAP_VIEW_BOUNDS,
  asset,
  cityLabel,
  provinceLabel,
} from "./constants";
import type { City, Highlight, MapEvent, ProvinceProps } from "./types";

interface Props {
  provinces: GeoJSON.FeatureCollection<GeoJSON.Geometry, ProvinceProps>;
  roads: GeoJSON.FeatureCollection;
  cities: City[];
  events: MapEvent[];
  year: number;
  highlight: Highlight;
  empGroup: "None" | "Empire" | "Republic";
  onHoverEvent: (event: MapEvent | null, point?: { x: number; y: number }) => void;
  onHoverCity: (city: City | null, point?: { x: number; y: number }) => void;
  onSelectCity: (city: City) => void;
}

export default function EmpireMap({
  provinces,
  roads,
  cities,
  events,
  year,
  highlight,
  empGroup,
  onHoverEvent,
  onHoverCity,
  onSelectCity,
}: Props) {
  const selectCityRef = useRef(onSelectCity);
  selectCityRef.current = onSelectCity;
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: ref.current,
      style: "https://tiles.openfreemap.org/styles/positron",
      bounds: MAP_VIEW_BOUNDS,
      fitBoundsOptions: { padding: 0 },
      attributionControl: false,
    });
    mapRef.current = map;
    const fit = () => {
      map.resize();
      map.fitBounds(MAP_VIEW_BOUNDS, { padding: 0, duration: 0 });
    };
    map.on("load", () => {
      for (const layer of map.getStyle().layers ?? []) {
        const id = layer.id;
        if (
          layer.type === "symbol" ||
          id.startsWith("boundary") ||
          id.startsWith("highway") ||
          id.startsWith("road") ||
          id.startsWith("railway") ||
          id.startsWith("tunnel") ||
          id.startsWith("aeroway") ||
          id === "building" ||
          id === "park" ||
          id.startsWith("landuse") ||
          id.startsWith("landcover") ||
          id === "waterway"
        ) {
          map.setLayoutProperty(id, "visibility", "none");
        }
      }
      if (map.getLayer("background")) {
        map.setPaintProperty("background", "background-color", "#f4f4f4");
      }
      if (map.getLayer("water")) {
        map.setPaintProperty("water", "fill-color", "#dce5e4");
      }
      fit();
    });
    const ro = new ResizeObserver(() => {
      map.resize();
      map.fitBounds(MAP_VIEW_BOUNDS, { padding: 0, duration: 0 });
    });
    ro.observe(ref.current);
    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const apply = () => {
      const visible = provinces.features.filter((f) => {
        const cy = f.properties.cleanYear;
        return cy != null && cy <= year;
      });
      const provinceFc: GeoJSON.FeatureCollection = {
        type: "FeatureCollection",
        features: visible.map((f) => ({
          ...f,
          properties: {
            ...f.properties,
            color: EMPEROR_COLORS[f.properties.emperor ?? ""] ?? "#cccccc",
            groupColor:
              f.properties.group === "Empire"
                ? GROUP_COLORS.Empire
                : GROUP_COLORS.Republic,
            label: provinceLabel(f.properties.name),
            dim: isDimProvince(f.properties, highlight),
          },
        })),
      };

      upsertSource(map, "provinces", provinceFc);
      upsertSource(map, "roads", roads);

      const roadDim = highlight.roadClass;
      const provinceOpacity: maplibregl.ExpressionSpecification = [
        "case", ["get", "dim"], roadDim ? 0.09 : 0.28, roadDim ? 0.15 : 0.81,
      ];
      if (!map.getLayer("province-fill")) {
        map.addLayer({
          id: "province-fill",
          type: "fill",
          source: "provinces",
          paint: {
            "fill-color": ["get", "color"],
            "fill-opacity": provinceOpacity,
          },
        });
        map.addLayer({
          id: "province-line",
          type: "line",
          source: "provinces",
          paint: { "line-color": "#ffffff", "line-width": 1 },
        });
        map.addLayer({
          id: "group-fill",
          type: "fill",
          source: "provinces",
          paint: {
            "fill-color": ["get", "groupColor"],
            "fill-opacity": 0.55,
          },
          layout: { visibility: "none" },
        });
        map.addLayer({
          id: "minor-roads",
          type: "line",
          source: "roads",
          filter: ["==", ["get", "class"], "Minor Road"],
          paint: {
            "line-color": "#333333",
            "line-width": 0.8,
            "line-opacity": 0.31,
          },
        });
        map.addLayer({
          id: "major-roads",
          type: "line",
          source: "roads",
          filter: ["==", ["get", "class"], "Major Road"],
          paint: {
            "line-color": "#333333",
            "line-width": 1.35,
            "line-opacity": 0.63,
          },
        });
        map.addLayer({
          id: "province-label",
          type: "symbol",
          source: "provinces",
          filter: [
            "!",
            [
              "in",
              ["get", "name"],
              ["literal", ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"]],
            ],
          ],
          layout: {
            "text-field": ["get", "label"],
            "text-size": 10,
            "text-font": ["Noto Sans Bold"],
            "text-allow-overlap": true,
            "text-ignore-placement": true,
            "text-padding": 1,
            "text-max-width": 8,
          },
          paint: {
            "text-color": "#ffffff",
            "text-halo-color": "rgba(55,48,44,0.42)",
            "text-halo-width": 1.05,
          },
        });
        map.addLayer({
          id: "legion-label",
          type: "symbol",
          source: "provinces",
          filter: ["<=", ["length", ["get", "name"]], 4],
          layout: {
            "text-field": ["get", "name"],
            "text-size": 12,
            "text-font": ["Noto Sans Bold"],
            "text-allow-overlap": true,
            "text-ignore-placement": true,
          },
          paint: {
            "text-color": "#ffffff",
            "text-halo-color": "rgba(40,48,52,0.35)",
            "text-halo-width": 0.8,
          },
        });
      } else {
        (map.getSource("provinces") as maplibregl.GeoJSONSource).setData(provinceFc);
      }

      const showGroup = empGroup !== "None";
      map.setLayoutProperty("group-fill", "visibility", showGroup ? "visible" : "none");
      if (showGroup) {
        map.setFilter("group-fill", ["==", ["get", "group"], empGroup]);
      }

      map.setPaintProperty("province-fill", "fill-opacity", provinceOpacity);
      map.setPaintProperty(
        "major-roads",
        "line-opacity",
        roadDim && roadDim !== "Major Road" ? 0.08 : 0.63,
      );
      map.setPaintProperty(
        "minor-roads",
        "line-opacity",
        roadDim && roadDim !== "Minor Road" ? 0.06 : 0.31,
      );

      const cityFc: GeoJSON.FeatureCollection = {
        type: "FeatureCollection",
        features: cities
          .filter(
            (c) =>
              c.lon != null &&
              c.lat != null &&
              c.lon > MAP_BOUNDS.minLon &&
              c.lon < MAP_BOUNDS.maxLon &&
              c.lat > MAP_BOUNDS.minLat &&
              c.lat < MAP_BOUNDS.maxLat &&
              (c.startDate == null || c.startDate <= year) &&
              (c.endDate == null || year < c.endDate),
          )
          .map((c) => ({
            type: "Feature",
            properties: {
              ...c,
              label:
                c.ancient === "Roma" || c.ancient.includes("Dummy")
                  ? ""
                  : cityLabel(c.ancient),
              roma: c.ancient === "Roma" ? 1 : 0,
            },
            geometry: { type: "Point", coordinates: [c.lon!, c.lat!] },
          })),
      };
      upsertSource(map, "cities", cityFc);
      if (!map.getLayer("cities")) {
        map.addLayer({
          id: "cities",
          type: "circle",
          source: "cities",
          paint: {
            "circle-color": [
              "case",
              ["==", ["get", "roma"], 1],
              "rgba(0,0,0,0)",
              "#323a48",
            ],
            "circle-radius": [
              "interpolate",
              ["linear"],
              ["coalesce", ["get", "area"], 20],
              0,
              2.6,
              1.25,
              3.5,
              5,
              8.2,
              9.72,
              10,
              15,
              14.2,
              17.83,
              15.2,
            ],
            "circle-stroke-color": "#d4d4d4",
            "circle-stroke-width": 0.6,
          },
        });
        map.addLayer({
          id: "city-labels",
          type: "symbol",
          source: "cities",
          layout: {
            "text-field": ["get", "label"],
            "text-size": 10,
            "text-offset": [0, 0.85],
            "text-font": ["Noto Sans Bold"],
            "text-allow-overlap": false,
            "text-padding": 12,
            "text-optional": true,
            "text-max-width": 7,
            "symbol-sort-key": ["-", 0, ["coalesce", ["get", "area"], 0]],
          },
          paint: {
            "text-color": "#333333",
            "text-halo-color": "rgba(255,255,255,0.88)",
            "text-halo-width": 1.15,
          },
        });
      } else {
        (map.getSource("cities") as maplibregl.GeoJSONSource).setData(cityFc);
      }

      const eventFc: GeoJSON.FeatureCollection = {
        type: "FeatureCollection",
        features: events
          .filter((e) => e.lat != null && e.lon != null)
          .filter((e) => e.eventYear == null || year >= e.eventYear)
          .map((e) => ({
            type: "Feature",
            properties: { ...e },
            geometry: { type: "Point", coordinates: [e.lon!, e.lat!] },
          })),
      };
      upsertSource(map, "events", eventFc);
      if (!map.getLayer("roma-label")) {
        const addRoma = () => {
          if (map.getLayer("roma-label")) return;
          map.addLayer({
            id: "roma-coin",
            type: "symbol",
            source: "cities",
            filter: ["==", ["get", "ancient"], "Roma"],
            layout: {
              "icon-image": "roma-coin",
              "icon-size": 0.15,
              "icon-offset": [0, 0],
              "icon-allow-overlap": true,
              "icon-ignore-placement": true,
            },
          });
          map.addLayer({
            id: "roma-label",
            type: "symbol",
            source: "cities",
            filter: ["==", ["get", "ancient"], "Roma"],
            layout: {
              "text-field": "Roma",
              "text-size": 14,
              "text-offset": [0, 1.35],
              "text-font": ["Noto Sans Bold"],
              "text-allow-overlap": true,
            },
            paint: { "text-color": "#7c332c" },
          });
        };
        if (map.hasImage("roma-coin")) addRoma();
        else {
          void map.loadImage(asset("images/coins/rome.png")).then((img) => {
            if (!map.hasImage("roma-coin")) map.addImage("roma-coin", img.data);
            addRoma();
          });
        }
      }

      if (!map.getLayer("events")) {
        map.addLayer({
          id: "events",
          type: "circle",
          source: "events",
          paint: {
            "circle-color": "#e15759",
            "circle-radius": 5,
            "circle-stroke-color": "#fff",
            "circle-stroke-width": 1.5,
          },
        });
      } else {
        (map.getSource("events") as maplibregl.GeoJSONSource).setData(eventFc);
      }

    };

    // GeoJSON can be loading even when its existing style layers can be updated.
    if (map.getLayer("province-fill") || map.isStyleLoaded()) apply();
    else map.once("load", apply);
    return () => { map.off("load", apply); };
  }, [provinces, roads, cities, events, year, highlight, empGroup]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const onMove = (e: MapMouseEvent) => {
      const hits = map.queryRenderedFeatures(e.point, {
        layers: ["events", "cities"].filter((id) => map.getLayer(id)),
      });
      const canvas = map.getCanvas().getBoundingClientRect();
      const point = { x: canvas.left + e.point.x, y: canvas.top + e.point.y };
      const ev = hits.find((h) => h.layer.id === "events");
      if (ev) {
        onHoverEvent(ev.properties as unknown as MapEvent, point);
        onHoverCity(null);
        return;
      }
      const city = hits.find((h) => h.layer.id === "cities");
      if (city) {
        onHoverCity(city.properties as unknown as City, point);
        onHoverEvent(null);
        return;
      }
      onHoverEvent(null);
      onHoverCity(null);
    };
    const onClick = (e: MapMouseEvent) => {
      const hits = map.queryRenderedFeatures(e.point, {
        layers: ["cities"].filter((id) => map.getLayer(id)),
      });
      if (!hits.length) return;
      let best = hits[0];
      let bestDist = Infinity;
      for (const hit of hits) {
        const geom = hit.geometry;
        if (geom.type !== "Point") continue;
        const projected = map.project(geom.coordinates as [number, number]);
        const dist = (projected.x - e.point.x) ** 2 + (projected.y - e.point.y) ** 2;
        if (dist < bestDist) {
          bestDist = dist;
          best = hit;
        }
      }
      onHoverCity(null);
      selectCityRef.current(best.properties as unknown as City);
    };
    map.on("mousemove", onMove);
    map.on("click", onClick);
    map.on("mouseenter", "cities", () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", "cities", () => {
      map.getCanvas().style.cursor = "";
    });
    return () => {
      map.off("mousemove", onMove);
      map.off("click", onClick);
    };
  }, [onHoverCity, onHoverEvent]);

  return <div className="map-canvas" ref={ref} />;
}

function upsertSource(map: Map, id: string, data: GeoJSON.GeoJSON) {
  const src = map.getSource(id) as maplibregl.GeoJSONSource | undefined;
  if (src) src.setData(data);
  else map.addSource(id, { type: "geojson", data });
}

function isDimProvince(p: ProvinceProps, h: Highlight): boolean {
  if (h.emperor && p.emperor !== h.emperor) return true;
  if (h.group && p.group !== h.group) return true;
  return false;
}

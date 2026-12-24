import { useEffect, useRef } from "react";
import maplibregl, { Map, MapMouseEvent } from "maplibre-gl";
import {
  EMPEROR_COLORS,
  GROUP_COLORS,
  MAP_BOUNDS,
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
  roadParam: string;
  onHoverEvent: (event: MapEvent | null, point?: { x: number; y: number }) => void;
  onHoverCity: (city: City | null, point?: { x: number; y: number }) => void;
}

export default function EmpireMap({
  provinces,
  roads,
  cities,
  events,
  year,
  highlight,
  empGroup,
  roadParam,
  onHoverEvent,
  onHoverCity,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: ref.current,
      style: "https://tiles.openfreemap.org/styles/positron",
      bounds: [
        [-10.5, 23.5],
        [48.5, 56.2],
      ],
      fitBoundsOptions: { padding: 8 },
      attributionControl: { compact: true },
    });
    mapRef.current = map;
    const fit = () => {
      map.resize();
      map.fitBounds(
        [
          [-10.5, 23.5],
          [48.5, 56.2],
        ],
        { padding: 8, duration: 0 },
      );
    };
    map.on("load", () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (
          layer.type === "symbol" &&
          !layer.id.startsWith("province-") &&
          !layer.id.startsWith("city-")
        ) {
          map.setLayoutProperty(layer.id, "visibility", "none");
        }
      }
      fit();
    });
    const ro = new ResizeObserver(() => {
      map.resize();
      map.fitBounds(
        [
          [-10.5, 23.5],
          [48.5, 56.2],
        ],
        { padding: 8, duration: 0 },
      );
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

      if (!map.getLayer("province-fill")) {
        map.addLayer({
          id: "province-fill",
          type: "fill",
          source: "provinces",
          paint: {
            "fill-color": ["get", "color"],
              "fill-opacity": [
              "case",
              ["get", "dim"],
              0.22,
              0.82,
            ],
          },
        });
        map.addLayer({
          id: "province-line",
          type: "line",
          source: "provinces",
          paint: { "line-color": "#e8e7e0", "line-width": 0.8 },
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
            "line-width": 0.6,
            "line-opacity": 0.28,
          },
        });
        map.addLayer({
          id: "major-roads",
          type: "line",
          source: "roads",
          filter: ["==", ["get", "class"], "Major Road"],
          paint: {
            "line-color": "#333333",
            "line-width": 1.4,
            "line-opacity": 0.55,
          },
        });
        map.addLayer({
          id: "province-label",
          type: "symbol",
          source: "provinces",
          layout: {
            "text-field": ["get", "label"],
            "text-size": 10,
            "text-font": ["Noto Sans Bold"],
            "text-allow-overlap": false,
          },
          paint: {
            "text-color": "#ffffff",
            "text-halo-color": "rgba(0,0,0,0.25)",
            "text-halo-width": 0.6,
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

      const roadDim = highlight.roadClass;
      map.setPaintProperty(
        "major-roads",
        "line-opacity",
        roadDim && roadDim !== "Major Road" ? 0.08 : 0.55,
      );
      map.setPaintProperty(
        "minor-roads",
        "line-opacity",
        roadDim && roadDim !== "Minor Road" ? 0.06 : 0.28,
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
              c.lat < MAP_BOUNDS.maxLat,
          )
          .map((c) => ({
            type: "Feature",
            properties: {
              ...c,
              label: (c.area ?? 0) >= 140 ? c.ancient : "",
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
              2,
              500,
              4,
              1000,
              6,
              1783,
              9,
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
            "text-offset": [0, 0.9],
            "text-font": ["Noto Sans Regular"],
          },
          paint: { "text-color": "#222" },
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
        map.addLayer({
          id: "roma-label",
          type: "symbol",
          source: "cities",
          filter: ["==", ["get", "ancient"], "Roma"],
          layout: {
            "text-field": "Roma",
            "text-size": 16,
            "text-offset": [0, 1.1],
            "text-font": ["Noto Sans Bold"],
            "text-allow-overlap": true,
          },
          paint: { "text-color": "#7c332c" },
        });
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

      if (roadParam === "Road") {
        map.setPaintProperty("province-fill", "fill-opacity", 0.15);
      }
    };

    if (map.isStyleLoaded()) apply();
    else map.once("load", apply);
  }, [provinces, roads, cities, events, year, highlight, empGroup, roadParam]);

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
    map.on("mousemove", onMove);
    return () => {
      map.off("mousemove", onMove);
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

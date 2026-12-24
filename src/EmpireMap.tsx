import { useEffect, useRef } from "react";
import maplibregl, { Map, MapMouseEvent } from "maplibre-gl";
import {
  EMPEROR_COLORS,
  GROUP_COLORS,
  MAP_BOUNDS,
  asset,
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
        [-7.8, 29.8],
        [42.2, 53.35],
      ],
      fitBoundsOptions: { padding: 4 },
      attributionControl: false,
    });
    mapRef.current = map;
    const fit = () => {
      map.resize();
      map.fitBounds(
        [
          [-7.8, 29.8],
          [42.2, 53.35],
        ],
        { padding: 4, duration: 0 },
      );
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
      map.fitBounds(
        [
          [-7.8, 29.8],
          [42.2, 53.35],
        ],
        { padding: 4, duration: 0 },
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
              0.28,
              0.96,
            ],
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
            "line-color": "#3a3a3a",
            "line-width": 1.05,
            "line-opacity": 0.55,
          },
        });
        map.addLayer({
          id: "major-roads",
          type: "line",
          source: "roads",
          filter: ["==", ["get", "class"], "Major Road"],
          paint: {
            "line-color": "#2b2b2b",
            "line-width": 1.9,
            "line-opacity": 0.78,
          },
        });
        map.addLayer({
          id: "province-label",
          type: "symbol",
          source: "provinces",
          filter: [">", ["length", ["get", "name"]], 4],
          layout: {
            "text-field": ["get", "label"],
            "text-size": 13,
            "text-font": ["Noto Sans Bold"],
            "text-allow-overlap": true,
            "text-ignore-placement": true,
            "text-padding": 1,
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

      const roadDim = highlight.roadClass;
      map.setPaintProperty(
        "major-roads",
        "line-opacity",
        roadDim && roadDim !== "Major Road" ? 0.08 : 0.78,
      );
      map.setPaintProperty(
        "minor-roads",
        "line-opacity",
        roadDim && roadDim !== "Minor Road" ? 0.06 : 0.55,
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
              label:
                c.ancient === "Roma" ? "" : (c.area ?? 0) >= 90 ? c.ancient : "",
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
              "#2a3344",
            ],
            "circle-radius": [
              "interpolate",
              ["linear"],
              ["coalesce", ["get", "area"], 20],
              0,
              3.8,
              500,
              6.6,
              1000,
              9.4,
              1783,
              13,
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
            "text-size": 11,
            "text-offset": [0, 0.9],
            "text-font": ["Noto Sans Regular"],
            "text-allow-overlap": false,
            "text-padding": 1,
          },
          paint: {
            "text-color": "#3a3a3a",
            "text-halo-color": "rgba(255,255,255,0.75)",
            "text-halo-width": 1,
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
              "icon-size": 0.17,
              "icon-offset": [0, -36],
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
              "text-size": 16,
              "text-offset": [0, 1.15],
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

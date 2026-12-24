import { useEffect, useRef, useState } from "react";
import maplibregl, { Map, MapMouseEvent } from "maplibre-gl";
import CityPanel from "./CityPanel";
import type { CityScene } from "./city3d";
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

const CITY3D_ZOOM = 13.3;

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
  const [scene, setScene] = useState<CityScene | null>(null);
  const [sceneStatus, setSceneStatus] = useState("");
  const hoverRefs = useRef({ onHoverCity, onHoverEvent });
  hoverRefs.current = { onHoverCity, onHoverEvent };
  const cityFilter = useRef({ cities, year });
  cityFilter.current = { cities, year };
  const refreshScene = useRef<() => void>(() => {});
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);

  function goToOverview() {
    mapRef.current?.fitBounds(MAP_VIEW_BOUNDS, { padding: 0, duration: 500, pitch: 0, bearing: 0 });
  }

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: ref.current,
      style: "https://tiles.openfreemap.org/styles/positron",
      bounds: MAP_VIEW_BOUNDS,
      fitBoundsOptions: { padding: 0 },
      attributionControl: false,
      maxPitch: 65,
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
      if (map.getZoom() < CITY3D_ZOOM) map.fitBounds(MAP_VIEW_BOUNDS, { padding: 0, duration: 0 });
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
    let alive = true;
    let requestedCity: string | undefined;
    let activeScene: CityScene | null = null;
    let request = 0;
    let layers: typeof import("./city3d") | undefined;
    const originalVisibility = new globalThis.Map<string, "visible" | "none">();

    function restoreOverview() {
      if (!activeScene || !layers) return;
      layers.removeSceneLayers(map!);
      for (const [id, visibility] of originalVisibility) {
        if (map!.getLayer(id)) map!.setLayoutProperty(id, "visibility", visibility);
      }
      originalVisibility.clear();
      activeScene = null;
      setScene(null);
      // Wheel gestures can interrupt a camera animation and leave the flat map pitched.
      if (map!.getPitch() || map!.getBearing()) map!.jumpTo({ pitch: 0, bearing: 0 });
    }

    const update = async () => {
      if (!alive) return;
      const center = map.getCenter();
      const current = cityFilter.current;
      let closest: City | undefined;
      let distance = Infinity;
      if (map.getZoom() >= CITY3D_ZOOM) {
        const viewport = map.getBounds();
        for (const city of current.cities) {
          if (city.lon == null || city.lat == null || city.ancient.includes("Dummy") ||
              (city.startDate != null && city.startDate > current.year)) continue;
          const meters = center.distanceTo(new maplibregl.LngLat(city.lon, city.lat));
          const radius = Math.min(3500, Math.max(400, Math.sqrt((city.area ?? 1) * 1e6 / Math.PI) + 450));
          if (meters < distance && (meters <= radius || viewport.contains([city.lon, city.lat]))) {
            closest = city;
            distance = meters;
          }
        }
      }
      if (closest?.ancient === requestedCity) return;
      requestedCity = closest?.ancient;
      const next = ++request;
      if (!closest) {
        restoreOverview();
        setSceneStatus("");
        return;
      }
      try {
        setSceneStatus("Loading 3D city…");
        layers ??= await import("./city3d");
        const data = await layers.loadCityScene(closest.ancient);
        if (!alive || next !== request) return;
        if (!data) {
          restoreOverview();
          setSceneStatus("");
          return;
        }
        const wasActive = Boolean(activeScene);
        if (wasActive) layers.removeSceneLayers(map);
        else for (const layer of map.getStyle().layers ?? []) {
          if ("source" in layer && (layer.source === "provinces" || layer.source === "roads" ||
              layer.source === "cities" || layer.source === "events")) {
            originalVisibility.set(layer.id, (map.getLayoutProperty(layer.id, "visibility") ?? "visible") as "visible" | "none");
            map.setLayoutProperty(layer.id, "visibility", "none");
          }
        }
        activeScene = data;
        layers.addSceneLayers(map, data);
        hoverRefs.current.onHoverCity(null);
        hoverRefs.current.onHoverEvent(null);
        setScene(data);
        setSceneStatus("");
        if (data.kind === "generic") {
          const filterWater = () => {
            if (alive && activeScene === data) layers?.hideSimulatedBuildingsInWater(map, data);
          };
          map.once("idle", filterWater);
        }
        if (!wasActive && map.getPitch() < 35) map.easeTo({ pitch: 52, duration: 400 });
      } catch {
        if (!alive || next !== request) return;
        restoreOverview();
        setSceneStatus("3D city unavailable");
      }
    };
    const handleMove = () => { void update(); };
    refreshScene.current = handleMove;
    map.on("moveend", handleMove);
    return () => {
      alive = false;
      map.off("moveend", handleMove);
      refreshScene.current = () => {};
    };
  }, []);

  useEffect(() => { refreshScene.current(); }, [cities, year]);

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
              0.81,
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

      const roadDim = highlight.roadClass;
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
              (c.startDate == null || c.startDate <= year),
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
      if (map.getZoom() >= CITY3D_ZOOM) {
        onHoverEvent(null);
        onHoverCity(null);
        return;
      }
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
      const city = best.properties as unknown as City;
      if (city.lon == null || city.lat == null || city.ancient.includes("Dummy")) return;
      onHoverCity(null);
      onHoverEvent(null);
      map.flyTo({ center: [city.lon, city.lat], zoom: 14.5, duration: 950 });
    };
    map.on("mousemove", onMove);
    map.on("click", onClick);
    const onEnterCity = () => { map.getCanvas().style.cursor = "pointer"; };
    const onLeaveCity = () => { map.getCanvas().style.cursor = ""; };
    map.on("mouseenter", "cities", onEnterCity);
    map.on("mouseleave", "cities", onLeaveCity);
    return () => {
      map.off("mousemove", onMove);
      map.off("click", onClick);
      map.off("mouseenter", "cities", onEnterCity);
      map.off("mouseleave", "cities", onLeaveCity);
    };
  }, [onHoverCity, onHoverEvent]);

  return (
    <div className="empire-map">
      <div className="map-canvas" ref={ref} />
      {scene && <CityPanel key={scene.name} scene={scene} onOverview={goToOverview} />}
      {sceneStatus && <div className="city3d-status" role="status">{sceneStatus}</div>}
    </div>
  );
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

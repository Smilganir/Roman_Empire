import { useEffect, useRef, useState } from "react";
import maplibregl, { Map, MapMouseEvent } from "maplibre-gl";
import CityPanel from "./CityPanel";
import { styleCityLandscape, styleCityRoadHighlight } from "./cityMapStyle";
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

const CITY3D_ZOOM = 12.2;
const CITY_CLICK_ZOOM = 14.5;
const CITY_FOCUS_PITCH = 38;
const NEARBY_CITY_METERS = 50_000;

type MappedCity = City & { lon: number; lat: number };

function isMappedCity(city: City, year: number): city is MappedCity {
  const { lon, lat, startDate } = city;
  return lon != null && lat != null &&
    lon > MAP_BOUNDS.minLon && lon < MAP_BOUNDS.maxLon &&
    lat > MAP_BOUNDS.minLat && lat < MAP_BOUNDS.maxLat &&
    (startDate == null || startDate <= year);
}

function cityPoint(city: MappedCity) {
  return new maplibregl.LngLat(city.lon, city.lat);
}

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
  const [scenes, setScenes] = useState<CityScene[]>([]);
  const [regional, setRegional] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [sceneStatus, setSceneStatus] = useState("");
  const groupMode = useRef(empGroup);
  groupMode.current = empGroup;
  const sceneVisible = useRef(false);
  const roadHighlight = useRef(highlight.roadClass);
  roadHighlight.current = highlight.roadClass;
  const hoverRefs = useRef({ onHoverCity, onHoverEvent });
  hoverRefs.current = { onHoverCity, onHoverEvent };
  const plottedCities = useRef<MappedCity[]>([]);
  plottedCities.current = cities.filter((city) => isMappedCity(city, year));
  const focus = useRef<{ name: string; landingZoom?: number } | null>(null);
  const refreshScene = useRef<() => void>(() => {});
  const overviewZoom = useRef<number | undefined>(undefined);
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);

  function goToOverview() {
    focus.current = null;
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
    const updateResetControl = () => {
      const zoom = overviewZoom.current;
      setShowReset(zoom != null && Math.abs(zoom - map.getZoom()) > 0.0001);
    };
    const measureOverview = () => {
      overviewZoom.current = map.cameraForBounds(MAP_VIEW_BOUNDS, { padding: 0, bearing: 0 })?.zoom;
    };
    map.on("zoom", updateResetControl);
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
      measureOverview();
      updateResetControl();
    });
    const ro = new ResizeObserver(() => {
      const previous = overviewZoom.current;
      const atOverview = previous != null && Math.abs(previous - map.getZoom()) < 0.0001;
      map.resize();
      measureOverview();
      if (atOverview) map.fitBounds(MAP_VIEW_BOUNDS, { padding: 0, duration: 0 });
      updateResetControl();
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
    let layers: typeof import("./city3d") | undefined;
    const active = new globalThis.Map<string, CityScene>();
    const pending = new Set<string>();
    const failed = new Set<string>();
    let wanted = new Set<string>();
    const originalVisibility = new globalThis.Map<string, "visible" | "none">();

    function setOverviewLayersHidden(hidden: boolean) {
      if (sceneVisible.current !== hidden) {
        sceneVisible.current = hidden;
        styleCityLandscape(map!, hidden, roadHighlight.current);
      }
      if (hidden) {
        for (const layer of map!.getStyle().layers ?? []) {
          if ("source" in layer && ["provinces", "events"].includes(String(layer.source))) {
            if (!originalVisibility.has(layer.id)) {
              originalVisibility.set(layer.id, (map!.getLayoutProperty(layer.id, "visibility") ?? "visible") as "visible" | "none");
            }
            if (map!.getLayoutProperty(layer.id, "visibility") !== "none") {
              map!.setLayoutProperty(layer.id, "visibility", "none");
            }
          }
        }
      } else if (originalVisibility.size) {
        for (const [id, visibility] of originalVisibility) {
          if (map!.getLayer(id)) {
            const restored = id === "group-fill" ? (groupMode.current === "None" ? "none" : "visible") : visibility;
            map!.setLayoutProperty(id, "visibility", restored);
          }
        }
        originalVisibility.clear();
      }
    }

    function publishScenes() {
      const scenesInView = Array.from(wanted, (name) => active.get(name)).filter((scene): scene is CityScene => Boolean(scene));
      setScenes(scenesInView);
      setRegional(map!.getZoom() < CITY3D_ZOOM);
      setSceneStatus(Array.from(wanted).some((name) => pending.has(name)) ? "Loading 3D buildings…" :
        failed.size ? "Some 3D buildings could not load" : "");
      setOverviewLayersHidden(scenesInView.length > 0);
    }

    function settleCityPitch() {
      if (active.size && !focus.current && map!.getZoom() >= CITY3D_ZOOM && !map!.isMoving() && map!.getPitch() < 35) {
        map!.easeTo({ pitch: 52, duration: 400 });
      }
    }

    async function load(name: string) {
      pending.add(name);
      try {
        layers ??= await import("./city3d");
        const data = await layers.loadCityScene(name);
        if (!alive || !wanted.has(name)) return;
        if (!data) throw new Error("City scene unavailable");
        const first = !active.size;
        layers.addSceneLayers(map!, data);
        active.set(name, data);
        if (data.kind === "generic") map!.once("idle", () => {
          if (alive && active.get(name) === data) layers?.hideSimulatedBuildingsInWater(map!, data);
        });
        if (first) {
          hoverRefs.current.onHoverCity(null);
          hoverRefs.current.onHoverEvent(null);
        }
      } catch {
        if (alive && wanted.has(name)) {
          layers?.removeSceneLayers(map!, name);
          active.delete(name);
          failed.add(name);
        }
      } finally {
        pending.delete(name);
        if (alive) {
          publishScenes();
          settleCityPitch();
        }
      }
    }

    const update = () => {
      if (!alive || !map.getLayer("cities")) return;
      const zoom = map.getZoom();
      const viewport = map.getBounds();
      const center = map.getCenter();
      const selected = plottedCities.current.find((city) => city.ancient === focus.current?.name);
      if (focus.current && (!selected || !viewport.contains(cityPoint(selected)) ||
          (focus.current.landingZoom != null && zoom < Math.min(focus.current.landingZoom - 0.06, CITY3D_ZOOM)))) {
        focus.current = null;
      }
      const deep = zoom >= CITY3D_ZOOM;
      const next = deep || focus.current ? plottedCities.current
        .filter((city) => {
          const point = cityPoint(city);
          if (viewport.contains(point)) return true;
          if (!deep) return false;
          // A city's modeled extent can intersect the viewport even if its marker is offscreen.
          const edge = new maplibregl.LngLat(
            Math.max(viewport.getWest(), Math.min(viewport.getEast(), city.lon)),
            Math.max(viewport.getSouth(), Math.min(viewport.getNorth(), city.lat)),
          );
          const radius = Math.max(700, Math.sqrt((city.area ?? 1) * 1e6 / Math.PI) * 1.25 + 450);
          return point.distanceTo(edge) <= radius;
        })
        .sort((a, b) => a.ancient === focus.current?.name ? -1 : b.ancient === focus.current?.name ? 1 :
          center.distanceTo(cityPoint(a)) - center.distanceTo(cityPoint(b))) : [];
      wanted = new Set(next.map((city) => city.ancient));
      for (const name of failed) if (!wanted.has(name)) failed.delete(name);
      const was3D = active.size > 0;
      for (const name of active.keys()) {
        if (!wanted.has(name)) {
          layers?.removeSceneLayers(map, name);
          active.delete(name);
        }
      }
      for (const name of wanted) if (!active.has(name) && !pending.has(name) && !failed.has(name)) void load(name);
      publishScenes();
      // A wheel gesture can interrupt a camera animation. End at flat north-up on exit.
      if (!wanted.size && (was3D || (!deep && !focus.current)) && !map.isMoving() && (map.getPitch() || map.getBearing())) {
        map.jumpTo({ pitch: 0, bearing: 0 });
      } else {
        // Another wheel event can interrupt the initial tilt. Settle it after the zoom ends.
        settleCityPitch();
      }
    };
    const handleMove = (event: { cityFocus?: string }) => {
      if (focus.current && event.cityFocus === focus.current.name) focus.current.landingZoom = map.getZoom();
      update();
    };
    refreshScene.current = update;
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
      map.setLayoutProperty("group-fill", "visibility", showGroup && !sceneVisible.current ? "visible" : "none");
      if (showGroup) {
        map.setFilter("group-fill", ["==", ["get", "group"], empGroup]);
      }

      const roadDim = highlight.roadClass;
      styleCityRoadHighlight(map, roadDim);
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
        features: plottedCities.current.map((c) => ({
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

    if (map.getSource("cities") || map.isStyleLoaded()) apply();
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
      const city = plottedCities.current.find((entry) => entry.ancient === best.properties?.ancient);
      if (!city) return;
      onHoverCity(null);
      onHoverEvent(null);
      const target = cityPoint(city);
      const closest = plottedCities.current.filter((entry) => entry !== city)
        .map((entry) => ({ point: cityPoint(entry), distance: target.distanceTo(cityPoint(entry)) }))
        .filter(({ distance }) => distance <= NEARBY_CITY_METERS)
        .sort((a, b) => a.distance - b.distance);
      // A much farther second city should not pull the camera away from the clicked city.
      const neighbors = closest.filter(({ distance }) => distance <= Math.max(8_000, (closest[0]?.distance ?? 0) * 1.65)).slice(0, 2);
      map.stop();
      focus.current = { name: city.ancient };
      const options = { duration: 850, pitch: CITY_FOCUS_PITCH, bearing: 0 };
      const event = { cityFocus: city.ancient };
      if (!neighbors.length) {
        map.flyTo({ ...options, center: target, zoom: CITY_CLICK_ZOOM }, event);
        return;
      }
      const radius = Math.max(600, Math.sqrt((city.area ?? 1) * 1e6 / Math.PI) + 350);
      const dLat = radius / 110_540;
      const dLon = radius / (111_320 * Math.cos(city.lat * Math.PI / 180));
      const bounds = new maplibregl.LngLatBounds([city.lon - dLon, city.lat - dLat], [city.lon + dLon, city.lat + dLat]);
      for (const { point } of neighbors) bounds.extend(point);
      const camera = map.cameraForBounds(bounds, { bearing: 0, maxZoom: CITY_CLICK_ZOOM, padding: { top: 65, bottom: 155, left: 46, right: 46 } });
      // cameraForBounds fits a flat rectangle. Leave a little room for the pitched foreground.
      map.flyTo(camera ? { ...camera, ...options, zoom: camera.zoom! - 0.35 } : { ...options, center: target, zoom: CITY_CLICK_ZOOM }, event);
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
      {showReset && <button type="button" className="map-reset" onClick={goToOverview}>Reset map</button>}
      {scenes.length > 0 && <CityPanel key={scenes[0].name} scenes={scenes} compact={regional} />}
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

import { useEffect, useRef, useState } from "react";
import maplibregl, { Map, MapMouseEvent, type LngLatLike } from "maplibre-gl";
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

const CITY3D_ZOOM = 10.4;
const CITY_DETAIL_ZOOM = 12.2;
const PAN_SCAN_MS = 120;
const MAX_CONCURRENT_SCENES = 4;
const MAX_BUFFER_SCENES = 8;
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
  onHoverEvent,
  onHoverCity,
}: Props) {
  const [scenes, setScenes] = useState<CityScene[]>([]);
  const [regional, setRegional] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [active3D, setActive3D] = useState(false);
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
  const overview = useRef<{ center: LngLatLike; zoom: number } | undefined>(undefined);
  const lastRevealedEmperor = useRef<string | null>(null);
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
    const atOverview = () => {
      if (!overview.current || Math.abs(overview.current.zoom - map.getZoom()) > 0.0001) return false;
      if (Math.abs(map.getBearing()) > 0.01 || map.getPitch() > 0.01) return false;
      const center = map.project(overview.current.center);
      const canvas = map.getCanvas();
      return Math.hypot(center.x - canvas.clientWidth / 2, center.y - canvas.clientHeight / 2) < 2;
    };
    const updateResetControl = () => setShowReset(Boolean(overview.current && !atOverview()));
    const measureOverview = () => {
      const camera = map.cameraForBounds(MAP_VIEW_BOUNDS, { padding: 0, bearing: 0 });
      if (!camera?.center || typeof camera.zoom !== "number" || !Number.isFinite(camera.zoom)) return;
      overview.current = { center: camera.center, zoom: camera.zoom };
      // Match the full empire view to the size of this map pane. A global
      // fixed zoom floor would clip the empire on narrower screens.
      map.setMinZoom(camera.zoom);
    };
    map.on("zoom", updateResetControl);
    map.on("moveend", updateResetControl);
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
      map.resize();
      measureOverview();
      map.fitBounds(MAP_VIEW_BOUNDS, { padding: 0, duration: 0 });
      updateResetControl();
    });
    const ro = new ResizeObserver(() => {
      const wasOverview = !overview.current || atOverview();
      map.resize();
      measureOverview();
      if (wasOverview) map.fitBounds(MAP_VIEW_BOUNDS, { padding: 0, duration: 0 });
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
    const mounted = new globalThis.Map<string, CityScene>();
    const prepared = new globalThis.Map<string, CityScene>();
    const pending = new Set<string>();
    const failed = new Set<string>();
    const originalVisibility = new globalThis.Map<string, "visible" | "none">();
    let visible: string[] = [];
    let wanted: string[] = [];
    let keep = new Set<string>();
    let lastPublished: CityScene[] = [];
    let lastScan = 0;
    let mounting: number | undefined;
    let tiltPending = 0;

    function setLandscape(show: boolean) {
      if (sceneVisible.current === show) return;
      sceneVisible.current = show;
      setActive3D(show);
      styleCityLandscape(map!, show, roadHighlight.current);
      if (show) {
        for (const layer of map!.getStyle().layers ?? []) {
          if ("source" in layer && ["provinces", "events"].includes(String(layer.source))) {
            const visibility = (map!.getLayoutProperty(layer.id, "visibility") ?? "visible") as "visible" | "none";
            originalVisibility.set(layer.id, visibility);
            if (visibility !== "none") map!.setLayoutProperty(layer.id, "visibility", "none");
          }
        }
        hoverRefs.current.onHoverCity(null);
        hoverRefs.current.onHoverEvent(null);
      } else {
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
      const onScreen = visible.flatMap((name) => {
        const scene = mounted.get(name);
        return scene ? [scene] : [];
      });
      if (onScreen.length !== lastPublished.length || onScreen.some((scene, i) => scene !== lastPublished[i])) {
        lastPublished = onScreen;
        setScenes(onScreen);
      }
      setSceneStatus(visible.some((name) => failed.has(name)) ? "Some 3D buildings could not load" : "");
    }

    function scheduleMount() {
      if (mounting != null || !wanted.some((name) => prepared.has(name))) return;
      const mount = () => {
        mounting = undefined;
        if (!alive || !sceneVisible.current || !layers) return;
        const name = wanted.find((candidate) => prepared.has(candidate));
        if (!name) return;
        const scene = prepared.get(name)!;
        prepared.delete(name);
        try {
          const buildings = scene.kind === "generic" ? layers.simulatedBuildingsOnLand(map!, scene) : scene.buildings;
          const rendered = buildings === scene.buildings ? scene : { ...scene, buildings };
          layers.addSceneLayers(map!, rendered);
          mounted.set(name, scene);
          // If tiles were still coming in, refine once without putting removed blocks back.
          if (scene.kind === "generic" && !map!.isSourceLoaded("openmaptiles")) map!.once("idle", () => {
            if (alive && mounted.get(name) === scene) layers?.refreshSimulatedBuildingsOnLand(map!, rendered);
          });
        } catch {
          layers.removeSceneLayers(map!, name);
          failed.add(name);
        }
        publishScenes();
        scheduleMount();
      };
      // One feature set per idle slice rather than rebuilding all scenes at the end of a drag.
      mounting = typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(mount, { timeout: 220 }) : window.setTimeout(mount, 38);
    }

    async function preload(name: string) {
      pending.add(name);
      try {
        layers ??= await import("./city3d");
        const data = await layers.loadCityScene(name);
        if (!alive || !keep.has(name)) return;
        if (!data) throw new Error("City scene unavailable");
        prepared.set(name, data);
      } catch {
        if (alive && keep.has(name)) failed.add(name);
      } finally {
        pending.delete(name);
        if (alive) {
          publishScenes();
          scheduleMount();
          fillQueue();
        }
      }
    }

    function fillQueue() {
      for (const name of wanted) {
        if (pending.size >= MAX_CONCURRENT_SCENES) break;
        if (!mounted.has(name) && !prepared.has(name) && !pending.has(name) && !failed.has(name)) void preload(name);
      }
    }

    const update = (finished = true) => {
      if (!alive || !map.getLayer("cities")) return;
      const zoom = map.getZoom();
      const clickZoom = focus.current?.landingZoom;
      if (clickZoom != null && zoom < Math.min(clickZoom - 0.07, CITY3D_ZOOM - 0.07)) focus.current = null;
      // A small zoom guard band prevents flicker near the entry point. City visibility
      // does not control the mode, so panning into empty space leaves the camera alone.
      const close = zoom >= CITY3D_ZOOM || (sceneVisible.current && zoom >= CITY3D_ZOOM - 0.07);
      const use3D = close || focus.current?.landingZoom != null;
      setRegional(zoom < CITY_DETAIL_ZOOM);
      if (sceneVisible.current !== use3D) {
        const target = zoom < CITY_DETAIL_ZOOM ? CITY_FOCUS_PITCH : 52;
        tiltPending = use3D && focus.current?.landingZoom == null && map.getPitch() < 35 ? target : 0;
        setLandscape(use3D);
      }
      if (finished && !map.isMoving()) {
        if (!use3D && (map.getPitch() || map.getBearing())) {
          map.jumpTo({ pitch: 0, bearing: 0 });
          return;
        }
        if (use3D && tiltPending) {
          if (map.getPitch() >= Math.min(tiltPending - 0.01, 35)) tiltPending = 0;
          else map.easeTo({ pitch: tiltPending, duration: 350 });
        }
      }

      if (use3D) {
        const bounds = map.getBounds();
        const west = bounds.getWest(), east = bounds.getEast(), south = bounds.getSouth(), north = bounds.getNorth();
        const lonSpan = east - west, latSpan = north - south;
        const center = map.getCenter();
        const primary = focus.current?.name ?? lastPublished[0]?.name;
        const nearest = plottedCities.current.flatMap((city) => {
          // Keep a larger rectangle of existing scenes than the rectangle used for new loads.
          const x = Math.max(west - city.lon, 0, city.lon - east);
          const y = Math.max(south - city.lat, 0, city.lat - north);
          if (x > lonSpan * 0.9 + 0.05 || y > latSpan * 0.9 + 0.05) return [];
          const point = cityPoint(city);
          const edge = new maplibregl.LngLat(Math.max(west, Math.min(east, city.lon)), Math.max(south, Math.min(north, city.lat)));
          const radius = Math.max(700, Math.sqrt((city.area ?? 1) * 1e6 / Math.PI) * 1.25 + 450);
          return [{ name: city.ancient, distance: center.distanceTo(point), inView: point.distanceTo(edge) <= radius,
            warm: x <= lonSpan * 0.55 + 0.012 && y <= latSpan * 0.55 + 0.012 }];
        }).sort((a, b) => a.name === primary ? -1 : b.name === primary ? 1 : a.distance - b.distance);
        visible = nearest.filter((city) => city.inView).map((city) => city.name);
        const warm = nearest.filter((city) => city.warm && !city.inView).slice(0, MAX_BUFFER_SCENES).map((city) => city.name);
        wanted = [...visible, ...warm];
        const retained = nearest.filter((city) => mounted.has(city.name) && !city.inView).slice(0, MAX_BUFFER_SCENES * 2).map((city) => city.name);
        keep = new Set([...wanted, ...retained]);
      } else {
        visible = [];
        wanted = [];
        keep = new Set();
      }

      if (finished || !use3D) {
        for (const name of mounted.keys()) {
          if (keep.has(name)) continue;
          layers?.removeSceneLayers(map, name);
          mounted.delete(name);
        }
      }
      for (const name of prepared.keys()) if (!keep.has(name)) prepared.delete(name);
      for (const name of failed) if (!keep.has(name)) failed.delete(name);
      publishScenes();
      scheduleMount();
      fillQueue();
    };
    const handleMove = () => {
      const now = performance.now();
      if (now - lastScan < PAN_SCAN_MS) return;
      lastScan = now;
      // Only warm the next viewport while moving. Camera transitions run after input stops.
      update(false);
    };
    const handleMoveEnd = (event: { cityFocus?: string }) => {
      if (focus.current && event.cityFocus === focus.current.name) focus.current.landingZoom = map.getZoom();
      update();
    };
    refreshScene.current = update;
    map.on("move", handleMove);
    map.on("moveend", handleMoveEnd);
    return () => {
      alive = false;
      map.off("move", handleMove);
      map.off("moveend", handleMoveEnd);
      if (mounting != null) {
        if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(mounting);
        else window.clearTimeout(mounting);
      }
      refreshScene.current = () => {};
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
        features: visible.map((f) => {
          const emperor = f.properties.emperor;
          const selected = Boolean(highlight.emperor && highlight.emperor === emperor);
          const white = Boolean(highlight.emperor && !selected);
          return {
            ...f,
            properties: {
              ...f.properties,
              selected,
              white,
              color: white ? "#ffffff" : EMPEROR_COLORS[emperor ?? ""] ?? "#cccccc",
              groupColor: f.properties.group === "Empire" ? GROUP_COLORS.Empire : GROUP_COLORS.Republic,
              label: provinceLabel(f.properties.name),
              dim: isDimProvince(f.properties, highlight),
            },
          };
        }),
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
            "fill-opacity": 0.81,
          },
        });
        map.addLayer({
          id: "province-line",
          type: "line",
          source: "provinces",
          paint: {
            "line-color": ["case", ["get", "selected"], "#544c44", ["get", "white"], "#d9d5ce", "#ffffff"],
            "line-width": ["case", ["get", "selected"], 1.5, 1],
          },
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
            "text-color": ["case", ["get", "selected"], "#3d332c", ["get", "white"], "#756e64", "#ffffff"],
            "text-opacity": ["case", ["get", "white"], 0.5, 1],
            "text-halo-color": ["case", ["any", ["get", "selected"], ["get", "white"]], "#ffffff", "rgba(55,48,44,0.42)"],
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
            "text-color": ["case", ["get", "selected"], "#3d332c", ["get", "white"], "#756e64", "#ffffff"],
            "text-opacity": ["case", ["get", "white"], 0.5, 1],
            "text-halo-color": ["case", ["any", ["get", "selected"], ["get", "white"]], "#ffffff", "rgba(40,48,52,0.35)"],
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

      // Derive every opacity from the current selection. Clearing Roads must not
      // leave the base map in the reduced-opacity style from the previous click.
      map.setPaintProperty("province-fill", "fill-opacity", [
        "case", ["any", ["get", "selected"], ["get", "white"]], 1,
        ["get", "dim"], roadDim ? 0.09 : 0.28,
        roadDim ? 0.15 : 0.81,
      ]);
      refreshScene.current();

      const emperor = highlight.emperor ?? null;
      if (!emperor) lastRevealedEmperor.current = null;
      else if (lastRevealedEmperor.current !== emperor) {
        const holdings = visible.filter((feature) => feature.properties.emperor === emperor);
        if (holdings.length) {
          focus.current = null;
          if (revealEmperor(map, holdings, sceneVisible.current)) lastRevealedEmperor.current = emperor;
        }
      }
    };

    if (map.getSource("cities") || map.isStyleLoaded()) apply();
    else map.once("load", apply);
  }, [provinces, roads, cities, events, year, highlight, empGroup]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const onMove = (e: MapMouseEvent) => {
      if (sceneVisible.current) {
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
    <div className="empire-map" data-buildings-active={active3D}>
      <div className="map-canvas" ref={ref} />
      {showReset && <button type="button" className="map-reset" onClick={goToOverview}>Reset map</button>}
      {scenes.length > 0 && <CityPanel key={scenes[0].name} scenes={scenes} compact={regional} />}
      {sceneStatus && <div className="city3d-status" role="status">{sceneStatus}</div>}
      {active3D && !scenes.length && <a className="map-relief-credit" href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen relief sources</a>}
    </div>
  );
}

function upsertSource(map: Map, id: string, data: GeoJSON.GeoJSON) {
  const src = map.getSource(id) as maplibregl.GeoJSONSource | undefined;
  if (src) src.setData(data);
  else map.addSource(id, { type: "geojson", data });
}

function revealEmperor(
  map: Map,
  holdings: GeoJSON.Feature<GeoJSON.Geometry, ProvinceProps>[],
  in3D: boolean,
): boolean {
  const canvas = map.getCanvas();
  const width = canvas.clientWidth, height = canvas.clientHeight;
  const mobile = window.matchMedia("(max-width: 900px)").matches;
  const bounds = new maplibregl.LngLatBounds();
  let viewportArea = 0;
  let outside = false;
  for (const { geometry } of holdings) {
    const polygons = geometry.type === "Polygon" ? [geometry.coordinates]
      : geometry.type === "MultiPolygon" ? geometry.coordinates : [];
    for (const polygon of polygons) {
      for (const [i, ring] of polygon.entries()) {
        if (ring.length < 3) continue;
        const points: { x: number; y: number }[] = [];
        for (const [lng, lat] of ring) {
          if (!Number.isFinite(lng) || !Number.isFinite(lat)) continue;
          bounds.extend([lng, lat]);
          const point = map.project([lng, lat]);
          if (point.x < 10 || point.x > width - 10 || point.y < 10 || point.y > height - 10) outside = true;
          points.push(point);
        }
        const doubleArea = points.reduce((area, point, j) => {
          const next = points[(j + 1) % points.length];
          return area + point.x * next.y - next.x * point.y;
        }, 0);
        viewportArea += (i === 0 ? 1 : -1) * Math.abs(doubleArea) / 2;
      }
    }
  }
  if (bounds.isEmpty()) return false;
  // A selected fill at overview scale can be covered by labels and roads.
  // Frame the actual source polygons when they would otherwise be hard to find.
  if (in3D || outside || viewportArea < width * height * (mobile ? 0.008 : 0.005)) {
    const padding = mobile ? { top: 72, right: 28, bottom: 52, left: 28 }
      : { top: 100, right: 350, bottom: 185, left: 70 };
    const options = { maxZoom: CITY3D_ZOOM - 0.45, pitch: 0, bearing: 0,
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 480 };
    // For wide holdings, use less padding instead of trying to zoom out
    // past the overview and clipping one end of the selected territory.
    for (const margin of [padding, 18, 0]) {
      const fit = map.cameraForBounds(bounds, { ...options, padding: margin });
      if (typeof fit?.zoom === "number" && (fit.zoom >= map.getMinZoom() - 0.0001 || margin === 0)) {
        map.fitBounds(bounds, { ...options, padding: margin });
        break;
      }
    }
  }
  if (mobile) {
    const rect = canvas.getBoundingClientRect();
    const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(0, rect.top));
    if (visibleHeight < rect.height * 0.6) {
      map.getContainer().scrollIntoView({
        block: "nearest",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  }
  return true;
}

function isDimProvince(p: ProvinceProps, h: Highlight): boolean {
  if (h.emperor && p.emperor !== h.emperor) return true;
  if (h.group && p.group !== h.group) return true;
  return false;
}

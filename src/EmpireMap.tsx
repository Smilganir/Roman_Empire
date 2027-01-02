import { CENTRAL_MONUMENTS } from "./centralMonuments";
import type { EventTipTrigger, MapTipPoint } from "./useMapTip";
import CityCatalogue, { CityCatalogueMobile, cityCatalogueName } from "./CityCatalogue";
import { useEffect, useRef, useState } from "react";
import maplibregl, { Map, MapMouseEvent, type LngLatLike } from "maplibre-gl";
import { CITY_MONUMENTS, CITY_MONUMENT_NAMES, showMonumentAtYear } from "./cityMonuments";
import { frameObliqueEmpire, setObliqueCityGroups, showObliqueRelief, styleObliqueMapDetails, styleOverviewRoads, styleReliefAcrossTerritory } from "./empireOblique";
import { boundaryFocusCamera, cityFocusCamera } from "./cityFocus";
import { CENTRAL_CITIES, CITY_PILOTS, centralCityStory } from "./centralCities";
import type { CameraOptions, FilterSpecification } from "maplibre-gl";
import { styleCityLandscape, styleCityRoadHighlight, styleModernGeography, setCityTerrain, syncCityMassingTerrain, refreshCityMassing, CITY_TERRAIN_EXAGGERATION, CITY_TERRAIN_MAX_OFFSET } from "./cityMapStyle";
import type { AqueductProperties, CityScene } from "./city3d";
import { AQUEDUCT_COLOR, AQUEDUCT_FILE, aqueductDetails, addEmpireAqueducts, empireAqueductHits, loadEmpireAqueducts, updateEmpireAqueducts, type EmpireAqueducts } from "./empireAqueducts";
import { EMPEROR_COLORS, EVENT_MARKER, GROUP_COLORS, MAP_BOUNDS, MAP_VIEW_BOUNDS, ROAD_BASE_OPACITY, ROAD_FLAT_WIDTH, ROAD_INK, ROAD_KERB, ROAD_STONE, asset, cityLabel, isDatedBy, isTerritoryVisible, provinceLabel, territoryDisplayGroup } from "./constants";
import type { City, Highlight, MapEvent, ProvinceProps } from "./types";
import { LATE_GAP_LAYER, territoryHatch, updateTerritoryHatches, type LateGap, type LateGapProperties } from "./territoryHatch";
import { geometryArea, labelAnchor } from "./labelAnchors";
import EventAnimation, { eventAnimationKind } from "./eventAnimations";

// Load timings for the city scene, kept in memory so a slow city can be profiled
// from the page itself: window.__cityTimings[name] = { select, load, mount, ready }.
type CityTiming = { select?: number; load?: number; mount?: number; ready?: number; buildings?: number; bytes?: number };
const cityTimings: Record<string, CityTiming> = {};
if (typeof window !== "undefined") (window as unknown as { __cityTimings: Record<string, CityTiming> }).__cityTimings = cityTimings;
function timing(name: string): CityTiming {
  return (cityTimings[name] ??= {});
}

const MOBILE_MAP_QUERY = "(max-width: 900px), (max-width: 1000px) and (max-height: 500px) and (orientation: landscape) and (pointer: coarse)";
const LANDSCAPE_CAMERA_QUERY = "(max-width: 1000px) and (max-height: 500px) and (orientation: landscape) and (pointer: coarse)";
const PORTRAIT_CAMERA_QUERY = "(max-width: 600px) and (orientation: portrait) and (pointer: coarse)";
// Calibrated to the supplied reference framing at a 412 × 482 map pane.
// Keep that part of the Mediterranean in frame even on shorter phones.
const PORTRAIT_CAMERA = { center: [20.87, 38.32] as LngLatLike, zoom: 3.75, width: 412, height: 482 };
// Landscape's compact pane can crop vertically; preserve the full Iberia-to-Armenia width.
const LANDSCAPE_CAMERA = { center: [14.56, 38.65] as LngLatLike, zoom: 3.10, width: 854, height: 180 };
// Desktop uses a fixed drawing pane, scaled by the page. The reference frames
// Roman Britain and Elephantine together, with both sides of the empire visible.
const DESKTOP_CAMERA = { center: [16.73, 40.17] as LngLatLike, zoom: 4.00, width: 1330, height: 976 };
const CITY3D_ZOOM = 10.4;
// The excavated heart of Pompeii, used to place the site tag on screen.
const POMPEII_SITE: [number, number] = [14.4886, 40.7510];
const PAN_SCAN_MS = 120;
const MAX_CONCURRENT_SCENES = 4;
const MAX_BUFFER_SCENES = 8;
const CITY_FOCUS_PITCH = 53;
const CITY_PILOT_FLOOR = CITY3D_ZOOM - 0.1;
// MapLibre's public setter merges keys instead of clearing them. An omitted original
// style value means the documented default, so restore those keys explicitly.
const MAP_DEFAULT_LIGHT = { anchor: "viewport", position: [1.15, 210, 30], color: "#ffffff", intensity: 0.5 } satisfies ReturnType<Map["getLight"]>;
const CITY_HIT_LAYERS = ["cities", "city-labels", "roma-coin", "roma-label", "oblique-city-points", "oblique-city-labels"];
const EVENT_PULSE_SESSION = "roman-empire.seen-map-events.v1";

function overviewFitPadding(container: HTMLElement) {
  // The desktop canvas also paints the old toolbar lane, but fitting below it
  // keeps the original map scale and the rest of the map in the same place.
  const top = Number.parseFloat(getComputedStyle(container).getPropertyValue("--map-toolbar-lane")) || 0;
  return { top, right: 0, bottom: 0, left: 0 };
}
function readSeenEvents(): Set<string> {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(EVENT_PULSE_SESSION) ?? "[]");
    return new Set(Array.isArray(saved) ? saved.filter((id): id is string => typeof id === "string") : []);
  } catch { return new Set(); }
}

const IBERIA_NOTE = "Rome conquered Iberia in stages from 206 to 19 BC, mostly under the Republic. Augustus finished the conquest in the north.";

const NO_CONQUEROR_NOTE = "Roman territory. The annexation date or who took control is uncertain.";
const PITYUSES_NOTE = "Ibiza was a treaty city before becoming a Roman municipality under the Flavians. Early hatching does not claim direct administration or date its start.";

function addWaterWaves(map: Map) {
  const water = map.getStyle().layers.find(layer => layer.id === "water");
  if (water?.type !== "fill") return;
  // A 96 px repeat fits seven whole waves, halfway between the two previews.
  const tileSize = 96;
  const pixelRatio = 2;
  const rasterSize = tileSize * pixelRatio;
  const rows = 28;
  const periods = 7;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = rasterSize;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(pixelRatio, pixelRatio);
  ctx.strokeStyle = "rgba(138, 148, 150, 0.54)";
  ctx.lineWidth = 0.475;
  for (let row = 0; row < rows; row++) {
    const baseline = tileSize / rows * (row + 0.5);
    ctx.beginPath();
    // Trace past both edges so repeated tiles join without visible caps.
    for (let sample = -pixelRatio; sample <= rasterSize + pixelRatio; sample++) {
      const x = sample / pixelRatio;
      const y = baseline + 0.96 * Math.sin(2 * Math.PI * periods * x / tileSize);
      if (sample === -pixelRatio) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const image = "roman-water-wave-tile";
  map.addImage(image, ctx.getImageData(0, 0, rasterSize, rasterSize), { pixelRatio });
  map.addLayer({
    id: "water-waves", type: "fill", source: water.source,
    "source-layer": water["source-layer"], filter: water.filter,
    // The wave tile repeats in screen space, so at the empire overview it reads as
    // pale diagonal bands across the sea. It fades in only once the water is close
    // enough for the waves to be waves.
    paint: { "fill-pattern": image, "fill-opacity": ["interpolate", ["linear"], ["zoom"], 6.2, 0, 8.6, 0.5] },
  }, map.getLayer("waterway") ? "waterway" : undefined);
}

const EVENT_PIN_OUTLINE = "M9 23 C7.6 21.3 1.7 14 1.7 9.1 A7.3 7.3 0 0 1 16.3 9.1 C16.3 14 10.4 21.3 9 23 Z";
function groupedEventPin() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 18 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  for (const [fill,stroke,width] of [["none","#fff8f1","2.6"],[EVENT_MARKER.fill,EVENT_MARKER.edge,"1.15"]]) {
    const outline = document.createElementNS(svg.namespaceURI, "path");
    for (const [key,value] of Object.entries({d:EVENT_PIN_OUTLINE,fill,stroke,"stroke-width":width,"stroke-linejoin":"round"})) outline.setAttribute(key,value);
    svg.append(outline);
  }
  const dot = document.createElementNS(svg.namespaceURI, "circle");
  for (const [key,value] of Object.entries({cx:"9",cy:"8.9",r:"2.2",fill:EVENT_MARKER.edge})) dot.setAttribute(key,value);
  svg.append(dot);
  return svg;
}
function addEventPinImage(map: Map) {
  if (map.hasImage("event-pin")) return;
  const canvas = document.createElement("canvas");
  canvas.width = 36;
  canvas.height = 48;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(2, 2);
  const pin = new Path2D(EVENT_PIN_OUTLINE);
  ctx.lineJoin = "round";
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = "#fff8f1";
  ctx.stroke(pin);
  ctx.fillStyle = EVENT_MARKER.fill;
  ctx.fill(pin);
  ctx.lineWidth = 1.15;
  ctx.strokeStyle = EVENT_MARKER.edge;
  ctx.stroke(pin);
  ctx.beginPath();
  ctx.arc(9, 8.9, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = EVENT_MARKER.edge;
  ctx.fill();
  map.addImage("event-pin", ctx.getImageData(0, 0, 36, 48), { pixelRatio: 2 });
}

function isMainlandIberia(name: unknown): boolean {
  return typeof name === "string" && name.startsWith("Hispania · ");
}

type MappedCity = City & { lon: number; lat: number };
type FlatCamera = CameraOptions & { minZoom: number; padding: ReturnType<Map["getPadding"]> };
function readFlatCamera(map: Map): FlatCamera {
  return { center: map.getCenter(), zoom: map.getZoom(), pitch: 0, bearing: 0,
    padding: map.getPadding(), minZoom: map.getMinZoom() };
}

export function isMappedCity(city: City, year: number): city is MappedCity {
  const { lon, lat, startDate, endDate } = city;
  return lon != null && lat != null &&
    lon > MAP_BOUNDS.minLon && lon < MAP_BOUNDS.maxLon &&
    lat > MAP_BOUNDS.minLat && lat < MAP_BOUNDS.maxLat &&
    isDatedBy(startDate, year) && (endDate == null || year < endDate);
}

function cityPoint(city: MappedCity) {
  return new maplibregl.LngLat(city.lon, city.lat);
}

const MAJOR_CITY_COLOR = "#c9a13b";

function LayerSwitch({ label, checked, onChange, aqueduct = false, gold = false, event = false, road = false, disabled = false }: {
  label: string; checked: boolean; onChange: () => void; aqueduct?: boolean; gold?: boolean; event?: boolean; road?: boolean; disabled?: boolean;
}) {
  // Each layer's switch takes the colour of what it draws, so the on state is
  // recognisable at a glance: aqueducts teal, major cities gold, events the
  // same pink-red as the event pins on the map, roads the ink of a major road.
  const tone = aqueduct ? AQUEDUCT_COLOR : gold ? MAJOR_CITY_COLOR : event ? EVENT_MARKER.fill : road ? ROAD_INK : undefined;
  return <button type="button" role="switch" aria-checked={checked} className="map-layer-switch" onClick={onChange} disabled={disabled}>
    <span className="map-layer-track" aria-hidden="true" style={tone && checked ? { backgroundColor: tone } : undefined} />
    <span className="map-layer-label">{label}</span>
  </button>;
}

interface Props {
  provinces: GeoJSON.FeatureCollection<GeoJSON.Geometry, ProvinceProps>;
  roads: GeoJSON.FeatureCollection;
  lateGap: LateGap | null;
  cities: City[];
  events: MapEvent[];
  year: number;
  highlight: Highlight;
  empGroup: "None" | "Empire" | "Republic";
  citySearchSelection: { city: City } | null;
  onDatedScene: (open: boolean) => void;
  onAqueductYears: (years: number[]) => void;
  /** True while the map is showing a city scene, so the page can compact its chrome. */
  onCityView?: (open: boolean) => void;
  onHoverEvent: (events: MapEvent[] | null, point?: MapTipPoint, trigger?: EventTipTrigger) => void;
  onHoverCity: (city: City | null, point?: MapTipPoint) => void;
  onDismissMapTip: () => void;
}

/** Frame only shapes that first become visible on this story step. Earlier
 * territory, undated outlines and expired reconstructions are not the target. */
function boundsForNewTerritory(provinces: Props["provinces"], year: number) {
  const bounds = new maplibregl.LngLatBounds();
  for (const { geometry, properties } of provinces.features) {
    const from = properties.cleanYear;
    if (from == null || from <= year - 1 || !isTerritoryVisible(from, properties.territoryVisibleUntil, year)) continue;
    const polygons = geometry.type === "Polygon" ? [geometry.coordinates]
      : geometry.type === "MultiPolygon" ? geometry.coordinates : [];
    for (const polygon of polygons) for (const vertex of polygon[0] ?? []) {
      bounds.extend([vertex[0], vertex[1]]);
    }
  }
  return bounds.isEmpty() ? null : bounds;
}

/** A province label can change name in antiquity (for example Hispania Citerior before 27 BC). */
function provinceLabelForYear(props: { name: string; displayLabel?: string; nameBefore?: string | null; nameSwitchYear?: number | null }, year: number): string {
  if (props.nameBefore && props.nameSwitchYear != null && year < props.nameSwitchYear) return props.nameBefore;
  return props.displayLabel ?? provinceLabel(props.name);
}

export default function EmpireMap({
  provinces,
  roads,
  lateGap,
  cities,
  events,
  year,
  highlight,
  empGroup,
  citySearchSelection,
  onDatedScene,
  onAqueductYears,
  onCityView,
  onHoverEvent,
  onHoverCity,
  onDismissMapTip,
}: Props) {
  const [scenes, setScenes] = useState<CityScene[]>([]);
  const [showReset, setShowReset] = useState(false);
  const [creditOpen, setCreditOpen] = useState(false);
  const [active3D, setActive3D] = useState(false);
  useEffect(() => { onCityView?.(active3D); }, [active3D, onCityView]);
  const [sceneStatus, setSceneStatus] = useState("");
  // Pompeii has no standing monument at AD 117, so nothing on the map carries a
  // label for the buried site. A small tag tracks the site on screen instead.
  const [siteTag, setSiteTag] = useState<{ x: number; y: number } | null>(null);
  // A big city scene can take many seconds on a phone; say so instead of leaving
  // the map looking empty.
  const [cityLoading, setCityLoading] = useState(false);
  const [oblique, setOblique] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [polygonsVisible, setPolygonsVisible] = useState(true);
  const [eventsVisible, setEventsVisible] = useState(true);
  const [mobileMap, setMobileMap] = useState(() => window.matchMedia(MOBILE_MAP_QUERY).matches);
  const [desktopLayersOpen, setDesktopLayersOpen] = useState(true);
  const [mobileLayersOpen, setMobileLayersOpen] = useState(false);
  const layersExpanded = mobileMap ? mobileLayersOpen : desktopLayersOpen;
  const setLayersExpanded = mobileMap ? setMobileLayersOpen : setDesktopLayersOpen;
  // The city description card starts closed on phones (portrait and landscape)
  // and open on desktop. The reader's own choice sticks while they move between
  // cities; leaving the city view returns the card to the device default.
  const [cityCardOpen, setCityCardOpen] = useState(() => !window.matchMedia(MOBILE_MAP_QUERY).matches);
  const cityCardToggle = useRef<HTMLButtonElement>(null);
  const restoreCardToggleFocus = useRef(false);
  useEffect(() => {
    if (!cityCardOpen && restoreCardToggleFocus.current) {
      restoreCardToggleFocus.current = false;
      cityCardToggle.current?.focus();
    }
  }, [cityCardOpen]);
  useEffect(() => {
    if (active3D) return;
    setCityCardOpen(!window.matchMedia(MOBILE_MAP_QUERY).matches);
  }, [active3D]);
  const layerButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const query = window.matchMedia(MOBILE_MAP_QUERY);
    const update = () => setMobileMap(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const [roadsVisible, setRoadsVisible] = useState(true);
  const cityRoadsVisible = useRef(roadsVisible);
  cityRoadsVisible.current = roadsVisible;
  const [mountainsVisible, setMountainsVisible] = useState(true);
  // Two independent city layers: every ordinary settlement, and the curated
  // major cities with their medallions. The combined value still gates the
  // hit-testing and the "any city layer on" checks below.
  const [settlementsVisible, setSettlementsVisible] = useState(true);
  const [majorCitiesVisible, setMajorCitiesVisible] = useState(true);
  const citiesVisible = settlementsVisible || majorCitiesVisible;
  const citiesVisibility = useRef(citiesVisible);
  citiesVisibility.current = citiesVisible;
  const [aqueductOverview, setAqueductOverview] = useState(true);
  const [empireAqueducts, setEmpireAqueducts] = useState<EmpireAqueducts>();
  const [aqueductLoadFailed, setAqueductLoadFailed] = useState(false);
  const obliqueView = useRef(false);
  const savedCamera = useRef<FlatCamera | null>(null);
  const globeHome = useRef<{ center: ReturnType<Map["getCenter"]>; zoom: number; pitch: number; bearing: number } | null>(null);
  const resetGlobe = (map: Map) => {
    frameObliqueEmpire(map);
    globeHome.current = { center: map.getCenter(), zoom: map.getZoom(), pitch: map.getPitch(), bearing: map.getBearing() };
    setShowReset(false);
  };
  const lastFlat = useRef<FlatCamera | null>(null);
  const selectedYear = useRef(year);
  selectedYear.current = year;
  const mainScene = scenes[0];
  const aqueductScene = mainScene?.name === "Roma" ? mainScene : undefined;
  useEffect(() => {
    const routes = active3D ? aqueductScene?.aqueducts?.features ?? [] : [];
    const overview = aqueductOverview ? empireAqueducts?.features ?? [] : [];
    onAqueductYears([...new Set([...routes, ...overview].map(route => route.properties.from))]);
  }, [active3D, aqueductScene, onAqueductYears, aqueductOverview, empireAqueducts]);
  const aqueductsThisYear = aqueductScene?.aqueducts?.features.filter(route => route.properties.from <= year) ?? [];
  const [cityIdentity, setCityIdentity] = useState("");
  const [venueCity, setVenueCity] = useState("");
  const [eventFocus, setEventFocus] = useState<MapEvent | null>(null);
  const eventReturn = useRef<FlatCamera | null>(null);
  const venuePhase = useRef("");
  // Set while a venue camera owns the view, so the city camera pipeline does not
  // cancel it (the 3D tilt is applied after the scene mounts, which on a slow
  // connection lands after the venue flight).
  const venueGuard = useRef(false);
  const identity = cityIdentity || mainScene?.name || "";
  const identityCity = identity ? cities.find(city => city.ancient === identity) : undefined;
  const preferredVenue = CITY_PILOTS[identity]?.venue;
  const preferredVenueMonument = preferredVenue && CITY_MONUMENTS[identity]?.find(entry => entry.id === preferredVenue.id);
  const cityVenue = preferredVenueMonument && !showMonumentAtYear(identity, preferredVenueMonument.from, year, preferredVenueMonument.until)
    ? preferredVenue?.alternate ?? preferredVenue : preferredVenue;
  const venueMonument = cityVenue && CITY_MONUMENTS[identity]?.find(entry => entry.id === cityVenue.id);
  const canVisitVenue = !!(venueMonument?.mass && showMonumentAtYear(identity, venueMonument.from, year, venueMonument.until));
  const atVenue = venueCity === identity && canVisitVenue && venuePhase.current === cityVenue?.id;
  const shortStory = atVenue && venueMonument && cityVenue
    ? { text: cityVenue.text, source: venueMonument.formSource ?? venueMonument.source }
    : centralCityStory(identity, year);
  const datedScene = Boolean(scenes.some(scene => CITY_MONUMENTS[scene.name]) || CITY_MONUMENTS[cityIdentity]);
  useEffect(() => onDatedScene(datedScene), [datedScene, onDatedScene]);
  const liveHighlight = useRef(highlight);
  liveHighlight.current = highlight;
  const groupMode = useRef(empGroup);
  groupMode.current = empGroup;
  const sceneVisible = useRef(false);
  const selectedRoads = highlight.allRoads ? "all" : highlight.roadClass;
  const roadHighlight = useRef(selectedRoads);
  roadHighlight.current = selectedRoads;
  const hoverRefs = useRef({ onHoverCity, onHoverEvent, onDismissMapTip });
  hoverRefs.current = { onHoverCity, onHoverEvent, onDismissMapTip };
  const plottedCities = useRef<MappedCity[]>([]);
  const romaEventMarker = useRef<maplibregl.Marker | null>(null);
  const lastArrivalYear = useRef(year);
  const seenEvents = useRef<Set<string> | null>(null);
  const eventPulses = useRef<{ marker: maplibregl.Marker; timeout: number }[]>([]);
  const clearEventPulses = () => {
    eventPulses.current.forEach(({ marker, timeout }) => { window.clearTimeout(timeout); marker.remove(); });
    eventPulses.current = [];
  };
  useEffect(() => () => {
    romaEventMarker.current?.remove();
    romaEventMarker.current = null;
    eventPulses.current.forEach(({ marker, timeout }) => { window.clearTimeout(timeout); marker.remove(); });
    eventPulses.current = [];
  }, []);
  plottedCities.current = cities.filter((city) => isMappedCity(city, year));
  const focus = useRef<{ name: string; landingZoom?: number } | null>(null);
  const cityRequest = useRef(0);
  const refreshScene = useRef<() => void>(() => {});
  const overview = useRef<{ center: LngLatLike; zoom: number; custom: boolean } | undefined>(undefined);
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const territoryPopup = useRef<maplibregl.Popup | null>(null);

  const monumentPopup = useRef<maplibregl.Popup | null>(null);
  useEffect(() => {
    if (!mapReady) return;
    const map = mapRef.current;
    if (!map) return;
    const request = new AbortController();
    void loadEmpireAqueducts(request.signal).then(routes => {
      if (request.signal.aborted || mapRef.current !== map) return;
      addEmpireAqueducts(map, routes);
      setEmpireAqueducts(routes);
    }).catch(() => { if (!request.signal.aborted) setAqueductLoadFailed(true); });
    return () => request.abort();
  }, [mapReady]);
  useEffect(() => {
    const map = mapRef.current;
    if (map && empireAqueducts) updateEmpireAqueducts(map, year, aqueductOverview, active3D && !!aqueductScene);
  }, [empireAqueducts, year, aqueductOverview, active3D, aqueductScene]);
  useEffect(() => {
    territoryPopup.current?.remove();
    monumentPopup.current?.remove();
  }, [year, active3D]);
  useEffect(() => {
    const focused = focus.current;
    // Stay at the Pompeii site when stepping through AD 79. Its active city
    // marker and standing models still disappear at the eruption.
    if (focused && focused.name !== "Pompeii" && !plottedCities.current.some(city => city.ancient === focused.name)) exitCity();
  }, [year, cities]);

  useEffect(() => {
    if (!venueCity) return;
    if (!active3D || venueCity !== identity) setVenueCity("");
    else if (!atVenue) returnFromVenue();
  }, [active3D, venueCity, identity, atVenue]);

  useEffect(() => {
    const map = mapRef.current;
    if (map && mapReady) showObliqueRelief(map, !active3D && mountainsVisible, oblique);
  }, [mapReady, active3D, mountainsVisible, oblique]);

  function toggleOblique() {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    cityRequest.current++;
    territoryPopup.current?.remove();
    hoverRefs.current.onDismissMapTip();
    map.stop();
    if (!obliqueView.current) {
      savedCamera.current = readFlatCamera(map);
      obliqueView.current = true;
      focus.current = null;
    setCityLoading(false);
      map.setProjection({ type: "globe" });
      styleObliqueMapDetails(map, true);
      styleOverviewRoads(map, true, roadHighlight.current);
      resetGlobe(map);
    } else {
      obliqueView.current = false;
      styleObliqueMapDetails(map, false);
      styleOverviewRoads(map, false, roadHighlight.current);
      map.setProjection({ type: "mercator" });
      const camera = savedCamera.current;
      if (camera) {
        map.setMinZoom(camera.minZoom);
        map.jumpTo(camera);
        savedCamera.current = null;
      } else goToOverview();
    }
    setOblique(obliqueView.current);
  }

  function returnFromVenue() {
    monumentPopup.current?.remove();
    venueGuard.current = false;
    setVenueCity("");
    const map = mapRef.current;
    const city = plottedCities.current.find(entry => entry.ancient === identity);
    if (map && city) void openCity(map, city);
  }

  function visitVenue() {
    if (atVenue) return returnFromVenue();
    const map = mapRef.current;
    if (!map || !canVisitVenue || !cityVenue || !venueMonument?.mass) return;
    monumentPopup.current?.remove();
    territoryPopup.current?.remove();
    map.stop();
    focus.current = { name: identity };
    setCityIdentity(identity);
    venuePhase.current = cityVenue.id;
    setVenueCity(identity);
    const narrow = map.getCanvas().clientWidth < 550;
    const compactNewCity = narrow && !!CENTRAL_MONUMENTS[identity];
    const agoraMobile = compactNewCity && cityVenue.id === "athens-agora";
    // The Agora sits against the Acropolis terrain. Give its whole courtyard
    // room below the card on narrow screens instead of zooming into one edge.
    const top = agoraMobile ? Math.round(map.getCanvas().clientHeight*.58)
      : compactNewCity ? Math.round(Math.min(235, map.getCanvas().clientHeight*.44)) : 112;
    const bottom = compactNewCity ? 6 : 42;
    const target = { center: venueMonument.mass.center, zoom: narrow ? cityVenue.narrowZoom - (agoraMobile ? .50 : 0) : cityVenue.zoom,
      pitch: agoraMobile ? 31 : compactNewCity ? 43 : 48, bearing: cityVenue.bearing, padding: { top, bottom, left: 0, right: 0 } };
    venueGuard.current = true;
    map.easeTo({ ...target, duration: 660 }, { cityFocus: identity });
    // Anything that reaches the camera after this flight (a late scene mount, the
    // 3D tilt, a terrain style change) cancels it and leaves the city view up, so
    // put the venue camera back once the map settles.
    const settle = () => {
      if (mapRef.current !== map || venuePhase.current !== cityVenue.id) return;
      map.jumpTo(target);
    };
    map.once("idle", settle);
    window.setTimeout(settle, 1400);
  }

  const consumedSearchSelection = useRef<typeof citySearchSelection>(null);
  useEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map || !citySearchSelection || citySearchSelection === consumedSearchSelection.current) return;
    consumedSearchSelection.current = citySearchSelection;
    const city = plottedCities.current.find(candidate => candidate === citySearchSelection.city);
    if (city) void openCity(map, city);
  }, [mapReady, citySearchSelection]);

  async function openCity(map: Map, city: MappedCity) {
    setVenueCity("");
    const request = ++cityRequest.current;
    hoverRefs.current.onDismissMapTip();
    territoryPopup.current?.remove();
    monumentPopup.current?.remove();
    map.stop();
    if (!obliqueView.current && !sceneVisible.current) lastFlat.current = readFlatCamera(map);
    timing(city.ancient).select = Math.round(performance.now());
    const pilot = CITY_PILOTS[city.ancient];
    // Curated cameras need no geometry to start flying. Geometry only loads
    // once the camera is at its destination, via the normal city-scene queue.
    const scene = pilot ? null : await import("./city3d").then(({ loadCityScene }) => loadCityScene(city.ancient)).catch(() => null);
    if (request !== cityRequest.current || mapRef.current !== map ||
      !plottedCities.current.some(entry => entry.ancient === city.ancient)) return;
    focus.current = { name: city.ancient };
    setCityIdentity(city.ancient);
    setCityLoading(true);
    const narrow = map.getCanvas().clientWidth < 550;
    const compact = narrow ? pilot?.compact : undefined;
    // A phone frames a curated city from its drawn outline unless that city has
    // its own tuned compact camera, so a coastal or lopsided town lands in the
    // frame instead of in the water beside it.
    let fit: ReturnType<typeof boundaryFocusCamera> = null;
    if (pilot && narrow && !compact?.center) {
      const boundary = await import("./city3d").then(({ loadCityBoundary }) => loadCityBoundary(city.ancient)).catch(() => undefined);
      if (request !== cityRequest.current || mapRef.current !== map || focus.current?.name !== city.ancient) return;
      fit = boundaryFocusCamera(map, boundary, compact?.bearing ?? pilot.bearing);
    }
    const camera = fit ?? (pilot ? { center: compact?.center ?? pilot.center, bearing: compact?.bearing ?? pilot.bearing,
      zoom: compact?.zoom ?? (pilot.zoom - (narrow ? 0.6 : 0)),
      pitch: 52, padding: { top: 74, right: 0, bottom: 0, left: 0 }, duration: 850 }
      : cityFocusCamera(map, cityPoint(city), scene, city.ancient));
    if (camera.pitch > 60) {
      // Let elevation and the local tile frame settle at an ordinary pitch
      // before lowering the view toward the ridge. A near-horizon flight
      // from sea level can put newly loaded terrain across the foreground.
      const lowerView = () => {
        if (request !== cityRequest.current || mapRef.current !== map || focus.current?.name !== city.ancient || !map.getTerrain()) return;
        map.setMaxPitch(Math.max(map.getMaxPitch(), camera.pitch));
        map.jumpTo(camera, { cityFocus: city.ancient });
      };
      map.flyTo({ ...camera, pitch: 54 }, { cityFocus: city.ancient });
      map.once("idle", lowerView);
    } else {
      map.flyTo(camera, { cityFocus: city.ancient });
    }
    if (fit) {
      // A late scene mount or terrain change can still move the camera after the
      // flight, which on a phone leaves a coastal town half out of frame. Put the
      // fitted camera back while the scene settles, unless the view has only
      // drifted a little (the 3D tilt is wanted, a recentring is not).
      const restore = () => {
        if (mapRef.current !== map || request !== cityRequest.current || focus.current?.name !== city.ancient || venuePhase.current) return;
        const centre = map.getCenter();
        const target = fit;
        const moved = Math.abs(map.getZoom() - target.zoom) > 0.2 ||
          Math.abs(centre.lng - target.center.lng) > 0.0012 || Math.abs(centre.lat - target.center.lat) > 0.0012;
        if (moved) map.jumpTo({ center: target.center, zoom: target.zoom }, { cityFocus: city.ancient });
      };
      map.once("idle", restore);
      for (const delay of [1600, 4000, 8000]) window.setTimeout(restore, delay);
    }
  }

  function exitCity() {
    const map = mapRef.current;
    if (!map) return;
    cityRequest.current++;
    territoryPopup.current?.remove();
    hoverRefs.current.onDismissMapTip();
    const fromGlobe = obliqueView.current;
    const camera = fromGlobe ? savedCamera.current : lastFlat.current;
    const request = cityRequest.current;
    const restore = () => {
      if (mapRef.current !== map || cityRequest.current !== request) return;
      if (!camera) return goToOverview();
      map.setMinZoom(camera.minZoom);
      map.easeTo({ ...camera, pitch: 0, bearing: 0, duration: 500 });
    };
    focus.current = null;
    setCityIdentity("");
    setVenueCity("");
    map.stop();
    setCityTerrain(map, false);
    if (!fromGlobe) return restore();
    obliqueView.current = false;
    setOblique(false);
    styleObliqueMapDetails(map, false);
    styleOverviewRoads(map, false, roadHighlight.current);
    map.setProjection({ type: "mercator" });
    savedCamera.current = null;
    // Mobile gives the globe a shorter map pane. Let its ResizeObserver settle
    // after leaving the globe, or MapLibre can interrupt the restoring ease.
    requestAnimationFrame(() => requestAnimationFrame(restore));
  }

  function openEventFocus(map: Map, event: MapEvent) {
    if (event.lat == null || event.lon == null) return;
    if (!eventFocus) eventReturn.current = readFlatCamera(map);
    setEventFocus(event);
    hoverRefs.current.onDismissMapTip();
    monumentPopup.current?.remove();
    const target: [number, number] = [event.lon, event.lat];
    // An animated event is drawn on the terrain itself, so it opens closer.
    const animKind = eventAnimationKind(event);
    // Each scene needs its own scale: the Rubicon figures are small, while
    // Vesuvius and Jerusalem span a summit and a city that must both be in view.
    // A wide desktop viewport covers several times the ground a phone does at the
    // same zoom, so the animated events open closer there.
    const wide = map.getCanvas().clientWidth >= 900;
    const ANIM_ZOOM: Record<string, number> = wide
      ? { rubicon: 10.2, vesuvius: 10.2, jerusalem: 10.2 }
      : { rubicon: 9.6, vesuvius: 9.6, jerusalem: 10.2 };
    // Every animated event stops just under the 3D city zoom. Above CITY3D_ZOOM the
    // city view takes the map over and the on-map scene disappears entirely, which
    // happens at any of these coordinates, not only at cities with a 3D model.
    const ANIM_MAX: Record<string, number> = { rubicon: 10.2, vesuvius: 10.2, jerusalem: 10.2 };
    const close = animKind
      ? Math.min(Math.max(map.getZoom() + 4.8, ANIM_ZOOM[animKind] ?? 9.6), ANIM_MAX[animKind] ?? 11.5)
      : null;
    // The card covers the lower part of the map and the map canvas can run past the
    // window, so an animated scene opens on the centre of the *visible* map, lifted
    // clear of the card: more on a phone, where the card is fixed.
    const lift: [number, number] = close ? (() => {
      const rect = map.getCanvas().getBoundingClientRect();
      const top = Math.max(rect.top, 0);
      const bottom = Math.min(rect.bottom, window.innerHeight || rect.bottom);
      const left = Math.max(rect.left, 0);
      const right = Math.min(rect.right, window.innerWidth || rect.right);
      return [
        (left + right) / 2 - (rect.left + rect.width / 2),
        (top + bottom) / 2 - (rect.top + rect.height / 2) - (mobileMap ? 90 : 70),
      ] as [number, number];
    })() : [0, 0] as [number, number];
    map.easeTo({ center: target, offset: lift, zoom: close ?? Math.min(Math.max(map.getZoom() + 2.6, 6.4), 11), pitch: 0, bearing: 0, duration: 900 });
    map.once("moveend", () => {
      if (mapRef.current !== map) return;
      const canvas = map.getCanvas().getBoundingClientRect();
      // A city focus or a resize can race the ease and leave the event off centre,
      // which throws the whole scene out of frame: put it back where it belongs.
      const wantX = canvas.width / 2 + lift[0];
      const wantY = canvas.height / 2 + lift[1];
      const at = map.project(target);
      if (Math.hypot(at.x - wantX, at.y - wantY) > 12) map.panBy([at.x - wantX, at.y - wantY], { duration: 0 });
      const p = map.project(target);
      hoverRefs.current.onHoverEvent([event], { x: canvas.left + p.x, y: canvas.top + p.y });
    });
  }

  function exitEventFocus() {
    const map = mapRef.current;
    if (!map) return;
    hoverRefs.current.onDismissMapTip();
    setEventFocus(null);
    const camera = eventReturn.current;
    eventReturn.current = null;
    if (!camera) return;
    map.easeTo({ ...camera, pitch: 0, bearing: 0, duration: 600 });
  }

  function applyOverview(map: Map, duration: number) {
    const home = overview.current;
    const options = { padding: 0, duration, pitch: 0, bearing: 0 };
    if (home?.custom) map.easeTo({ ...options, center: home.center, zoom: home.zoom });
    else map.fitBounds(MAP_VIEW_BOUNDS, { ...options, padding: overviewFitPadding(map.getContainer()) });
  }

  function goToOverview() {
    cityRequest.current++;
    mapRef.current?.stop();
    if (mapRef.current) setCityTerrain(mapRef.current, false);
    focus.current = null;
    setCityIdentity("");
    if (mapRef.current && obliqueView.current) return resetGlobe(mapRef.current);
    if (mapRef.current) applyOverview(mapRef.current, 500);
  }

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: ref.current,
      style: "https://tiles.openfreemap.org/styles/positron",
      bounds: MAP_VIEW_BOUNDS,
      fitBoundsOptions: { padding: overviewFitPadding(ref.current) },
      attributionControl: false,
      maxPitch: 65,
    });
    mapRef.current = map;
    // Preview-64 debug handle: lets the agent read the live style (layers,
    // sources, camera) instead of guessing from screenshots while the
    // city-switch draw bug is open. Preview branch only - never production.
    (window as unknown as { __map?: unknown }).__map = map;
    // TEMP PROBE A (switch-bug diagnosis): is the map still painting at all?
    let probeRenderCount = 0;
    map.on("render", () => { probeRenderCount += 1; });
    (window as unknown as { __renders?: () => number }).__renders = () => probeRenderCount;
    // TEMP PROBE (switch-bug diagnosis): follow every city3d source from the
    // moment it is added to the moment it reports loaded, or errors.
    map.on("sourcedata", (e) => {
      const sourceId = (e as unknown as { sourceId?: string }).sourceId;
      if (!sourceId || !sourceId.startsWith("city3d-")) return;
      const ev = e as unknown as { isSourceLoaded?: boolean; dataType?: string; tile?: { tileID?: { key?: string } } };
      console.log("[city3d] src", sourceId, "loaded=" + String(ev.isSourceLoaded), "type=" + String(ev.dataType), "tile=" + String(ev.tile?.tileID?.key ?? ""));
    });
    map.on("error", (e) => {
      const ev = e as unknown as { sourceId?: string; error?: { message?: string; sourceId?: string } };
      const sourceId = ev.sourceId ?? ev.error?.sourceId;
      if (!sourceId || !String(sourceId).startsWith("city3d-")) return;
      console.log("[city3d] src error", String(sourceId), String(ev.error?.message ?? ev.error));
    });
    const portraitCamera = window.matchMedia(PORTRAIT_CAMERA_QUERY);
    const landscapeCamera = window.matchMedia(LANDSCAPE_CAMERA_QUERY);
    const atOverview = () => {
      if (!overview.current || Math.abs(overview.current.zoom - map.getZoom()) > 0.0001) return false;
      if (Math.abs(map.getBearing()) > 0.01 || map.getPitch() > 0.01) return false;
      const center = map.project(overview.current.center);
      const canvas = map.getCanvas();
      return Math.hypot(center.x - canvas.clientWidth / 2, center.y - canvas.clientHeight / 2) < 2;
    };
    const updateResetControl = () => {
      if (obliqueView.current) {
        const home = globeHome.current;
        setShowReset(!!home && (home.center.distanceTo(map.getCenter()) > 500 ||
          Math.abs(home.zoom - map.getZoom()) > 0.0001 || Math.abs(home.pitch - map.getPitch()) > 0.01 ||
          Math.abs(home.bearing - map.getBearing()) > 0.01));
      } else setShowReset(!!overview.current && !atOverview());
    };
    const measureOverview = () => {
      const fitPadding = overviewFitPadding(map.getContainer());
      const camera = map.cameraForBounds(MAP_VIEW_BOUNDS, { padding: fitPadding, bearing: 0 });
      if (!camera?.center || typeof camera.zoom !== "number" || !Number.isFinite(camera.zoom)) return;
      const canvas = map.getCanvas();
      const reference = portraitCamera.matches ? PORTRAIT_CAMERA
        : landscapeCamera.matches ? LANDSCAPE_CAMERA
        : fitPadding.top > 0 ? DESKTOP_CAMERA : null;
      if (reference && canvas.clientWidth > 0 && canvas.clientHeight > 0) {
        const scale = Math.min(canvas.clientWidth / reference.width, canvas.clientHeight / reference.height);
        overview.current = { center: reference.center, zoom: Math.max(camera.zoom, reference.zoom + Math.log2(scale)), custom: true };
      } else {
        overview.current = { center: camera.center, zoom: camera.zoom, custom: false };
      }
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
        addWaterWaves(map);
      }
      styleModernGeography(map);
      map.resize();
      measureOverview();
      applyOverview(map, 0);
      updateResetControl();
      setMapReady(true);
    });
    const resizeMap = () => {
      const wasOverview = !overview.current || atOverview();
      map.resize();
      if (obliqueView.current) {
        if (!sceneVisible.current && !focus.current) {
          styleObliqueMapDetails(map, true);
          if (!citiesVisibility.current) for (const id of CITY_HIT_LAYERS) {
            if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", "none");
          }
          resetGlobe(map);
        }
        return;
      }
      measureOverview();
      if (wasOverview) applyOverview(map, 0);
      updateResetControl();
    };
    const ro = new ResizeObserver(resizeMap);
    ro.observe(ref.current);
    portraitCamera.addEventListener("change", resizeMap);
    landscapeCamera.addEventListener("change", resizeMap);
    return () => {
      ro.disconnect();
      portraitCamera.removeEventListener("change", resizeMap);
      landscapeCamera.removeEventListener("change", resizeMap);
      territoryPopup.current?.remove();
      monumentPopup.current?.remove();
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
    const filtered = new globalThis.Map<string, GeoJSON.FeatureCollection>();
    const filteredStreets = new globalThis.Map<string, GeoJSON.FeatureCollection<GeoJSON.LineString>>();
    const filteredTrees = new globalThis.Map<string, GeoJSON.FeatureCollection<GeoJSON.Point>>();
    const installed = new Set<string>();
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
    let outsideLight: ReturnType<Map["getLight"]> | undefined;

    function setLandscape(show: boolean) {
      if (sceneVisible.current === show) return;
      sceneVisible.current = show;
      setActive3D(show);
      styleCityLandscape(map!, show, roadHighlight.current, show && focus.current?.name === "Roma");
      if (!show) setCityIdentity("");
      if (show) {
        outsideLight = { ...MAP_DEFAULT_LIGHT, ...map!.getLight() };
        map!.setLight({ anchor: "map", position: [1.15, 300, 39], color: "#fff1da", intensity: 0.43 });
      } else if (outsideLight) {
        map!.setLight(outsideLight);
        outsideLight = undefined;
      }
      if (obliqueView.current) {
        styleObliqueMapDetails(map!, !show);
      }
      if (show) {
        for (const layer of map!.getStyle().layers ?? []) {
          if (["city-labels", "roma-label", "roma-coin"].includes(layer.id) || ("source" in layer && ["provinces", "events"].includes(String(layer.source)))) {
            const visibility = (map!.getLayoutProperty(layer.id, "visibility") ?? "visible") as "visible" | "none";
            originalVisibility.set(layer.id, visibility);
            if (visibility !== "none") map!.setLayoutProperty(layer.id, "visibility", "none");
          }
        }
        hoverRefs.current.onDismissMapTip();
      } else {
        for (const [id, visibility] of originalVisibility) {
          if (map!.getLayer(id)) {
            const restored = id === "group-fill" ? (groupMode.current === "None" ? "none" : "visible")
              : id === "city-labels" ? (obliqueView.current ? "none" : "visible") : visibility;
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
      if (focus.current && mounted.has(focus.current.name)) {
        const record = timing(focus.current.name);
        if (record.ready == null && record.select != null) record.ready = Math.round(performance.now() - record.select);
        setCityLoading(false);
      }
      setSceneStatus(visible.some((name) => failed.has(name)) ? "Some city details could not load" : "");
    }

    function scheduleMount() {
      if (mounting != null || !wanted.some((name) => prepared.has(name))) return;
      const mount = () => {
        mounting = undefined;
        if (!alive || !sceneVisible.current || !layers) return;
        // One feature set per idle slice, and never mid-gesture: a mount during a
        // wheel zoom is thrown away with the next teardown, so retry when the
        // camera settles instead of dropping the scene for good.
        if (map!.isMoving()) {
          map!.once("moveend", () => { if (alive) scheduleMount(); });
          return;
        }
        const name = wanted.find((candidate) => prepared.has(candidate));
        if (!name) return;
        const scene = prepared.get(name)!;
        prepared.delete(name);
        try {
          const ready = filtered.get(name) ?? scene.buildings;
          const mountStarted = performance.now();
          layers.addSceneLayers(map!, { ...scene, buildings: ready ?? { type: "FeatureCollection", features: [] } }, selectedYear.current, cityRoadsVisible.current);
          // A city rebuilt after another city's teardown never gets its geojson
          // sources served while the terrain surface is up: the sources are added
          // with their data and no tile is ever produced, so the city draws
          // nothing. Dropping the terrain surface for a bounded window right after
          // the mount resets the tile pipeline; the app puts the terrain back on
          // its own idle, and the next drop catches it again. Two seconds of
          // passes, then it stops whether or not the city has drawn.
          if ((window as unknown as { __sourceReadd?: boolean }).__sourceReadd) {
            // PROBE: recycle the city's building source once the mount has settled,
            // instead of toggling the terrain.
            window.setTimeout(() => {
              if (!alive || !map) return;
              try {
                layers?.recycleCitySource(map, { ...scene, buildings: ready ?? { type: "FeatureCollection", features: [] } }, selectedYear.current, cityRoadsVisible.current);
                console.log("[city3d] source recycled", name);
              } catch (error) {
                console.log("[city3d] source recycle failed", name, String(error));
              }
            }, 4000);
          } else {
            terrainDropPending = true;
            terrainDropTries = 0;
            terrainDropLast = 0;
          }
          timing(name).mount = Math.round(performance.now() - mountStarted);
          installed.add(name);
          mounted.set(name, scene);
          syncMassing();
          setTimeout(() => { if (!alive || !map) return; syncMassing(); refreshCityMassing(map); }, 2500);
          // The water mask may already be known from an earlier scene: apply it now
          // rather than leaving this city's blocks on the sea until the next idle.
          applyWaterMask();
        } catch (error) {
          // A scene that fails to mount used to fail silently: the city stayed
          // bare and nothing said why.
          console.warn("[city3d] scene mount failed", name, error);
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
        const loadStarted = performance.now();
        const data = await layers.loadCityScene(name);
        timing(name).load = Math.round(performance.now() - loadStarted);
        timing(name).buildings = data?.buildings?.features.length ?? 0;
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

    // The massing sits on the terrain surface only if it is raised to it; keep the
    // shift in step with the DEM as tiles refine, and drop it when terrain goes off.
    let massingIdleBound = false;
    // A city rebuilt after another city's teardown never gets its geojson sources
    // served while the terrain surface is up, so the city draws nothing. Dropping
    // the terrain for an idle pass resets the tile pipeline; the app restores it.
    let terrainDropPending = false;
    let terrainDropTries = 0;
    let terrainDropLast = 0;
    let terrainRestoreSkip = false;
    const boundaryCentre = (collection: GeoJSON.FeatureCollection | undefined): [number, number] | null => {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity, count = 0;
      const walk = (coordinates: unknown) => {
        if (!Array.isArray(coordinates)) return;
        if (typeof coordinates[0] === "number") {
          const [x, y] = coordinates as [number, number];
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          count++;
          return;
        }
        for (const child of coordinates) walk(child);
      };
      for (const feature of collection?.features ?? []) {
        const geometry = feature.geometry as GeoJSON.Geometry | null;
        if (geometry && "coordinates" in geometry) walk(geometry.coordinates);
      }
      return count ? [(minX + maxX) / 2, (minY + maxY) / 2] : null;
    };
    const syncMassing = () => {
      if (!alive) return;
      const cities: { name: string; center: [number, number] }[] = [];
      for (const [name, scene] of mounted) {
        // The massing anchor is the city's own footprint, not the pilot camera, which
        // can sit on higher ground away from it.
        const center = boundaryCentre(scene.boundary) ?? scene.center ?? CITY_PILOTS[name]?.center;
        if (center) cities.push({ name, center });
      }
      syncCityMassingTerrain(map, cities);
    };
    // A city on high ground cannot be lifted to the terrain surface: the surface rises
    // about 1.7 km at Jerusalem, so an offset that clears the ground throws the massing
    // out of frame. Those cities keep the flat view and the relief shading; low-lying
    // cities keep the terrain and get the offset.
    const cityHigh = new globalThis.Map<string, boolean>();
    const nearestScene = () => {
      const centre = map.getCenter();
      let best: [string, CityScene] | null = null;
      let bestDistance = Infinity;
      for (const entry of mounted) {
        const center = boundaryCentre(entry[1].boundary) ?? entry[1].center;
        if (!center) continue;
        const distance = (center[0] - centre.lng) ** 2 + (center[1] - centre.lat) ** 2;
        if (distance < bestDistance) { bestDistance = distance; best = entry; }
      }
      return best;
    };
    const applyCityTerrain = () => {
      if (!alive || !sceneVisible.current) return;
      if (terrainRestoreSkip) { terrainRestoreSkip = false; return; }
      const entry = nearestScene();
      if (!entry) return;
      const [name, scene] = entry;
      let high = cityHigh.get(name);
      if (high === undefined) {
        const center = boundaryCentre(scene.boundary) ?? scene.center;
        const elevation = center ? map.queryTerrainElevation(center) : null;
        // Keep the terrain on until the DEM answers; it only loads while terrain is on.
        if (typeof elevation !== "number" || elevation <= 1) high = false;
        else {
          high = elevation * CITY_TERRAIN_EXAGGERATION > CITY_TERRAIN_MAX_OFFSET;
          cityHigh.set(name, high);
        }
      }
      if (high && map.getTerrain()) setCityTerrain(map, false);
      if (!high && !map.getTerrain()) setCityTerrain(map, true);
      syncMassing();
    };

    const update = (finished = true) => {
      if (!alive || !map.getLayer("cities")) return;
      const zoom = map.getZoom();
      const clickZoom = focus.current?.landingZoom;
      if (clickZoom != null && zoom < Math.min(clickZoom - 0.07, CITY3D_ZOOM - 0.07)) focus.current = null;
      // A small zoom guard band prevents flicker near the entry point. City visibility
      // does not control the mode, so panning into empty space leaves the camera alone.
      const close = zoom >= CITY3D_ZOOM || (sceneVisible.current && zoom >= CITY3D_ZOOM - 0.07);
      const use3D = close || focus.current?.landingZoom != null;
      if (sceneVisible.current !== use3D) {
        tiltPending = use3D && focus.current?.landingZoom == null && map.getPitch() < 35 ? CITY_FOCUS_PITCH : 0;
        setLandscape(use3D);
      }
      if (finished && !map.isMoving()) {
        if (use3D) {
          if (!massingIdleBound) {
            massingIdleBound = true;
            map.on("idle", () => {
              // Drops are spaced at least 500 ms apart so the budget covers the whole
              // settle window (a big city takes several seconds to register its scene),
              // and bounded at 20 passes, about ten seconds.
              if (terrainDropPending && map.getTerrain() && terrainDropTries < 20 && performance.now() - terrainDropLast > 500) {
                terrainDropTries += 1;
                terrainDropLast = performance.now();
                terrainRestoreSkip = true;
                map.setTerrain(null);
                return;
              }
              applyCityTerrain();
            });
            // The DEM reads 0 until its tiles arrive, so follow the terrain source.
            map.on("sourcedata", (event: { sourceId?: string }) => {
              if (event.sourceId === "city-terrain-elevation") applyCityTerrain();
            });
            // A camera move rebuilds the scene buckets, which drop the terrain shift.
            map.on("moveend", () => {
              if (map.getTerrain()?.source === "city-terrain-elevation") refreshCityMassing(map);
            });
          }
          applyCityTerrain();
        }
        syncMassing();
        if (!use3D && !obliqueView.current && (map.getPitch() || map.getBearing())) {
          map.jumpTo({ pitch: 0, bearing: 0 });
          return;
        }
        if (use3D && tiltPending && !venueGuard.current) {
          if (map.getPitch() >= Math.min(tiltPending - 0.01, 35)) tiltPending = 0;
          else map.easeTo({ pitch: tiltPending, duration: 350 });
        }
      }

      if (use3D) {
        const bounds = map.getBounds();
        const west = bounds.getWest(), east = bounds.getEast(), south = bounds.getSouth(), north = bounds.getNorth();
        const lonSpan = east - west, latSpan = north - south;
        const center = map.getCenter();
        const pinned = focus.current?.name;
        const primary = pinned ?? lastPublished[0]?.name;
        const nearest = plottedCities.current.flatMap((city) => {
          // At a low angle the map corner rays can miss the elevated ground.
          // Keep the explicitly chosen, date-eligible site loaded regardless.
          if (city.ancient === pinned) return [{ name: city.ancient, distance: 0, inView: true, warm: true }];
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
        if (pinned === "Pompeii" && !nearest.some(city => city.name === pinned)) {
          nearest.unshift({ name: pinned, distance: 0, inView: true, warm: true });
        }
        visible = nearest.filter((city) => city.inView).slice(0, 8).map((city) => city.name);
        const warm = nearest.filter((city) => city.warm && !city.inView).slice(0, MAX_BUFFER_SCENES).map((city) => city.name);
        const activePilot = pinned ?? visible[0];
        // The city view is on, so every city in the frame draws its own scene. A
        // curated city you clicked still loads first, at the entry zoom; the rest
        // wait for a slightly closer camera so the first frame is not eight scenes
        // at once. This used to exclude the curated cities entirely until zoom
        // 13.2, which left a band where the layout was on and the cities were bare.
        const pilotFloor = pinned === activePilot ? CITY3D_ZOOM - 0.1 : CITY_PILOT_FLOOR;
        // Keep the wanted set through a gesture. Emptied while moving, a finished
        // update that lands while the map still reports itself in motion tears the
        // scenes down and nothing brings them back: the layout stays on and the
        // city is bare. Mounting itself waits for the camera to settle below.
        wanted = zoom >= pilotFloor
          ? [...new Set([...(activePilot && CITY_PILOTS[activePilot] ? [activePilot] : []), ...visible, ...warm])]
          : [];
        const retained = nearest.filter((city) => mounted.has(city.name) && !city.inView).slice(0, MAX_BUFFER_SCENES * 2).map((city) => city.name);
        keep = new Set([...wanted, ...retained]);
      } else {
        if (finished && !obliqueView.current && !map.isMoving() && !map.getPitch() && !map.getBearing()) {
          lastFlat.current = readFlatCamera(map);
        }
        visible = [];
        wanted = [];
        keep = new Set();
      }

      if (finished || !use3D) {
        for (const name of mounted.keys()) {
          if (keep.has(name)) continue;
          layers?.removeSceneLayers(map, name);
          mounted.delete(name);
          filtered.delete(name);
          installed.delete(name);
        }
      }
      for (const name of prepared.keys()) if (!keep.has(name)) prepared.delete(name);
      if (finished && layers) for (const name of mounted.keys()) layers.setMonumentYear(map, name, selectedYear.current);
      syncMassing();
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
    const bridged = new globalThis.Map<string, number>();
    const applyWaterMask = () => {
      // The water mask is sampled from the tiles on screen, and at world zoom those
      // tiles are far too coarse: a single water polygon covers a whole city and
      // would wipe its blocks. The mask only means anything at city zoom.
      if (map.getZoom() < 11) return;
      if (!layers || !sceneVisible.current || !mounted.size || map.isMoving()) return;
      const mask = layers.visibleCityWaterMask(map);
      if (!mask) return;
      for (const name of visible) {
        const scene = mounted.get(name);
        if (!scene) continue;
        const previous = filtered.get(name);
        const next = mask.buildings(scene.buildings);
        const same = previous && previous.features.length === next.features.length && previous.features.every((feature, i) => feature === next.features[i]);
        // A schematic street grid is drawn across the whole outline, and part of
        // that outline is modern water today, so the grid takes the same mask.
        // A traced network is left as surveyed.
        const grid = scene.streets?.features.length
          && scene.streets.features.every(feature => feature.properties?.way === "schematic-grid")
          ? scene.streets : undefined;
        const cutStreets = grid ? mask.lines(grid) : undefined;
        const previousStreets = filteredStreets.get(name);
        const sameStreets = !cutStreets || (previousStreets
          && previousStreets.features.length === cutStreets.features.length
          && previousStreets.features.every((feature, i) => feature === cutStreets.features[i]));
        // Planting follows those street lines, so it needs the same test, on the
        // points themselves: a riverside street puts trees in the river.
        const nextTrees = scene.trees?.features.length ? mask.points(scene.trees) : undefined;
        const previousTrees = filteredTrees.get(name);
        const sameTrees = !nextTrees || (previousTrees
          && previousTrees.features.length === nextTrees.features.length
          && previousTrees.features.every((feature, i) => feature === nextTrees.features[i]));
        // A drawn road that crosses mapped water needs a crossing: the bridges are
        // illustrative (no source records one at these points) and the city card
        // says so. The water geometry comes from the tiles on screen, so a bridge
        // built at one zoom sits wrong at the next: rebuild it per zoom level, and
        // before the "nothing changed" skip below, which would otherwise keep the
        // opening zoom's crossing for good.
        const zoomKey = Math.round(map.getZoom());
        if (bridged.get(name) !== zoomKey) {
          // Every road near this city, not just the ones in the opening frame.
          const [cx, cy] = scene.center;
          const kx = 111.32 * Math.cos((cy * Math.PI) / 180), ky = 110.57;
          const reachKm = 6;
          const near = {
            type: "FeatureCollection" as const,
            features: roads.features.filter(feature => {
              const g = feature.geometry;
              if (!g || g.type !== "LineString" || !g.coordinates.length) return false;
              return (g.coordinates as [number, number][]).some(([x, y]) =>
                Math.hypot((x - cx) * kx, (y - cy) * ky) <= reachKm);
            }),
          } as GeoJSON.FeatureCollection<GeoJSON.LineString>;
          layers.setCityBridges(map, name, mask.crossings(near));
          bridged.set(name, zoomKey);
        }
        if (same && sameStreets && sameTrees && installed.has(name)) continue;
        filtered.set(name, next);
        layers.setSimulatedBuildings(map, name, next);
        if (cutStreets && !sameStreets) {
          filteredStreets.set(name, cutStreets);
          layers.setCityStreets(map, name, cutStreets);
        }
        if (nextTrees && !sameTrees) {
          filteredTrees.set(name, nextTrees);
          layers.setCityTrees(map, name, nextTrees);
        }
        installed.add(name);
      }
    };
    map.on("idle", applyWaterMask);
    // The basemap's water polygons arrive with its own tiles. A city mounted before
    // they load would keep its blocks over the sea until something else made the map
    // idle again, so re-run the mask the moment the source reports itself loaded.
    const handleSourceData = (event: { sourceId?: string; isSourceLoaded?: boolean }) => {
      if (event.sourceId === "openmaptiles" && event.isSourceLoaded) applyWaterMask();
    };
    map.on("sourcedata", handleSourceData);
    // Labels are re-clamped whenever the camera settles: MapLibre clips text at
    // the canvas edge, so a phone view that pans puts a name half off-screen.
    const clampLabels = () => {
      if (!layers || !mounted.size || map.isMoving()) return;
      for (const name of visible) layers.clampCityLabels(map, name);
    };
    map.on("idle", clampLabels);
    // Safety net: if a city in the frame still has no layers once everything has
    // settled, build it now. This is what recovers a scene that was dropped by a
    // camera update that raced the end of a gesture.
    const healScenes = () => {
      if (!layers || !sceneVisible.current || map.isMoving()) return;
      if (!wanted.some((name) => !installed.has(name))) return;
      fillQueue();
      scheduleMount();
    };
    map.on("idle", healScenes);
    refreshScene.current = update;
    map.on("move", handleMove);
    map.on("moveend", handleMoveEnd);
    return () => {
      alive = false;
      map.off("idle", applyWaterMask);
      map.off("sourcedata", handleSourceData);
      map.off("idle", clampLabels);
      map.off("idle", healScenes);
      map.off("move", handleMove);
      map.off("moveend", handleMoveEnd);
      if (mounting != null) {
        if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(mounting);
        else window.clearTimeout(mounting);
      }
      refreshScene.current = () => {};
    };
  }, []);

  const pompeiiSite = active3D && identity === "Pompeii";
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !pompeiiSite) { setSiteTag(null); return; }
    const update = () => {
      const point = map.project(POMPEII_SITE);
      const x = Math.round(point.x), y = Math.round(point.y);
      setSiteTag(previous => previous && Math.abs(previous.x - x) < 1 && Math.abs(previous.y - y) < 1 ? previous : { x, y });
    };
    update();
    map.on("move", update);
    map.on("moveend", update);
    return () => { map.off("move", update); map.off("moveend", update); };
  }, [pompeiiSite, mapReady]);

  const lastFramedStoryYear = useRef(year);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || lastFramedStoryYear.current === year) return;
    lastFramedStoryYear.current = year;
    if (!window.matchMedia(MOBILE_MAP_QUERY).matches || active3D || obliqueView.current || focus.current) return;
    const bounds = boundsForNewTerritory(provinces, year);
    if (!bounds) return;
    const h = map.getCanvas().clientHeight;
    const padding = { top: Math.min(layersExpanded ? 174 : 60, Math.round(h * 0.36)), right: 23, bottom: 36, left: 23 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.fitBounds(bounds, { padding, maxZoom: 6.4, bearing: 0, pitch: 0, linear: true, duration: reduced ? 0 : 480 });
  }, [provinces, year, mapReady, active3D, layersExpanded]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const apply = () => {
      const visible = provinces.features.filter((f) => {
        return isTerritoryVisible(f.properties.cleanYear, f.properties.territoryVisibleUntil, year);
      });
      const provinceFc: GeoJSON.FeatureCollection = {
        type: "FeatureCollection",
        features: visible.map((f) => {
          const emperor = f.properties.emperor;
          const selected = Boolean(highlight.emperor && highlight.emperor === emperor);
          const displayGroup = territoryDisplayGroup(f.properties.group);
          const dimEmperor = highlight.dimEmperor ?? highlight.emperor;
          const white = Boolean(dimEmperor && dimEmperor !== emperor);
          return {
            ...f,
            properties: {
              ...f.properties,
              displayGroup,
              territoryHatch: territoryHatch(f.properties, year) ?? "",
              selected,
              white,
              // Unselected shapes fade to a soft grey rather than white: white
              // erased them into the sea, and the faded grey keeps the map legible
              // around whatever is selected.
              color: white ? "#d8d3ca" : EMPEROR_COLORS[emperor ?? ""] ?? EMPEROR_COLORS.Rome,
              groupColor: GROUP_COLORS[displayGroup],
              label: f.properties.sourceScope && !emperor ? "" : provinceLabelForYear(f.properties, year),
              dim: isDimProvince(f.properties, highlight),
            },
          };
        }),
      };

      // One label per region. MapLibre draws a label on every polygon part of a
      // multipart feature, so each labeled region becomes a single point at the
      // interior anchor of its largest part; a repeated name in the same year
      // keeps only its largest feature.
      const labelledRegions: Record<string, { feature: GeoJSON.Feature; area: number }> = {};
      for (const feature of provinceFc.features) {
        const label = feature.properties?.label as string | undefined;
        if (!label) continue;
        const coordinates = (feature.properties?.labelPoint as [number, number] | undefined)
          ?? labelAnchor(feature.geometry);
        if (!coordinates) continue;
        const key = label.trim().toLowerCase();
        const area = geometryArea(feature.geometry);
        const kept = labelledRegions[key];
        if (kept && kept.area >= area) continue;
        labelledRegions[key] = {
          feature: { ...feature, geometry: { type: "Point", coordinates } },
          area,
        };
      }
      const provinceLabels: GeoJSON.FeatureCollection = {
        type: "FeatureCollection",
        features: Object.values(labelledRegions).map((entry) => entry.feature),
      };
      upsertSource(map, "provinces", provinceFc);
      upsertSource(map, "province-labels", provinceLabels);
      upsertSource(map, "roads", roads);

      if (!map.getLayer("province-fill")) {
        // Keep the dated footprint legible without ruler colours or internal borders.
        map.addLayer({
          id: "territory-context",
          type: "fill",
          source: "provinces",
          layout: { visibility: "none" },
          paint: { "fill-color": "#9a9a98", "fill-opacity": 0.25, "fill-antialias": false },
        });
        map.addLayer({
          id: "province-fill",
          type: "fill",
          source: "provinces",
          paint: {
            "fill-color": ["get", "color"],
            "fill-opacity": 1,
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
        // Roman roads across the empire: a weathered kerb under a pale limestone
        // surface, so the network reads as paved stone rather than an ink line.
        map.addLayer({
          id: "minor-road-kerb",
          type: "line",
          source: "roads",
          filter: ["==", ["get", "class"], "Minor Road"],
          paint: {
            "line-color": ROAD_KERB,
            "line-width": ["*", 1.9, ROAD_FLAT_WIDTH["Minor Road"]],
            "line-opacity": ["interpolate", ["linear"], ["zoom"], 4, 0, 7.5, 0.9 * ROAD_BASE_OPACITY["Minor Road"]],
          },
        });
        map.addLayer({
          id: "minor-roads",
          type: "line",
          source: "roads",
          filter: ["==", ["get", "class"], "Minor Road"],
          paint: {
            "line-color": ["interpolate", ["linear"], ["zoom"], 4, ROAD_INK, 7.5, ROAD_STONE],
            "line-width": ROAD_FLAT_WIDTH["Minor Road"],
            "line-opacity": ROAD_BASE_OPACITY["Minor Road"],
          },
        });
        map.addLayer({
          id: "major-road-kerb",
          type: "line",
          source: "roads",
          filter: ["==", ["get", "class"], "Major Road"],
          paint: {
            "line-color": ROAD_KERB,
            "line-width": ["*", 1.9, ROAD_FLAT_WIDTH["Major Road"]],
            "line-opacity": ["interpolate", ["linear"], ["zoom"], 4, 0, 7.5, 0.9 * ROAD_BASE_OPACITY["Major Road"]],
          },
        });
        map.addLayer({
          id: "major-roads",
          type: "line",
          source: "roads",
          filter: ["==", ["get", "class"], "Major Road"],
          paint: {
            "line-color": ["interpolate", ["linear"], ["zoom"], 4, ROAD_INK, 7.5, ROAD_STONE],
            "line-width": ROAD_FLAT_WIDTH["Major Road"],
            "line-opacity": ROAD_BASE_OPACITY["Major Road"],
          },
        });
        map.addLayer({
          id: "approximate-roads",
          type: "line",
          source: "roads",
          filter: ["==", ["get", "approximate"], true],
          paint: {
            "line-color": ["interpolate", ["linear"], ["zoom"], 4, ROAD_INK, 7.5, ROAD_STONE],
            "line-width": ["interpolate", ["linear"], ["zoom"], 4, 1.2, 8, 2.4],
            "line-dasharray": [2, 2],
            "line-opacity": 0.75,
          },
        });
        styleReliefAcrossTerritory(map);
        map.addLayer({
          id: "province-label",
          type: "symbol",
          source: "province-labels",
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
          // Only the numbered legionary regions. A short real name such as Asia
          // would otherwise be drawn once per part of its multipolygon.
          filter: ["in", ["get", "name"], ["literal", ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"]]],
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
        map.setFilter("group-fill", ["==", ["get", "displayGroup"], empGroup]);
      }

      const roadDim = highlight.allRoads ? "all" : highlight.roadClass;
      styleCityRoadHighlight(map, roadDim);
      styleOverviewRoads(map, obliqueView.current && !sceneVisible.current, roadDim);

      const cityFc: GeoJSON.FeatureCollection = {
        type: "FeatureCollection",
        features: plottedCities.current.map((c) => ({
            type: "Feature",
            properties: {
              ...c,
              central: CENTRAL_CITIES.has(c.ancient),
              label:
                c.ancient === "Roma" || c.ancient.includes("Dummy")
                  ? ""
                  : cityLabel(c.nameBefore && c.nameSwitchYear != null && year < c.nameSwitchYear ? c.nameBefore : c.displayName ?? c.ancient),
              roma: c.ancient === "Roma" ? 1 : 0,
              // After its destruction the site stays on the map as ruins, not as a living city.
              ruin: c.ruinFrom != null && year >= c.ruinFrom ? 1 : 0,
              obliqueName: c.ancient.split(" (")[0],
              obliqueLandmark: /^(London@Londinium|Tunis@Carthago|Milan@Mediolanum|Rome@Roma|Istanbul@Byzantium|Alexandria@Alexandria|Antakya@Antiochia|Córdoba@Corduba|Athens@Athenae|Tarragona@Tarraco|Lyon@Lugdunum|Thessaloniki@Thessalonica|Lebda@Lepcis Magna)$/.test(`${c.modern}@${c.ancient.split(" (")[0]}`),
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
              ["==", ["get", "ruin"], 1],
              "#8d6a4a",
              "#323a48",
            ],
            // Matches production exactly: the ramp tops out at 17.83 km2, and every
            // plotted city is at 25 km2 or more, so all dots are drawn at 15.2 px.
            "circle-radius": [
              "interpolate",
              ["linear"],
              ["coalesce", ["get", "area"], 0.5],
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
            "circle-stroke-color": ["case", ["all", ["get", "central"], ["!=", ["get", "roma"], 1]], "#efbf61", "#d4d4d4"],
            "circle-stroke-width": ["case", ["all", ["get", "central"], ["!=", ["get", "roma"], 1]], 2.1, 0.6],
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
            "symbol-sort-key": ["-", 0, ["+", ["coalesce", ["get", "area"], 0], ["case", ["get", "central"], 30, 0]]],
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

      const roma = plottedCities.current.find(city => city.ancient === "Roma");
      const datedEvents = events.filter(e => e.lat != null && e.lon != null && isDatedBy(e.eventYear, year));
      // Group closely spaced Roman events only. Keep the original feature and its coordinates.
      const atRome = (e: MapEvent) => !!roma && Math.hypot((e.lon! - roma.lon) * 0.744, e.lat! - roma.lat) < 0.08;
      const romeEvents = datedEvents.filter(atRome).sort((a, b) => (a.eventYear ?? 0) - (b.eventYear ?? 0));
      if (eventsVisible && !active3D && !sceneVisible.current && roma && romeEvents.length) {
        if (!romaEventMarker.current) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "roma-event-group";
          const count = document.createElement("span");
          count.className = "roma-event-count";
          count.setAttribute("aria-hidden", "true");
          button.append(groupedEventPin(), count);
          romaEventMarker.current = new maplibregl.Marker({ element: button, offset: [-31, -26], anchor: "center", rotationAlignment: "viewport", pitchAlignment: "viewport" }).setLngLat([roma.lon, roma.lat]).addTo(map);
        }
        const marker = romaEventMarker.current;
        marker.setLngLat([roma.lon, roma.lat]);
        const button = marker.getElement();
        button.querySelector(".roma-event-count")!.textContent = String(romeEvents.length);
        button.setAttribute("aria-label", `${romeEvents.length} ${romeEvents.length === 1 ? "event" : "events"} at Rome`);
        button.setAttribute("aria-haspopup", "dialog");
        const showEvents = (trigger?: EventTipTrigger) => {
          const r = button.getBoundingClientRect();
          hoverRefs.current.onHoverCity(null);
          hoverRefs.current.onHoverEvent(romeEvents, { x: r.left + r.width / 2, y: r.top + r.height / 2 }, trigger);
        };
        button.onpointerenter = e => { if (e.pointerType === "mouse") showEvents(); };
        button.onpointerleave = e => { if (e.pointerType === "mouse") hoverRefs.current.onHoverEvent(null); };
        button.onmousemove = e => e.stopPropagation();
        button.onclick = e => {
          e.stopPropagation();
          showEvents({ activated: true, keyboardOpener: e.detail === 0 ? button as HTMLButtonElement : undefined });
        };
      } else {
        romaEventMarker.current?.remove();
        romaEventMarker.current = null;
      }
      const eventFc: GeoJSON.FeatureCollection = {
        type: "FeatureCollection",
        features: datedEvents.map(e => ({
          type: "Feature",
          properties: { ...e, atRome: atRome(e) },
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
              "icon-size": 1.03,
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
              "text-size": ["interpolate", ["linear"], ["zoom"], 3, 16, 9, 19],
              "text-offset": [0, 1.25],
              "text-font": ["Noto Sans Bold"],
              "text-allow-overlap": true,
            },
            paint: { "text-color": "#7c332c", "text-halo-color": "#fffdf6", "text-halo-width": 1.3 },
          });
          if (obliqueView.current && !sceneVisible.current) styleObliqueMapDetails(map, true);
          for (const id of CITY_HIT_LAYERS) if (map.getLayer(id) && (!citiesVisibility.current || sceneVisible.current)) {
            map.setLayoutProperty(id, "visibility", "none");
          }
        };
        if (map.hasImage("roma-coin")) addRoma();
        else {
          void map.loadImage(asset("images/rome-eagle-badge.png")).then((img) => {
            if (!map.hasImage("roma-coin")) map.addImage("roma-coin", img.data, { pixelRatio: 4 });
            addRoma();
          });
        }
      }

      if (!map.getLayer("events")) {
        addEventPinImage(map);
        map.addLayer({
          id: "events",
          type: "symbol",
          source: "events",
          filter: ["!", ["get", "atRome"]],
          layout: {
            "icon-image": "event-pin",
            "icon-anchor": "bottom",
            "icon-size": ["interpolate", ["linear"], ["zoom"], 3, 0.67, 8, 0.87],
            "icon-allow-overlap": true,
            "icon-ignore-placement": true,
            "icon-pitch-alignment": "viewport",
            "icon-rotation-alignment": "viewport",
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
        roadDim ? 0.15 : 1,
      ]);
      const focused = active3D || sceneVisible.current;
      if (focused || !eventsVisible || lastArrivalYear.current !== year) clearEventPulses();
      if (lastArrivalYear.current !== year) {
        lastArrivalYear.current = year;
        if (eventsVisible && !focused && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const seen = seenEvents.current ??= readSeenEvents();
          const arrivals = datedEvents.filter(event => event.eventYear === year);
          // A pulse only means something where the reader can see it. Leave an
          // event unmarked until it has pulsed inside the visible map window, and
          // wait for the camera to settle first, so an arrival the reader never
          // saw still pulses the next time they reach that year.
          const box = map.getContainer().getBoundingClientRect();
          const left = Math.max(box.left, 0);
          const right = Math.min(box.right, window.innerWidth);
          const top = Math.max(box.top, 0);
          const bottom = Math.min(box.bottom, window.innerHeight);
          const onScreen = (lon: number, lat: number) => {
            const point = map.project([lon, lat]);
            const x = point.x + box.left;
            const y = point.y + box.top;
            return x >= left && x <= right && y >= top && y <= bottom;
          };
          let widened = false;
          const pulseArrivals = (attempt: number) => {
            if (lastArrivalYear.current !== year) return;
            if (map.isMoving() && attempt < 14) {
              window.setTimeout(() => pulseArrivals(attempt + 1), 220);
              return;
            }
            const pulsed: string[] = [];
            let romePulse = false;
            const unseen = arrivals.filter(event => !seen.has(event.id ?? JSON.stringify([event.eventYear, event.lat, event.lon, event.event])));
            const outside = unseen.filter(event => {
              const grouped = atRome(event) && !!roma && !!romaEventMarker.current;
              const point: [number, number] = grouped ? [roma.lon, roma.lat] : [event.lon!, event.lat!];
              return !onScreen(point[0], point[1]);
            });
            // An arrival the reader cannot see is not an announcement. Widen the
            // camera just enough to hold it, inside the empire bounds, and let the
            // retry above pulse once the move has settled.
            if (outside.length && !widened) {
              widened = true;
              const view = map.getBounds();
              const bounds = new maplibregl.LngLatBounds(
                [view.getWest(), view.getSouth()],
                [view.getEast(), view.getNorth()],
              );
              for (const event of outside) {
                const grouped = atRome(event) && !!roma && !!romaEventMarker.current;
                const point: [number, number] = grouped ? [roma.lon, roma.lat] : [event.lon!, event.lat!];
                bounds.extend(point);
              }
              const padded = new maplibregl.LngLatBounds(
                [Math.max(bounds.getWest(), MAP_BOUNDS.minLon), Math.max(bounds.getSouth(), MAP_BOUNDS.minLat)],
                [Math.min(bounds.getEast(), MAP_BOUNDS.maxLon), Math.min(bounds.getNorth(), MAP_BOUNDS.maxLat)],
              );
              const canvasSide = Math.min(map.getContainer().clientWidth, map.getContainer().clientHeight);
              map.fitBounds(padded, { padding: Math.max(48, Math.round(canvasSide * 0.09)), duration: 700, maxZoom: map.getZoom() });
              window.setTimeout(() => pulseArrivals(attempt + 1), 260);
              return;
            }
            for (const event of arrivals) {
              const id = event.id ?? JSON.stringify([event.eventYear, event.lat, event.lon, event.event]);
              if (seen.has(id)) continue;
              const grouped = atRome(event) && !!roma && !!romaEventMarker.current;
              const point: [number, number] = grouped ? [roma.lon, roma.lat] : [event.lon!, event.lat!];
              if (!onScreen(point[0], point[1])) continue;
              if (grouped && romePulse) continue;
              if (grouped) romePulse = true;
              seen.add(id);
              pulsed.push(id);
              const node = document.createElement("span");
              node.className = "map-event-arrival";
              node.dataset.arrival = grouped ? "rome" : "pin";
              node.setAttribute("aria-hidden", "true");
              const ring = document.createElement("span");
              node.append(ring, ring.cloneNode() as HTMLSpanElement);
              const marker = new maplibregl.Marker({ element: node, offset: grouped ? [-31, -26] : [0, -9],
                anchor: "center", rotationAlignment: "viewport", pitchAlignment: "viewport" }).setLngLat(point).addTo(map);
              const timeout = window.setTimeout(() => {
                marker.remove();
                eventPulses.current = eventPulses.current.filter(pulse => pulse.marker !== marker);
              }, 1900);
              eventPulses.current.push({ marker, timeout });
            }
            if (pulsed.length) {
              try { sessionStorage.setItem(EVENT_PULSE_SESSION, JSON.stringify([...seen])); } catch { /* In-memory fallback. */ }
            }
          };
          pulseArrivals(0);
        }
      }
      updateTerritoryHatches(map, lateGap, highlight, focused || !polygonsVisible);
      const setVisible = (id: string, visible: boolean) => {
        if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", visible ? "visible" : "none");
      };
      const showPolygons = polygonsVisible && !focused;
      setVisible("territory-context", !polygonsVisible && !focused);
      setVisible("events", eventsVisible && !focused);
      for (const id of ["province-fill", "province-line", "province-hatch-attribution", "province-hatch-control"]) setVisible(id, showPolygons);
      setVisible("province-label", showPolygons && !obliqueView.current);
      // The I-XI labels are Augustus' regiones Italiae (7 BC). Before that the
      // peninsula carries the single Italia label from the province-label layer,
      // so the numeral exclusion only applies from 7 BC on.
      setVisible("legion-label", showPolygons && !obliqueView.current && year >= -7);
      if (map.getLayer("province-label")) {
        map.setFilter("province-label", year >= -7
          ? ["!", ["in", ["get", "name"], ["literal", ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"]]]]
          : ["!=", ["get", "label"], ""]);
      }
      setVisible("group-fill", showPolygons && showGroup);
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.id.startsWith("city3d-street-")) setVisible(layer.id, roadsVisible && focused);
      }
      for (const id of ["major-road-kerb", "major-roads", "minor-road-kerb", "minor-roads", "approximate-roads"]) setVisible(id, roadsVisible && !focused);
      for (const id of CITY_HIT_LAYERS) {
        if (focused && citiesVisible) continue;
        const onGlobe = id.startsWith("oblique-");
        const flatOnly = id === "cities" || id === "city-labels";
        setVisible(id, citiesVisible && (onGlobe ? oblique : !flatOnly || !oblique));
      }
      // The two city layers share one source, so the split is a filter rather
      // than a visibility switch: settlements are the ordinary places, major
      // cities are the curated medallion set. Rome's badge follows the major
      // cities. The globe view keeps the combined behaviour (see empireOblique).
      const cityGroups = ["any",
        ["all", ["!", ["get", "central"]], settlementsVisible],
        ["all", ["get", "central"], majorCitiesVisible]] as unknown as FilterSpecification;
      if (map.getLayer("cities")) map.setFilter("cities", cityGroups);
      if (map.getLayer("city-labels")) map.setFilter("city-labels", cityGroups);
      if (!focused && !majorCitiesVisible) {
        setVisible("roma-coin", false);
        setVisible("roma-label", false);
      }
      setObliqueCityGroups(settlementsVisible, majorCitiesVisible);
      if (oblique && !focused) styleObliqueMapDetails(map, true);
      refreshScene.current();
    };

    if (map.getSource("cities") || map.isStyleLoaded()) apply();
    else map.once("load", apply);
    return () => { map.off("load", apply); };
  }, [provinces, roads, cities, events, year, highlight, empGroup, lateGap, active3D, polygonsVisible, roadsVisible, settlementsVisible, majorCitiesVisible, eventsVisible, oblique]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const hitLayers = () => CITY_HIT_LAYERS.filter(id => map.getLayer(id));
    const onMove = (e: MapMouseEvent, eventOnly = false) => {
      if (sceneVisible.current || (!eventOnly && map.isMoving())) {
        onDismissMapTip();
        return;
      }
      const hits = map.queryRenderedFeatures(e.point, {
        layers: ["events", ...hitLayers()].filter(id => map.getLayer(id)),
      });
      const canvas = map.getCanvas().getBoundingClientRect();
      const point = { x: canvas.left + e.point.x, y: canvas.top + e.point.y };
      const eventsAtPoint = new globalThis.Map<string, MapEvent>();
      for (const hit of hits) {
        if (hit.layer.id !== "events") continue;
        const event = hit.properties as unknown as MapEvent;
        if (isDatedBy(event.eventYear, selectedYear.current)) eventsAtPoint.set(event.id ?? event.event, event);
      }
      const city = eventOnly ? undefined : hits.find(h => CITY_HIT_LAYERS.includes(h.layer.id)
        && plottedCities.current.some(city => city.ancient === h.properties.ancient));
      if (eventsAtPoint.size && (!obliqueView.current || !city)) {
        onHoverEvent([...eventsAtPoint.values()].sort((a, b) => (a.eventYear ?? 0) - (b.eventYear ?? 0)), point, eventOnly ? { activated: true } : undefined);
        onHoverCity(null);
        return;
      }
      if (city) {
        onHoverCity(city.properties as unknown as City, point);
        onHoverEvent(null);
        return;
      }
      onHoverEvent(null);
      onHoverCity(null);
    };
    const onClick = (e: MapMouseEvent) => {
      monumentPopup.current?.remove();
      if (sceneVisible.current) {
        const layers = map.getStyle().layers.map(layer => layer.id).filter(id => /^city3d-(landmarks|track|open|outline-fill|outline|labels|gate-labels|landmark-points):/.test(id));
        const hitBox: [maplibregl.PointLike, maplibregl.PointLike] = [
          [e.point.x - 7, e.point.y - 7], [e.point.x + 7, e.point.y + 7],
        ];
        const targets = layers.length ? map.queryRenderedFeatures(hitBox, { layers }).filter(feature => feature.properties?.monumentId) : [];
        // Nearby sites can share the hit box. Pick the nearest marker when tapped.
        const distance = (feature: (typeof targets)[number]) => {
          if (!feature.layer.id.startsWith("city3d-landmark-points:") || feature.geometry.type !== "Point") return Infinity;
          const [lng, lat] = feature.geometry.coordinates;
          return map.project([lng, lat]).dist(e.point);
        };
        const near = targets.filter(feature => distance(feature) < 6).sort((a, b) => distance(a) - distance(b))[0];
        const hit = near ?? targets[0];
        const name = hit?.layer.id.split(":", 2)[1];
        const detail = name && CITY_MONUMENTS[name]?.find(entry => entry.id === hit?.properties.monumentId);
        if (name && detail && showMonumentAtYear(name, detail.from, selectedYear.current, detail.until)) {
          const card = document.createElement("div");
          const title = document.createElement("strong");
          title.textContent = `${detail.title} · ${detail.dateLabel}`;
          const note = document.createElement("p");
          note.textContent = detail.dateNote;
          const source = document.createElement("a");
          source.href = detail.source;
          source.target = "_blank";
          source.rel = "noreferrer";
          source.textContent = "Date source";
          card.append(title, note, source);
          if (detail.locationSource) {
            const location = document.createElement("a");
            location.href = detail.locationSource;
            location.target = "_blank";
            location.rel = "noreferrer";
            location.textContent = "Location source";
            card.append(document.createTextNode(" · "), location);
          }
          if (detail.formSource) {
            const form = document.createElement("a");
            form.href = detail.formSource;
            form.target = "_blank";
            form.rel = "noreferrer";
            form.textContent = "Reconstruction source";
            card.append(document.createTextNode(" · "), form);
          }
          const closer: [number, number] | undefined = detail.mass?.center ??
            (detail.id === "colosseum" ? [12.49232, 41.89025] : undefined);
          if (closer && !detail.formSource) {
            const inspect = document.createElement("button");
            inspect.type = "button";
            inspect.className = "monument-inspect";
            inspect.textContent = "Look closer";
            inspect.addEventListener("click", () => {
              monumentPopup.current?.remove();
              map.easeTo({ center: closer, zoom: detail.id === "colosseum" ? 16.45 : 16.65, pitch: 53,
                padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 550 });
            });
            card.append(inspect);
          }
          // Keep source links and the close control clear of the city footer on phones.
          const viewport = map.getCanvas();
          const vertical = e.point.y > viewport.clientHeight * 0.46 ? "bottom" : "top";
          const horizontal = e.point.x < 120 ? "-left" : e.point.x > viewport.clientWidth - 120 ? "-right" : "";
          const venueSources = !!detail.formSource && viewport.clientWidth <= 550;
          const anchor = !venueSources && viewport.clientWidth <= 550 ? `${vertical}${horizontal}` as maplibregl.PositionAnchor : undefined;
          monumentPopup.current = new maplibregl.Popup({ className: venueSources ? "iberia-conquest-note venue-source-popup" : "iberia-conquest-note", anchor, closeOnClick: false, closeOnMove: true, maxWidth: "225px", offset: 8 })
            .setLngLat(e.lngLat).setDOMContent(card).addTo(map);
          return;
        }
        const routes = map.getStyle().layers.map(layer => layer.id).filter(id => /^city3d-aqueduct-(line|label):/.test(id));
        const route = routes.length ? map.queryRenderedFeatures(hitBox, { layers: routes })[0] : undefined;
        const detailRoute = route?.properties as AqueductProperties | undefined;
        if (detailRoute && detailRoute.from <= selectedYear.current) {
          const card = document.createElement("div");
          aqueductDetails(card, detailRoute, `${detailRoute.name} · AD ${detailRoute.from}`);
          monumentPopup.current = new maplibregl.Popup({ className: "iberia-conquest-note", closeOnClick: false, closeOnMove: true, maxWidth: "240px", offset: 8 })
            .setLngLat(e.lngLat).setDOMContent(card).addTo(map);
          return;
        }
      }
      if (!sceneVisible.current && map.getLayer("roma-coin")) {
        const roma = plottedCities.current.find(city => city.ancient === "Roma");
        if (roma && map.project([roma.lon, roma.lat]).dist(e.point) < 13
            && map.queryRenderedFeatures(e.point, { layers: ["roma-coin"] }).length) {
          territoryPopup.current?.remove();
          void openCity(map, roma);
          return;
        }
      }
      cityRequest.current++;
      const hits = map.queryRenderedFeatures(e.point, {
        layers: [...hitLayers(), "events", "province-fill", LATE_GAP_LAYER].filter(id => map.getLayer(id)),
      });
      territoryPopup.current?.remove();
      const cityHits = hits.filter(hit => CITY_HIT_LAYERS.includes(hit.layer.id)
        && plottedCities.current.some(city => city.ancient === hit.properties.ancient));
      // The city marker or its label wins over any aqueduct crossing the same spot.
      // Aqueducts still open normally where there is no city target.
      if (!cityHits.length) {
        const overviewRoutes = empireAqueductHits(map, [[e.point.x - 5, e.point.y - 5], [e.point.x + 5, e.point.y + 5]], selectedYear.current);
        if (overviewRoutes.length) {
          const card = document.createElement("div");
          overviewRoutes.forEach((route, i) => {
            if (i) card.append(document.createElement("hr"));
            aqueductDetails(card, route, `${route.place} · ${route.name} · ${route.era}`);
          });
          monumentPopup.current = new maplibregl.Popup({ className: "iberia-conquest-note", closeOnClick: false, closeOnMove: true, maxWidth: "250px", offset: 8 })
            .setLngLat(e.lngLat).setDOMContent(card).addTo(map);
          return;
        }
      }
      const datedEventHits = hits.filter(hit => hit.layer.id === "events"
        && isDatedBy(hit.properties.eventYear, selectedYear.current));
      const pinBodyHit = datedEventHits.some(hit => hit.geometry.type === "Point"
        && e.point.y < map.project(hit.geometry.coordinates as [number, number]).y - 3);
      // The body of a pin beats overlapping city labels. Keep the city point at
      // its anchor tappable even when a pin ends at the very same coordinate.
      const onCityDot = cityHits.some(hit => !hit.layer.id.endsWith("label")
        && !hit.layer.id.endsWith("labels") && hit.geometry.type === "Point"
        && map.project(hit.geometry.coordinates as [number, number]).dist(e.point) <= 4);
      if (!sceneVisible.current && datedEventHits.length && (pinBodyHit || !onCityDot)) {
        const picked = datedEventHits
          .map(hit => hit.properties as unknown as MapEvent)
          .sort((a, b) => (a.eventYear ?? 0) - (b.eventYear ?? 0));
        const target = picked.find(entry => entry.lat != null && entry.lon != null);
        if (target) {
          openEventFocus(map, target);
          return;
        }
        onMove(e, true);
        return;
      }
      if (!cityHits.length) {
        const province = !sceneVisible.current && !datedEventHits.length
          ? hits.find((hit) => hit.layer.id === "province-fill")?.properties as ProvinceProps | undefined
          : undefined;
        const missingAttribution = province?.group == null && !!province?.sourceScope;
        const sourceGap = !province && !datedEventHits.length && !sceneVisible.current &&
          !liveHighlight.current.emperor && liveHighlight.current.group !== "Empire"
          ? hits.find(hit => hit.layer.id === LATE_GAP_LAYER)?.properties as LateGapProperties | undefined
          : undefined;
        if (sourceGap) {
          onDismissMapTip();
          const card = document.createElement("div");
          const heading = document.createElement("strong");
          heading.textContent = sourceGap.name;
          const note = document.createElement("p");
          note.textContent = sourceGap.kind === "control"
            ? "The AWMC outline includes the island, but Roman objects show contact and trade, not direct occupation. Excluded from story-map totals."
            : "Reconstructed AD 117 extent only. No province, ruler or acquisition date is assigned; not included in story-map totals.";
          const methods = document.createElement("a");
          methods.href = asset("data/story-border-method.html");
          methods.target = "_blank";
          methods.rel = "noreferrer";
          methods.textContent = "Regional border notes";
          card.append(heading, note, methods);
          // Near the top of a narrow map, put the note below its pin so the
          // Aqueducts key and map controls cannot cover the heading or close button.
          const viewport = map.getCanvas();
          const across = e.point.x < 117 ? "-left" : e.point.x > viewport.clientWidth - 117 ? "-right" : "";
          const anchor = viewport.clientWidth <= 550 && e.point.y < viewport.clientHeight * 0.57
            ? `top${across}` as maplibregl.PositionAnchor : undefined;
          territoryPopup.current = new maplibregl.Popup({ className: "iberia-conquest-note", anchor, closeOnClick: false, closeOnMove: true,
            maxWidth: "220px", offset: 8,
          }).setLngLat(e.lngLat).setDOMContent(card).addTo(map);
          return;
        }
        if (province && (missingAttribution || isMainlandIberia(province.name))) {
          const pityuses = province.name.startsWith("Pityuses · ");
          onDismissMapTip();
          const card = document.createElement("div");
          const heading = document.createElement("strong");
          heading.textContent = pityuses ? "Ibiza (Ebusus)" : missingAttribution
            ? province.displayLabel ?? province.name : "Hispania";
          const text = document.createElement("p");
          text.textContent = pityuses ? PITYUSES_NOTE : missingAttribution ? NO_CONQUEROR_NOTE : IBERIA_NOTE;
          card.append(heading, text);
          territoryPopup.current = new maplibregl.Popup({
            className: "iberia-conquest-note", closeOnClick: false, closeOnMove: true,
            maxWidth: "200px", offset: 8,
          }).setLngLat(e.lngLat).setDOMContent(card).addTo(map);
        } else {
          onMove(e, true);
        }
        return;
      }
      let best = cityHits[0];
      let bestDist = Infinity;
      for (const hit of cityHits) {
        const geom = hit.geometry;
        if (geom.type !== "Point") continue;
        const projected = map.project(geom.coordinates as [number, number]);
        const dist = (projected.x - e.point.x) ** 2 + (projected.y - e.point.y) ** 2;
        const label = hit.layer.id.endsWith("labels") || hit.layer.id === "roma-label";
        if (label && dist > 64 && bestDist > 64) { best = hit; bestDist = 64; continue; }
        if (dist < bestDist) {
          bestDist = dist;
          best = hit;
        }
      }
      const city = plottedCities.current.find((entry) => entry.ancient === best.properties?.ancient);
      if (city) void openCity(map, city);
    };
    const clearTip = () => { onHoverCity(null); onHoverEvent(null); };
    map.on("mouseout", clearTip);
    const dismissTip = () => onDismissMapTip();
    map.on("movestart", dismissTip);
    map.on("mousemove", onMove);
    map.on("click", onClick);
    const onEnterCity = () => { map.getCanvas().style.cursor = "pointer"; };
    const onLeaveCity = () => { map.getCanvas().style.cursor = ""; };
    for (const id of CITY_HIT_LAYERS) {
      map.on("mouseenter", id, onEnterCity);
      map.on("mouseleave", id, onLeaveCity);
    }
    return () => {
      map.off("mouseout", clearTip);
      map.off("movestart", dismissTip);
      map.off("mousemove", onMove);
      map.off("click", onClick);
      for (const id of CITY_HIT_LAYERS) {
        map.off("mouseenter", id, onEnterCity);
        map.off("mouseleave", id, onLeaveCity);
      }
    };
  }, [onHoverCity, onHoverEvent, onDismissMapTip]);

  return (
    <div className="empire-map" data-city-story={active3D && !!(shortStory || identityCity)} data-buildings-active={active3D} data-oblique={oblique} data-cities-visible={citiesVisible}>
      <div className="map-canvas" ref={ref} />
      <div className="empire-camera-tools">
        {mapReady && !active3D && <div className="map-layer-panel" data-expanded={layersExpanded} data-mobile={mobileMap}
          onKeyDown={event => {
            if (event.key !== "Escape" || !layersExpanded) return;
            event.stopPropagation();
            setLayersExpanded(false);
            layerButton.current?.focus();
          }}>
          <button ref={layerButton} type="button" className="map-layer-collapse" aria-expanded={layersExpanded}
            aria-controls="map-layer-switches" aria-label={layersExpanded ? "Collapse map layers" : "Expand map layers"}
            title={layersExpanded ? "Collapse map layers" : "Expand map layers"} onClick={() => setLayersExpanded(on => !on)}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d={mobileMap
              ? (layersExpanded ? "m5 5 10 10M15 5 5 15" : "M3 5h14M3 10h14M3 15h14")
              : (layersExpanded ? "m12 4-6 6 6 6" : "m8 4 6 6-6 6")} /></svg>
          </button>
          <div id="map-layer-switches" className="map-layer-stack" role="group" aria-label="Map layers" hidden={!layersExpanded}>
            <LayerSwitch label="3D" checked={oblique} onChange={toggleOblique} />
            <LayerSwitch label="Polygons" checked={polygonsVisible} onChange={() => { territoryPopup.current?.remove(); setPolygonsVisible(on => !on); }} />
            <LayerSwitch label="Roads" road checked={roadsVisible} onChange={() => setRoadsVisible(on => !on)} />
            <LayerSwitch label="Aqueducts" checked={!!empireAqueducts && aqueductOverview} aqueduct disabled={!empireAqueducts} onChange={() => { monumentPopup.current?.remove(); setAqueductOverview(on => !on); }} />
            <LayerSwitch label="Settlements" checked={settlementsVisible} onChange={() => {
              cityRequest.current++;
              hoverRefs.current.onDismissMapTip();
              setSettlementsVisible(on => !on);
            }} />
            <LayerSwitch label="Major cities" gold checked={majorCitiesVisible} onChange={() => {
              cityRequest.current++;
              hoverRefs.current.onDismissMapTip();
              setMajorCitiesVisible(on => !on);
            }} />
            <LayerSwitch label="Mountains" checked={mountainsVisible} onChange={() => setMountainsVisible(on => !on)} />
            <LayerSwitch label="Events" event checked={eventsVisible} onChange={() => {
              hoverRefs.current.onDismissMapTip();
              setEventsVisible(on => !on);
            }} />
            {aqueductLoadFailed && <span className="map-layer-error" role="status">Aqueduct layer unavailable</span>}
          </div>
        </div>}
        {active3D && <button type="button" className="map-exit-city" onClick={exitCity}>Back</button>}
        {eventFocus && !active3D && <button type="button" className="map-exit-city map-event-back" style={mobileMap ? { position: "fixed", left: 12, bottom: 16, zIndex: 8 } : undefined} onClick={exitEventFocus}>Back</button>}
        {showReset && !active3D && !eventFocus && <button type="button" className="map-reset" onClick={goToOverview}>Reset map</button>}
      </div>
      {active3D && cityIdentity && (cityCardOpen
        ? <div id="city-identity-card" className={`city-identity${shortStory || identityCity ? " has-city-story" : ""}`} data-city-card="open">
            <div className="city-identity-head">
              <button type="button" className="city-identity-close" aria-label="Hide city description" title="Hide city description"
                aria-controls="city-identity-card" onClick={() => { restoreCardToggleFocus.current = true; setCityCardOpen(false); }}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
              </button>
              <div>{identity === "Pompeii" && !showMonumentAtYear("Pompeii", -Infinity, year) ? "Pompeii site" : (identityCity ? cityCatalogueName(identityCity) : CITY_MONUMENT_NAMES[identity] ?? cityLabel(identity))}</div>
            </div>
            {shortStory && <><p>{shortStory.text}</p><a href={shortStory.source} target="_blank" rel="noreferrer">Story source</a></>}
            {canVisitVenue && cityVenue && <button type="button" className="city-venue-action" onClick={visitVenue}>{atVenue ? "Back to city" : cityVenue.caption}</button>}
            {identityCity && (mobileMap ? <CityCatalogueMobile key={identity} city={identityCity} /> : <CityCatalogue city={identityCity} />)}
          </div>
        : <button ref={cityCardToggle} type="button" className="city-identity-toggle" aria-label="Show city description" title="Show city description"
            aria-expanded={false} aria-controls="city-identity-card" data-city-card="closed" onClick={() => setCityCardOpen(true)}>
            <img src={asset("images/i-button.png")} alt="" />
          </button>)}
      {(sceneStatus || cityLoading) && <div className="city3d-status" role="status">{sceneStatus || "Loading the city…"}</div>}
      {pompeiiSite && siteTag && (
        <div className="city3d-site-tag" style={{ left: siteTag.x, top: siteTag.y }} role="note">
          Pompeii{year >= 79 ? " · buried AD 79" : ""}
        </div>
      )}
      {active3D && identity === "Pompeii" && year >= 79 && (
        <div className="city3d-note" role="note">
          Vesuvius buried Pompeii in AD 79. The dashed line marks the site; the excavated street grid and the trees drawn over it are illustrative, not the town as it stood at this date.
          {" "}<a href="https://pompeiisites.org/en/archaeological-park-of-pompeii/press-kit/" target="_blank" rel="noreferrer">Source</a>
        </div>
      )}
      {active3D && identity === "Hierosolyma" && year >= 70 && (
        <div className="city3d-note" role="note">
          Jerusalem was taken and destroyed in AD 70, so the city is drawn as ruins here. The Legio X Fretensis camp is an approximate site: no remains of it are securely identified and its extent is still debated.
          {" "}<a href="https://www.cambridge.org/core/books/rome-an-empire-of-many-nations/camp-of-the-legion-x-fretensis-and-the-starting-point-of-aelia-capitolina/AF8DA85224D4C1F7AC1A180A2CA7B3E3" target="_blank" rel="noreferrer">Source</a>
        </div>
      )}
      <div className={active3D && (aqueductsThisYear.length || (aqueductOverview && empireAqueducts)) ? "map-relief-credit aqueduct-relief-credit" : "map-relief-credit"}>
        {/* On a phone this line runs across the bottom of the map. It folds behind
            a small Credits button there and stays open on wider screens. */}
        <button type="button" className="map-relief-credit-toggle" aria-expanded={creditOpen} onClick={() => setCreditOpen(open => !open)}>Credits</button>
        <span className="map-relief-credit-body" data-open={creditOpen}>
        <a href="https://openmaptiles.org/schema/#landcover">Modern water and land cover: OSM / OpenMapTiles</a>
        {(mountainsVisible || active3D) && <> · <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Elevation: Mapzen</a></>}
        {active3D && (aqueductsThisYear.length > 0 || (aqueductOverview && empireAqueducts)) && <> · Dashed aqueducts: approximate routes · <a href={asset(aqueductOverview ? AQUEDUCT_FILE : "data/city-aqueducts.v1.geojson")}>AWMC / OSM · ODbL</a></>}
        {active3D && scenes.some(scene => scene.name === "Roma" && scene.roads?.features.length) && <> · Paved consular roads: approximate courses</>}
        {active3D && scenes.some(scene => scene.trees?.features.length) && <> · Houses and trees: illustrative</>}
        {active3D && year >= 80 && scenes.some(scene => scene.name === "Roma") && <> · <a href="https://www.colosseum.how/3d-model">3D model: Colosseum.how</a></>}
        {active3D && scenes.some(scene => scene.name !== "Pompeii" || showMonumentAtYear("Pompeii", -Infinity, year)) && <> · Simulated blocks{datedScene ? ", landmark models" : ""} · <a href="https://www.openstreetmap.org/copyright">© OSM (ODbL)</a></>}
        </span>
      </div>
      {eventFocus && !active3D && eventAnimationKind(eventFocus) && (
        <EventAnimation map={mapRef.current} event={eventFocus} />
      )}
    </div>
  );
}

function upsertSource(map: Map, id: string, data: GeoJSON.GeoJSON) {
  const src = map.getSource(id) as maplibregl.GeoJSONSource | undefined;
  if (src) src.setData(data);
  else map.addSource(id, { type: "geojson", data });
}

function isDimProvince(p: ProvinceProps, h: Highlight): boolean {
  const dimEmperor = h.dimEmperor ?? h.emperor;
  if (dimEmperor && p.emperor !== dimEmperor) return true;
  if (h.group && territoryDisplayGroup(p.group) !== h.group) return true;
  return false;
}



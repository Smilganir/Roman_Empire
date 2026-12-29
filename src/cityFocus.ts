import { LngLat, Point, type Map } from "maplibre-gl";
import type { CityScene } from "./city3d";
import { CITY_MONUMENTS } from "./cityMonuments";

const PITCH = 52;
const POINT_ZOOM = 13.8;
const EMPTY_PADDING = { top: 0, right: 0, bottom: 0, left: 0 };

/**
 * Cities whose aqueduct label needs room in the phone frame. Their mapped course
 * reaches the town from outside the built outline, so a frame fitted to the
 * outline alone cuts the approach and its label off at the edge of the screen.
 */
const AQUEDUCT_LABEL_ROOM = new Set(["Mogontiacum"]);

/**
 * The point the aqueduct label hangs on, pushed further out along the approach so
 * the label text has screen room inside the frame rather than beyond its edge.
 */
function aqueductLabelRoom(scene: CityScene | null, name: string, narrow: boolean): LngLat[] {
  if (!narrow || !AQUEDUCT_LABEL_ROOM.has(name)) return [];
  const cy = scene?.center?.[1] ?? 0;
  const kx = 111320 * Math.cos((cy * Math.PI) / 180), ky = 110540;
  const room = 300; // metres of room for the label text beyond the point it hangs on
  const frame: LngLat[] = [];
  for (const route of scene?.aqueducts?.features ?? []) {
    if (route.geometry.type !== "LineString") continue;
    const path = route.geometry.coordinates as [number, number][];
    if (path.length < 2) continue;
    const last = path[path.length - 1], before = path[path.length - 2];
    const span = Math.hypot((last[0] - before[0]) * kx, (last[1] - before[1]) * ky);
    if (!(span > 0)) continue;
    const ux = (last[0] - before[0]) / span, uy = (last[1] - before[1]) / span;
    const reach = Math.min(70, span) + room;
    frame.push(new LngLat(last[0] - ux * reach, last[1] - uy * reach));
  }
  return frame;
}

export function cityFocusCamera(map: Map, point: LngLat, scene: CityScene | null, name: string) {
  const points: LngLat[] = [];
  const collect = (positions: unknown) => {
    if (!Array.isArray(positions)) return;
    if (typeof positions[0] === "number" && typeof positions[1] === "number") {
      if (Number.isFinite(positions[0]) && Number.isFinite(positions[1])) points.push(new LngLat(positions[0], positions[1]));
    } else positions.forEach(collect);
  };
  const focusSites = name === "Caesarea Maritima" || name === "Sparta";
  const focusFeatures = focusSites ? [...(scene?.landmarks.features ?? []), ...(scene?.labels.features ?? [])] : scene?.boundary.features;
  for (const { geometry } of focusFeatures ?? []) {
    if (geometry && "coordinates" in geometry) collect(geometry.coordinates);
  }
  if (name === "Hierosolyma") {
    for (const { geometry } of scene?.labels.features ?? []) {
      if (geometry.type === "Point") collect(geometry.coordinates);
    }
  }
  // Frame the actual monuments in the foreground and look along the rising ground.
  // Padding reserves the upper part of the map for the ridge without offsetting
  // the camera's elevation anchor away from the site.
  const hillside = name === "Heliopolis (Syria)" ? { bearing: 105, zoom: 15.05, pitch: 71 }
    : name === "Gerasa" ? { bearing: -65, zoom: 14.8, pitch: 70 } : null;
  if (hillside) {
    const sites = (CITY_MONUMENTS[name] ?? []).flatMap(entry => entry.mass ? [entry.mass.center] : []);
    if (sites.length) {
      const center = new LngLat(sites.reduce((sum, p) => sum + p[0], 0) / sites.length, sites.reduce((sum, p) => sum + p[1], 0) / sites.length);
      return { ...hillside, center, padding: { ...EMPTY_PADDING, top: Math.round(map.getCanvas().clientHeight * 0.28) }, duration: 850 };
    }
  }
  const t = map.transform.clone();
  // MapLibre's globe switches to Mercator at city-scale zoom. Measure the
  // end of the flight, not the curved overview it starts from.
  t.setTransitionState(0, 0);
  t.setPadding(EMPTY_PADDING);
  t.setBearing(0);
  t.setPitch(PITCH);
  const w = t.width, h = t.height;
  // A narrow phone screen fits the whole outline only at a wide zoom, which turns
  // the city into a carpet of dots. Frame the built core there instead.
  const narrow = w < 550;
  const edge = narrow ? 10 : name === "Hierosolyma" ? 53 : focusSites ? 48 : 20;
  const left = edge, right = w - edge, top = w < 550 ? 70 : 90, bottom = h - 48;
  const screenCenter = new Point(w / 2, (top + bottom) / 2);
  const limits = (get: (p: LngLat) => { x: number; y: number }) => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of framePoints) {
      const { x, y } = get(p);
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
    }
    return { x0, y0, x1, y1 };
  };
  const options = { padding: EMPTY_PADDING, bearing: 0, pitch: PITCH, duration: 850 };
  if (points.length < 3 || bottom <= top || right <= left) {
    t.setZoom(Math.min(map.getMaxZoom(), POINT_ZOOM));
    t.setCenter(point);
    if (bottom > top) t.setLocationAtPoint(point, screenCenter);
    return { ...options, zoom: t.zoom, center: t.center };
  }
  const origin = new LngLat(
    (Math.min(...points.map(p => p.lng)) + Math.max(...points.map(p => p.lng))) / 2,
    (Math.min(...points.map(p => p.lat)) + Math.max(...points.map(p => p.lat))) / 2,
  );
  const framePoints = narrow
    ? points.map(p => new LngLat(origin.lng + (p.lng - origin.lng) * 0.5, origin.lat + (p.lat - origin.lat) * 0.5))
      .concat(aqueductLabelRoom(scene, name, narrow))
    : points;
  const frame = (zoom: number) => {
    t.setZoom(zoom);
    t.setCenter(origin);
    t.setLocationAtPoint(origin, screenCenter);
    for (let i = 0; i < 4; i++) {
      const { x0, y0, x1, y1 } = limits(p => t.locationToScreenPoint(p));
      const outlineCenter = new Point((x0 + x1) / 2, (y0 + y1) / 2);
      t.setLocationAtPoint(t.screenPointToLocation(outlineCenter), screenCenter);
    }
    const { x0, y0, x1, y1 } = limits(p => t.locationToScreenPoint(p));
    return { fits: x0 >= left && x1 <= right && y0 >= top && y1 <= bottom, center: t.center, zoom: t.zoom };
  };
  let lo = Math.max(map.getMinZoom(), 6), hi = Math.min(map.getMaxZoom(), 18);
  let best = frame(lo);
  for (let i = 0; i < 15; i++) {
    const test = (lo + hi) / 2;
    const candidate = frame(test);
    if (candidate.fits) { lo = test; best = candidate; } else hi = test;
  }
  return { ...options, center: best.center, zoom: best.zoom };
}

/**
 * Phone framing for a curated city: take the centre from the drawn city outline
 * instead of a hardcoded point, so a coastal or lopsided town lands in the
 * frame rather than in the water beside it. The zoom frames a fixed slice of
 * ground, because fitting a whole circuit on a phone turns the blocks into a
 * carpet of dots. Curated per-city compact cameras still win over this.
 */
const FRAME_METRES = 1100;

export function boundaryFocusCamera(map: Map, boundary: GeoJSON.FeatureCollection | undefined, bearing = 0) {
  const points: LngLat[] = [];
  const collect = (positions: unknown) => {
    if (!Array.isArray(positions)) return;
    if (typeof positions[0] === "number" && typeof positions[1] === "number") {
      if (Number.isFinite(positions[0]) && Number.isFinite(positions[1])) points.push(new LngLat(positions[0], positions[1]));
    } else positions.forEach(collect);
  };
  for (const { geometry } of boundary?.features ?? []) {
    if (geometry && "coordinates" in geometry) collect(geometry.coordinates);
  }
  if (points.length < 3) return null;
  const lngs = points.map(p => p.lng), lats = points.map(p => p.lat);
  const origin = new LngLat((Math.min(...lngs) + Math.max(...lngs)) / 2, (Math.min(...lats) + Math.max(...lats)) / 2);
  const t = map.transform.clone();
  t.setTransitionState(0, 0);
  t.setPadding(EMPTY_PADDING);
  t.setBearing(bearing);
  t.setPitch(PITCH);
  // The canvas element, not the transform, decides the width: a transform cloned
  // while the page is still laying out can report a smaller canvas.
  const width = map.getCanvas().clientWidth || t.width;
  const height = map.getCanvas().clientHeight || t.height;
  const usable = Math.max(120, width - 24);
  const top = 78, bottom = height - 54;
  if (bottom <= top) return null;
  const screenCenter = new Point(width / 2, (top + bottom) / 2);
  // MapLibre draws 512px tiles: ground metres per pixel at this latitude and zoom.
  const zoom = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(),
    Math.log2(156543.03392 * Math.cos(origin.lat * Math.PI / 180) * usable / FRAME_METRES) - 1));
  t.setZoom(zoom);
  t.setCenter(origin);
  // Sit the outline's centre where the city should read, then take the camera
  // centre back so the flight keeps that framing.
  t.setLocationAtPoint(origin, screenCenter);
  return { center: t.center, zoom, bearing, pitch: PITCH, padding: { ...EMPTY_PADDING }, duration: 850 };
}

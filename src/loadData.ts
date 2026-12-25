import { applyCorrections } from "./applyCorrections";
import { asset } from "./constants";
import type { City, Emperor, MapEvent, TimelineRow } from "./types";

type RoadClass = "Major Road" | "Minor Road";
type SnapshotRoad = { objectId: number; class: RoadClass; lengthKm: number; snapshotId: string };
type SnapshotArea = { snapshotId: string; sourceYear: number; areaKm2: number };
export type Outline = GeoJSON.FeatureCollection<GeoJSON.Polygon | GeoJSON.MultiPolygon, SnapshotArea>;
export type RoadSpans = GeoJSON.FeatureCollection<GeoJSON.LineString, SnapshotRoad>;

interface SnapshotEntry {
  id: string;
  year: number;
  label: string;
  name: string;
  datePrecision: "circa" | "year";
  outline: string;
  roads: string;
  sourceUrl: string;
  sourceRevision: string;
  inputSha256: string;
  scope: string;
}

interface Manifest {
  version: 1;
  credit: string;
  license: string;
  licenseUrl: string;
  method: string;
  roadMethod: string;
  snapshots: SnapshotEntry[];
}

export interface Snapshot {
  entry: SnapshotEntry;
  outline: Outline;
  roads: RoadSpans;
  areaKm2: number;
  roadKm: Record<RoadClass, number>;
  roadKmTotal: number;
}

export interface TimelineData {
  cities: City[];
  emperors: Emperor[];
  events: MapEvent[];
  timeline: TimelineRow[];
  stepperYears: number[];
}

export interface AppData extends TimelineData {
  manifest: Manifest;
  snapshots: Snapshot[];
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(asset(path));
  if (!res.ok) throw new Error(`Failed to load ${path}`);
  return res.json() as Promise<T>;
}

async function loadSnapshot(entry: SnapshotEntry): Promise<Snapshot> {
  const [outline, roads] = await Promise.all([
    getJson<Outline>(`data/${entry.outline}`), getJson<RoadSpans>(`data/${entry.roads}`),
  ]);
  if (!outline.features.length || outline.features.some(({ properties }) =>
    properties.snapshotId !== entry.id || properties.sourceYear !== entry.year ||
    !Number.isFinite(properties.areaKm2) || properties.areaKm2 <= 0)) {
    throw new Error(`Invalid outline for ${entry.label}`);
  }
  const areaKm2 = outline.features.reduce((total, { properties }) => total + properties.areaKm2, 0);
  const roadKm = { "Major Road": 0, "Minor Road": 0 };
  for (const { properties: p } of roads.features) {
    if (p.snapshotId !== entry.id || !(p.class in roadKm) || !Number.isFinite(p.lengthKm) || p.lengthKm <= 0) {
      throw new Error(`Invalid road span for ${entry.label}`);
    }
    roadKm[p.class] += p.lengthKm;
  }
  return { entry, outline, roads, areaKm2, roadKm, roadKmTotal: roadKm["Major Road"] + roadKm["Minor Road"] };
}

export async function loadData(): Promise<AppData> {
  const [manifest, cities, emperors, events, timeline] = await Promise.all([
    getJson<Manifest>("data/territory-snapshots.v1.json"),
    getJson<City[]>("data/cities.json"),
    getJson<Emperor[]>("data/emperors.json"),
    getJson<MapEvent[]>("data/events.json"),
    getJson<TimelineRow[]>("data/timeline.json"),
  ]);
  if (manifest.version !== 1 || !manifest.snapshots.length ||
      manifest.snapshots.some((entry, i) => i > 0 && entry.year <= manifest.snapshots[i - 1].year)) {
    throw new Error("Unsupported territory snapshot manifest");
  }
  const snapshots = await Promise.all(manifest.snapshots.map(loadSnapshot));
  const corrected = applyCorrections({ cities, emperors, events, timeline, stepperYears: [] });
  const stepperYears = [...new Set([...corrected.stepperYears, ...snapshots.map(s => s.entry.year)])].sort((a, b) => a - b);
  return { ...corrected, manifest, snapshots, stepperYears };
}

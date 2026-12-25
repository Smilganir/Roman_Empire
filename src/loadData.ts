import { applyCorrections } from "./applyCorrections";
import { asset } from "./constants";
import type {
  City,
  Emperor,
  MapEvent,
  ProvinceProps,
  Stats,
  TimelineRow,
} from "./types";

export interface TerritoryRoadProps {
  objectId: number;
  class: "Major Road" | "Minor Road";
  lengthKm: number;
  /** First dashboard year covering this span, not the age of the road. */
  territoryVisibleFrom: number;
  territoryVisibleUntil?: number;
}

interface StoryStatusNote {
  from: number;
  until: number;
  text: string;
}

interface StoryBorderPatch {
  version: number;
  region: string;
  replace: string[];
  selectableYears: number[];
  checkpoints?: Record<string, string>;
  captionOverrides?: Record<string, string>;
  statusNotes?: StoryStatusNote[];
  features: AppData["provinces"]["features"];
}

export interface AppData {
  provinces: GeoJSON.FeatureCollection<GeoJSON.Geometry, ProvinceProps>;
  roads: GeoJSON.FeatureCollection<GeoJSON.LineString, TerritoryRoadProps>;
  cities: City[];
  emperors: Emperor[];
  events: MapEvent[];
  timeline: TimelineRow[];
  stats: Stats;
  stepperYears: number[];
  storyCheckpoints: Record<string, string>;
  storyStatusNotes: StoryStatusNote[];
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(asset(path));
  if (!res.ok) throw new Error(`Failed to load ${path}`);
  return res.json() as Promise<T>;
}

export async function loadData(): Promise<AppData> {
  const [baseProvinces, roads, cities, emperors, events, timeline, stats, patch] =
    await Promise.all([
      getJson<AppData["provinces"]>("data/provinces.geojson"),
      getJson<AppData["roads"]>("data/roads-by-territory.geojson"),
      getJson<City[]>("data/cities.json"),
      getJson<Emperor[]>("data/emperors.json"),
      getJson<MapEvent[]>("data/events.json"),
      getJson<TimelineRow[]>("data/timeline.json"),
      getJson<Stats>("data/stats.json"),
      getJson<StoryBorderPatch>("data/story-border-patch.v1.json"),
    ]);
  const kept = baseProvinces.features.filter((f) => !patch.replace.includes(f.properties.name));
  if (patch.version !== 1 || baseProvinces.features.length - kept.length !== patch.replace.length) {
    throw new Error("Story border patch does not match the base data");
  }
  const provinces = { ...baseProvinces, features: [...kept, ...patch.features] };
  const app = applyCorrections({
    provinces,
    roads,
    cities,
    emperors,
    events,
    timeline,
    stats,
    stepperYears: [],
    storyCheckpoints: patch.checkpoints ?? {},
    storyStatusNotes: patch.statusNotes ?? [],
  });
  app.timeline = app.timeline.map((row) => {
    const y = Math.trunc(row.cleanYear);
    if (!row.eventTitle || row.eventTitle !== patch.captionOverrides?.[y]) return row;
    return { ...row, established: null, eventTitle: app.storyCheckpoints[y] ?? null };
  });
  app.stepperYears = [...new Set([...app.stepperYears, ...patch.selectableYears])].sort((a, b) => a - b);
  return app;
}

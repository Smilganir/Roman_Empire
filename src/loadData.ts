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
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(asset(path));
  if (!res.ok) throw new Error(`Failed to load ${path}`);
  return res.json() as Promise<T>;
}

export async function loadData(): Promise<AppData> {
  const [provinces, roads, cities, emperors, events, timeline, stats] =
    await Promise.all([
      getJson<AppData["provinces"]>("data/provinces.geojson"),
      getJson<AppData["roads"]>("data/roads-by-territory.geojson"),
      getJson<City[]>("data/cities.json"),
      getJson<Emperor[]>("data/emperors.json"),
      getJson<MapEvent[]>("data/events.json"),
      getJson<TimelineRow[]>("data/timeline.json"),
      getJson<Stats>("data/stats.json"),
    ]);
  return applyCorrections({
    provinces,
    roads,
    cities,
    emperors,
    events,
    timeline,
    stats,
    stepperYears: [],
  });
}

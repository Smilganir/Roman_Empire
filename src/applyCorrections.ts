import correctionsFile from "./data/corrections.json";
import type { AppData } from "./loadData";
import type { Emperor, TimelineRow } from "./types";
import { isTerritoryVisible, YEAR_VALUES } from "./constants";

export interface Correction {
  id: string;
  dataset: string;
  match: Record<string, unknown>;
  field: string;
  oldValue: unknown;
  newValue: unknown;
  source: string;
  note: string;
}

export const CORRECTIONS = (correctionsFile as { corrections: Correction[] }).corrections;

function matches(record: Record<string, unknown>, match: Record<string, unknown>): boolean {
  return Object.entries(match).every(([key, value]) => record[key] === value);
}

function setField(record: Record<string, unknown>, field: string, value: unknown) {
  record[field] = value;
}

export function applyCorrections(data: AppData): AppData {
  const provinces = structuredClone(data.provinces);
  const cities = structuredClone(data.cities);
  const emperors = structuredClone(data.emperors);
  const events = structuredClone(data.events);
  const removedEvents = new Set<number>();
  let timeline = structuredClone(data.timeline);
  const stats = structuredClone(data.stats);

  const removed = new Set<string>();

  for (const correction of CORRECTIONS) {
    if (correction.dataset === "provinces") {
      for (const feature of provinces.features) {
        const props = feature.properties as unknown as Record<string, unknown>;
        if (props && matches(props, correction.match)) setField(props, correction.field, correction.newValue);
      }
    } else if (correction.dataset === "cities") {
      if (correction.field === "remove") {
        for (const city of cities) {
          if (matches(city as unknown as Record<string, unknown>, correction.match)) {
            removed.add(`${city.ancient}|${city.lon}|${city.lat}`);
          }
        }
      } else {
        for (const city of cities) {
          if (matches(city as unknown as Record<string, unknown>, correction.match)) {
            setField(city as unknown as Record<string, unknown>, correction.field, correction.newValue);
          }
        }
      }
    } else if (correction.dataset === "emperors") {
      if (correction.field === "add" && correction.newValue) {
        emperors.push(correction.newValue as Emperor);
      } else {
        for (const emperor of emperors) {
          if (matches(emperor as unknown as Record<string, unknown>, correction.match)) {
            setField(emperor as unknown as Record<string, unknown>, correction.field, correction.newValue);
          }
        }
      }
    } else if (correction.dataset === "events") {
      if (correction.field === "add") {
        events.push(correction.newValue as AppData["events"][number]);
        continue;
      }
      // Match original source rows so editing a label cannot invalidate sibling patches.
      const targets = data.events.flatMap((event, index) =>
        matches(event as unknown as Record<string, unknown>, correction.match) ? [index] : [],
      );
      if (targets.length === 1 && correction.field === "remove") {
        removedEvents.add(targets[0]);
      } else if (targets.length === 1 && correction.field === "image") {
        Object.assign(events[targets[0]], correction.newValue);
      } else if (targets.length === 1) {
        setField(events[targets[0]] as unknown as Record<string, unknown>, correction.field, correction.newValue);
      } else {
        console.warn(`Event correction ${correction.id} matched ${targets.length} source rows`);
      }
    }
  }

  // A correction that matches no record is silently lost, usually because an
  // earlier correction renamed or moved the record it was written against. Test
  // each one against the source data and the corrected data, and report the ones
  // that hit neither, so this cannot rot unnoticed.
  const poolsFor = (dataset: string): Record<string, unknown>[][] => {
    if (dataset === "cities") return [data.cities as unknown as Record<string, unknown>[], cities as unknown as Record<string, unknown>[]];
    if (dataset === "provinces") return [data.provinces.features.map((feature) => feature.properties as unknown as Record<string, unknown>),
      provinces.features.map((feature) => feature.properties as unknown as Record<string, unknown>)];
    if (dataset === "emperors") return [data.emperors as unknown as Record<string, unknown>[], emperors as unknown as Record<string, unknown>[]];
    if (dataset === "events") return [data.events as unknown as Record<string, unknown>[], events as unknown as Record<string, unknown>[]];
    return [];
  };
  const unmatched = CORRECTIONS.filter((correction) => {
    if (correction.field === "add" || correction.dataset === "captions") return false;
    const pools = poolsFor(correction.dataset);
    if (!pools.length) return false;
    return !pools.some((pool) => pool.some((record) => matches(record, correction.match)));
  });
  if (unmatched.length) {
    console.warn(`[corrections] ${unmatched.length} matched no record: ${unmatched.map((c) => c.id).join(", ")}`);
  }

  const keptCities = cities.filter((city) => !removed.has(`${city.ancient}|${city.lon}|${city.lat}`));

  timeline = applyCaptions(timeline);

  const finalYear = YEAR_VALUES[YEAR_VALUES.length - 1];
  const conquestAreasKm2: Record<string, number> = {};
  for (const feature of provinces.features) {
    const emperor = feature.properties.emperor;
    if (!emperor || !isTerritoryVisible(feature.properties.cleanYear, feature.properties.territoryVisibleUntil, finalYear)) continue;
    conquestAreasKm2[emperor] = (conquestAreasKm2[emperor] ?? 0) + (feature.properties.areaKm2 ?? 0);
  }
  stats.conquestAreasKm2 = conquestAreasKm2;

  // Base totals cover the full clipped dataset. The UI recomputes from visible spans each year.
  stats.roadKm = { "Major Road": 0, "Minor Road": 0 };
  for (const { properties } of data.roads.features) {
    const category = properties?.class;
    const km = properties?.lengthKm;
    if ((category === "Major Road" || category === "Minor Road") &&
        typeof km === "number" && Number.isFinite(km) && km >= 0 &&
        isTerritoryVisible(properties.territoryVisibleFrom, properties.territoryVisibleUntil, finalYear)) {
      stats.roadKm[category] += km;
    }
  }
  stats.roadKmTotal = stats.roadKm["Major Road"] + stats.roadKm["Minor Road"];

  return {
    provinces,
    roads: data.roads,
    cities: keptCities,
    emperors,
    events: events.filter((_, index) => !removedEvents.has(index)),
    timeline,
    stats,
    stepperYears: stepperYears(timeline, provinces.features.map((feature) => feature.properties.cleanYear)),
    storyCheckpoints: data.storyCheckpoints,
    storyStatusNotes: data.storyStatusNotes,
  };
}

function applyCaptions(timeline: TimelineRow[]): TimelineRow[] {
  const rows = timeline.map((row) => ({ ...row }));
  for (const correction of CORRECTIONS) {
    if (correction.dataset !== "captions") continue;
    const oldValue = correction.oldValue as { year: number; title: string } | null;
    const newValue = correction.newValue as { year: number; title: string | null };
    if (oldValue) {
      for (const row of rows) {
        if (Math.trunc(row.cleanYear) === oldValue.year && row.eventTitle === oldValue.title) {
          row.eventTitle = null;
        }
      }
    }
    if (!newValue.title) continue;
    const existing = rows.find(
      (row) => Math.trunc(row.cleanYear) === newValue.year && row.eventTitle === newValue.title,
    );
    if (existing) continue;
    const host = rows.find((row) => Math.trunc(row.cleanYear) === newValue.year && !row.eventTitle);
    if (host) {
      host.eventTitle = newValue.title;
    } else {
      rows.push({
        cleanYear: newValue.year,
        established: null,
        emperor: null,
        eventTitle: newValue.title,
        province: null,
      });
    }
  }
  return rows;
}

function stepperYears(timeline: TimelineRow[], provinceYears: (number | null)[]): number[] {
  const years = new Set<number>(YEAR_VALUES);
  for (const row of timeline) {
    if (row.eventTitle) years.add(Math.trunc(row.cleanYear));
  }
  // Every corrected province date needs its own step and tick, or the timeline
  // tooltip would name a year the axis cannot reach.
  for (const year of provinceYears) {
    if (year != null && Number.isFinite(year) && year >= YEAR_VALUES[0] && year <= YEAR_VALUES[YEAR_VALUES.length - 1]) {
      years.add(Math.trunc(year));
    }
  }
  years.add(68);
  return [...years].sort((a, b) => a - b);
}

import correctionsFile from "./data/corrections.json";
import type { TimelineData } from "./loadData";
import type { Emperor, TimelineRow } from "./types";
import { YEAR_VALUES } from "./constants";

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

export function applyCorrections(data: TimelineData): TimelineData {
  const cities = structuredClone(data.cities);
  const emperors = structuredClone(data.emperors);
  const events = structuredClone(data.events);
  const removedEvents = new Set<number>();
  let timeline = structuredClone(data.timeline);

  const removed = new Set<string>();

  for (const correction of CORRECTIONS) {
    if (correction.dataset === "cities") {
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
        events.push(correction.newValue as TimelineData["events"][number]);
        continue;
      }
      // Match original source rows so editing a label cannot invalidate sibling patches.
      const targets = data.events.flatMap((event, index) =>
        matches(event as unknown as Record<string, unknown>, correction.match) ? [index] : [],
      );
      if (targets.length === 1 && correction.field === "remove") {
        removedEvents.add(targets[0]);
      } else if (targets.length === 1) {
        setField(events[targets[0]] as unknown as Record<string, unknown>, correction.field, correction.newValue);
      } else {
        console.warn(`Event correction ${correction.id} matched ${targets.length} source rows`);
      }
    }
  }

  const keptCities = cities.filter((city) => !removed.has(`${city.ancient}|${city.lon}|${city.lat}`));

  timeline = applyCaptions(timeline);

  return {
    cities: keptCities,
    emperors,
    events: events.filter((_, index) => !removedEvents.has(index)),
    timeline,
    stepperYears: stepperYears(timeline),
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

function stepperYears(timeline: TimelineRow[]): number[] {
  const years = new Set<number>(YEAR_VALUES);
  for (const row of timeline) {
    if (row.eventTitle) years.add(Math.trunc(row.cleanYear));
  }
  years.add(68);
  return [...years].sort((a, b) => a - b);
}

export type EmperorName =
  | "Rome"
  | "Pompey the Great"
  | "Julius Caesar"
  | "Augustus"
  | "Tiberius"
  | "Caligula"
  | "Claudius"
  | "Nero"
  | "Vespasian"
  | "Titus"
  | "Domitian"
  | "Nerva"
  | "Trajan";

export interface ProvinceProps {
  name: string;
  established: string | null;
  cleanYear: number | null;
  territoryVisibleUntil?: number;
  /** The fall story: from this year the province's control is mixed, so it is
   *  hatched as uncertain rather than counted as surely held. */
  controlUncertainFrom?: number;
  emperor: string | null;
  eventTitle: string | null;
  group: "Empire" | "Republic" | null;
  areaKm2: number;
  displayLabel?: string;
  /** Label used before nameSwitchYear, for names that changed in antiquity. */
  nameBefore?: string | null;
  nameSwitchYear?: number | null;
  labelPoint?: [number, number];
  sourceScope?: string;
}

export interface City {
  ancient: string;
  modern: string | null;
  province: string | null;
  country: string | null;
  startDate: number | null;
  /** Card label for startDate when the date is a sourced origin rather than the Oxford catalogue's. */
  startDateLabel?: string;
  endDate?: number | null;
  /** Year the site was destroyed. The town stays on the map from here on, shown as ruins. */
  ruinFrom?: number | null;
  historyNote?: string;
  displayName?: string;
  /** Name used before nameSwitchYear; the display name applies from that year on. */
  nameBefore?: string | null;
  nameSwitchYear?: number | null;
  lon: number | null;
  lat: number | null;
  area: number | null;
}

export interface Emperor {
  name: string;
  alias: string;
  ruleStart: number | null;
  ruleEnd: number | null;
  rulingYearsLabel: string | null;
  shortSummary: string | null;
  bioSource?: string;
  emperorShortSummary: string | null;
  dynasty: string | null;
  dynastyOrder: string | null;
  dynastyPeriod: string | null;
  dynastyStart: number | null;
  dynastyEnd: number | null;
  dynastyDescription: string | null;
  dynastyLabel: string | null;
  group: "Empire" | "Republic" | null;
}

export interface MapEvent {
  id?: string;
  event: string;
  yearLabel: string | null;
  eventYear: number | null;
  lat: number | null;
  lon: number | null;
  imageUrl: string | null;
  cloudinaryUrl: string | null;
  locationNote?: string;
  imageAsset?: string;
  imageCaption?: string;
  imageAuthor?: string;
  imageLicense?: string;
  imageLicenseUrl?: string | null;
}

export interface TimelineRow {
  cleanYear: number;
  established: string | null;
  emperor: string | null;
  eventTitle: string | null;
  province: string | null;
}

export interface Stats {
  provinceAreasKm2: Record<string, number>;
  conquestAreasKm2: Record<string, number>;
  roadKm: Record<string, number>;
  roadKmTotal: number;
}

export interface Highlight {
  emperor?: string | null;
  /** Which emperor's rivals stay dimmed. Survives clearing the gold highlight,
      so a second click on a gilded dynasty drops the gold and keeps the dimming. */
  dimEmperor?: string | null;
  group?: "Empire" | "Republic" | null;
  roadClass?: string | null;
  allRoads?: boolean;
  dynastyOrder?: string | null;
}

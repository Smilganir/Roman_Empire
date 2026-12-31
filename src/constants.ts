/** Undated records cannot be placed on a historical map snapshot. */
export function isDatedBy(date: number | null | undefined, year: number): date is number {
  return date != null && Number.isFinite(date) && date <= year;
}

export const EVENT_MARKER = { fill: "#e89a97", edge: "#813d3a" } as const;

export const YEAR_VALUES = [
  -79, -66, -65, -63, -62, -59, -58, -57, -50, -49, -48, -47, -44, -42, -31, -30,
  -29, -28, -27, -26, -25, -22, -20, -17, -16, -15, -14, -11, -10, -8, 9, 10, 14,
  37, 40, 41, 42, 43, 44, 45, 54, 64, 69, 70, 73, 79, 80, 81, 96, 98, 101, 102,
  103, 104, 105, 106, 116, 117,
] as const;

export const YEAR_ALIASES: Record<number, string> = {
  [-79]: "79 BC",
  [-66]: "66 BC",
  [-65]: "65 BC",
  [-63]: "-63 BC",
  [-62]: "-62 BC",
  [-59]: "-59 BC",
  [-58]: "-58 BC",
  [-57]: "-57 BC",
  [-50]: "-50 BC",
  [-49]: "-49 BC",
  [-48]: "-48 BC",
  [-47]: "-47 BC",
  [-44]: "-44 BC",
  [-42]: "-42 BC",
  [-31]: "-31 BC",
  [-30]: "-30 BC",
  [-29]: "-29 BC",
  [-28]: "-28 BC",
  [-27]: "-27 BC",
  [-26]: "-26 BC",
  [-25]: "-25 BC",
  [-22]: "-22 BC",
  [-20]: "-20 BC",
  [-17]: "-17 BC",
  [-16]: "-16 BC",
  [-15]: "-15 BC",
  [-14]: "-14 BC",
  [-11]: "-11 BC",
  [-10]: "-10 BC",
  [-8]: "-8 BC",
  9: "9 AD",
  10: "10 AD",
  14: "14 AD",
  37: "37 AD",
  40: "40 AD",
  41: "41 AD",
  42: "42 AD",
  43: "43 AD",
  44: "44 AD",
  45: "45AD",
  54: "54 AD",
  64: "64 AD",
  69: "69 AD",
  70: "70 AD",
  73: "73 AD",
  79: "79 AD",
  80: "80 AD",
  81: "81 AD",
  96: "96 AD",
  98: "98 AD",
  101: "101 AD",
  102: "102 AD",
  103: "103 AD",
  104: "104 AD",
  105: "105 AD",
  106: "106 AD",
  116: "116 AD",
  117: "117 AD",
};

export const EMPEROR_COLORS: Record<string, string> = {
  // The fall story colours territory by era rather than by conqueror.
  Empire: "#9a6a5c",
  West: "#a9766a",
  East: "#6f7f9a",
  // The fall map's province colours: the period in which the province was lost,
  // warm for the early losses and cooling towards the end, with the provinces
  // still Roman in 476 in green.
  "Lost 117–235": "#c9a06b",
  "Lost 235–284": "#8f4a34",
  "Lost 284–376": "#b08f6f",
  "Lost 376–410": "#8e6f92",
  "Lost 410–476": "#a9766a",
  "Still Roman in 476": "#6f7f9a",
  Nerva: "#3896c4",
  Vespasian: "#466f9d",
  Rome: "#7c979d",
  Caligula: "#91b3d7",
  "Julius Caesar": "#9c6f6a",
  Augustus: "#a0a18f",
  Trajan: "#b3957b",
  "Pompey the Great": "#b4a1a3",
  Domitian: "#777077",
  Titus: "#c8133b",
  Nero: "#A96753",
  Claudius: "#d7c1a2",
  Tiberius: "#e9b87f",
  Galba: "#c4b7a6",
  Otho: "#b7a99a",
  Vitellius: "#a89888",
};

// Shared display bucket only: do not rewrite the feature's historical attribution.
export type TerritoryGroup = "Empire" | "Republic";
export function territoryDisplayGroup(group: TerritoryGroup | null): TerritoryGroup {
  return group ?? "Republic";
}
export const REPUBLIC_DISPLAY_LABEL = "Roman Republic";

export const GROUP_COLORS = {
  Republic: "#809a9e",
  Empire: "#854747",
};

export const ROAD_INK = "#473C36";
export const ROAD_COLORS = {
  "Major Road": ROAD_INK,
  "Minor Road": "#B8B0AA",
};
export const ROAD_BASE_OPACITY = { "Major Road": 0.8, "Minor Road": 0.25 } as const;
export const ROAD_FLAT_WIDTH = { "Major Road": 1.5, "Minor Road": 0.65 } as const;

/** Roman road surfaces on the empire map: a weathered kerb under pale limestone. */
export const ROAD_KERB = "#7a705f";
export const ROAD_STONE = "#d6cdb8";

export const COIN_EMPERORS = [
  "Rome",
  "Augustus",
  "Trajan",
  "Julius Caesar",
  "Claudius",
  "Pompey the Great",
] as const;

// Safety bounds for city coordinates, separate from the overview camera.
export const MAP_BOUNDS = {
  minLon: -10,
  maxLon: 53,
  minLat: 23.5,
  maxLat: 55.5,
};

/** Tableau overview extent, expanded north to include the sourced British cities. */
export const MAP_VIEW_BOUNDS: [[number, number], [number, number]] = [
  [-12.043, 23.578],
  [44.987, 55.5],
];

export const DYNASTY_MARKERS = [
  { year: -79, label: "79 BC" },
  { year: -30, label: "30 BC" },
  { year: 14, label: "14 AD" },
  { year: 69, label: "69 AD" },
  { year: 96, label: "96 AD" },
];

/**
 * The span the story covers, printed under the title. The fall story passes its
 * own span, so the label is always built from data rather than baked artwork.
 */
export const STORY_SPAN = { from: YEAR_VALUES[0], to: YEAR_VALUES[YEAR_VALUES.length - 1] };

export function establishmentLabel(from: number, to: number): string {
  const edge = (year: number) => `${Math.abs(Math.trunc(year))}${year > 0 ? "AD" : "BC"}`;
  return `${edge(from)}-${edge(to)}`;
}

export function yearDisplay(year: number): string {
  return year > 0 ? `${year} AD` : `${-Math.trunc(year)} BC`;
}

export function formatMillions(km2: number, digits = 2): string {
  return `${(km2 / 1_000_000).toFixed(digits)}M`;
}

export function formatAreaPie(km2: number): string {
  if (km2 > 0 && km2 < 1_000) return Math.round(km2).toLocaleString("en-US");
  if (km2 >= 1_000 && km2 < 50_000) return `${(km2 / 1_000).toFixed(1)}K`;
  return `${(km2 / 1_000_000).toFixed(1)}M`;
}

export function formatRoadK(km: number): string {
  return `${(km / 1000).toFixed(1)}K`;
}

export function cityLabel(name: string): string {
  const i = name.indexOf(" ");
  if (i < 0) return name;
  return `${name.slice(0, i + 1)}\n${name.slice(i + 1)}`;
}

export function provinceLabel(name: string): string {
  if (name === "Alpes Graiae et Poeninae") return "Alpes Graiae";
  if (name === "Tarraconensis") return "Hispania\nTarraconensis";
  if (name === "Cilicia") return "Cilicia\net Cyprus";
  const i = name.indexOf(" ");
  if (i < 0) return name;
  return `${name.slice(0, i + 1)}\n${name.slice(i + 1)}`;
}

export function cityStartLabel(start: number | null): string {
  if (start == null) return "";
  return start < 0 ? `${-start} BC` : `${start} AD`;
}

export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

/** Start is inclusive and end is exclusive. These are story display dates. */
export function isTerritoryVisible(from: number | null, until: number | undefined, year: number): boolean {
  return from != null && from <= year && (until === undefined || year < until);
}

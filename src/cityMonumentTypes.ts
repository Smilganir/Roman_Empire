export type MonumentMassing = {
  center: [number, number];
  span: [number, number];
  height: number;
  form: "temple" | "market" | "plaza" | "theatre" | "arch" | "insula" | "hippodrome";
  /** Clockwise from grid north, for the long direction of the plan. */
  bearing?: number;
  locationSource: string;
};

export type CityMonument = {
  id: string;
  title: string;
  from: number;
  dateLabel: string;
  dateNote: string;
  source: string;
  /** Existing scene feature names, including any associated open floors. */
  names?: string[];
  /** Schematic substitute for new entries without an authored footprint. */
  mass?: MonumentMassing;
};

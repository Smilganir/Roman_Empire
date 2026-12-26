export type MonumentMassing = {
  center: [number, number];
  span: [number, number];
  height: number;
  form: "temple" | "market" | "market-pavilions" | "plaza" | "theatre" | "theatre-no-stage" | "theatre-stepped" | "library-facade" | "arch" | "arch-schematic" | "insula" | "hippodrome";
  /** Clockwise from grid north, for the long direction of the plan. */
  bearing?: number;
  locationSource: string;
};

export type CityMonument = {
  id: string;
  title: string;
  from: number;
  /** Exclusive end of the represented phase. */
  until?: number;
  /** Mapped location evidence, separate from the phase source. */
  locationSource?: string;
  /** Site marker, not an exact outline or surviving height. */
  site?: [number, number];
  labelSide?: "left" | "right";
  dateLabel: string;
  dateNote: string;
  source: string;
  /** Existing scene feature names, including any associated open floors. */
  names?: string[];
  /** Schematic substitute for new entries without an authored footprint. */
  mass?: MonumentMassing;
};

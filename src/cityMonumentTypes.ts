export type MonumentMassing = {
  center: [number, number];
  span: [number, number];
  height: number;
  form: "temple" | "temple-portico" | "colonnade" | "rock-cut-amphitheatre" | "long-stadium" | "market" | "market-pavilions" | "plaza" | "theatre" | "theatre-no-stage" | "theatre-stepped" | "library-facade" | "arch" | "arch-schematic" | "insula" | "hippodrome" | "circus" | "lighthouse" | "street-porticoes" | "terrace" | "stairs" | "colonnade-run" | "fountain-front" | "court" | "tower" | "octagon" | "roofed-hall" | "hillside-bowl" | "arena-oval" | "timber-oval" | "wall";
  /** A line the mass follows, for a run such as a city wall. */
  path?: [number, number][];
  /** Half-width of a wall run, in metres. */
  thickness?: number;
  /** For a schematic column row, when a source gives a count. */
  posts?: number;
  /** Step count for a flight drawn as its treads. */
  steps?: number;
  /** A portico that follows a line: its width in metres, and how far inside the
   * line its outer edge sits. */
  runWidth?: number;
  inset?: number;
  /** Clockwise from grid north, for the long direction of the plan. */
  bearing?: number;
  /** Pale masonry override, for a mass that has to read as bare stone or silt
   * rather than as a built terrace. */
  stone?: string;
  locationSource: string;
};

export type CityMonument = {
  id: string;
  title: string;
  /** Short map label; the popup keeps the full monument name. */
  mapLabel?: string;
  from: number;
  /** Exclusive end of the represented phase. */
  until?: number;
  /** Mapped location evidence, separate from the phase source. */
  locationSource?: string;
  /** Research used for the schematic massing, when distinct from the date source. */
  formSource?: string;
  /** Site marker, not an exact outline or surviving height. */
  site?: [number, number];
  labelSide?: "left" | "right";
  /** Draw the mass and keep it in the popups, but put no text on the map: a minor
   * feature that would otherwise push an existing monument label out of place. */
  noLabel?: boolean;
  /** Placement rank for the map label: a higher rank wins its space against the
   * incidental labels around it. Defaults to the mass height. */
  labelRank?: number;
  dateLabel: string;
  dateNote: string;
  source: string;
  /** Existing scene feature names, including any associated open floors. */
  names?: string[];
  /** Schematic substitute for new entries without an authored footprint. */
  mass?: MonumentMassing;
  /** Footprint entries drawn as an open court ringed by roofed porticoes. */
  court?: { roofHeight: number; depth: number };
};

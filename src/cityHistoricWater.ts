// Ancient water basins whose edge has moved since antiquity. The scene paints
// water only where the basemap does, so these are drawn as a dashed approximate
// outline with a name, and the block mask treats them as water: nothing is built
// inside a basin the drawing says was sea.
//
// The outlines are schematic: they mark where a basin lay, not a surveyed
// shoreline. Alexandria's harbours are the case in the review: the Great Harbour
// is the Eastern Harbour of today, and the Eunostos basin lies under the modern
// western port.
export type HistoricWater = { id: string; label: string; note: string; ring: [number, number][]; labelAt?: [number, number] };

const close = (points: [number, number][]): [number, number][] => [...points, points[0]];

export const HISTORIC_WATER: Record<string, HistoricWater[]> = {
  "Alexandria (Aegyptus)": [
    {
      id: "alex-great-harbour",
      label: "Great Harbour (approx.)",
      note: "The Eastern Harbour of today, between the Heptastadion and Cape Lochias. The ancient water reached further inland than the modern quay, and the moles that closed the basin are gone.",
      ring: close([
        [29.8862, 31.2032], [29.8857, 31.2085], [29.8861, 31.2128], [29.8900, 31.2140],
        [29.8940, 31.2134], [29.8976, 31.2120], [29.9002, 31.2090], [29.9006, 31.2060],
        [29.8978, 31.2038], [29.8930, 31.2028], [29.8890, 31.2026],
      ]),
    },
    {
      id: "alex-eunostos",
      label: "Eunostos (approx.)",
      // The basin's centre sits off the opening phone frame, and a name clipped at
      // the canvas edge is worse than none: the label takes a point inside the
      // part of the basin that is in view.
      labelAt: [29.8820, 31.2092],
      note: "The western basin, the 'safe return' harbour behind the Heptastadion. It lies under the modern western port, and the ancient inner basin was smaller than the outline suggests.",
      ring: close([
        [29.8848, 31.2030], [29.8842, 31.2080], [29.8846, 31.2126], [29.8800, 31.2138],
        [29.8750, 31.2130], [29.8706, 31.2100], [29.8700, 31.2050], [29.8740, 31.2022],
        [29.8790, 31.2018],
      ]),
    },
  ],
};

/** Every basin outline as a water polygon, for the illustration mask. */
export function historicWaterFeatures(): GeoJSON.Feature<GeoJSON.Polygon>[] {
  return Object.values(HISTORIC_WATER).flat().map(basin => ({
    type: "Feature" as const,
    geometry: { type: "Polygon" as const, coordinates: [basin.ring] },
    properties: { historicWater: basin.id },
  }));
}

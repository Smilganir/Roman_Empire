import { Donut } from "../Charts";
import { EMPEROR_COLORS, formatAreaPie } from "../constants";

export type FallRegion = "empire" | "west" | "east";

const LABELS: Record<FallRegion, string> = { empire: "Empire", west: "West", east: "East" };

/**
 * The fall's territory card, the rise story's donut in the fall's terms: the
 * empire as one area up to 395, then the two halves side by side, in the same
 * era colours the map and the reign bars use.
 */
export default function FallAreaPie({
  regions,
  total,
  finalTotal,
  selected,
  onRegion,
}: {
  regions: { region: string; areaKm2: number }[];
  total: number;
  finalTotal: number;
  selected: FallRegion | null;
  onRegion: (region: FallRegion | null) => void;
}) {
  const slices = (["empire", "west", "east"] as FallRegion[])
    .map((key) => ({
      key,
      label: LABELS[key],
      value: regions.find((entry) => entry.region === key)?.areaKm2 ?? 0,
      color: EMPEROR_COLORS[LABELS[key]] ?? "#a0a18f",
    }))
    .filter((slice) => slice.value > 0);
  const explain = "Sum of the territory polygons shown for this year. Before 395 the empire is one area; after 395 the Western and Eastern empires are drawn separately. Areas are computed from the drawn outlines, so they are as approximate as the outlines: only 117 AD is a published AWMC outline, everything later is a hand-drawn cut.";
  return (
    <div className="donut-card" data-territory-donut>
      <div>
        <h2>Territory area</h2>
        <div className="donut-note" title={explain}>Sum of shown polygons</div>
        <Donut
          finalTotal={finalTotal}
          summary={`${formatAreaPie(total)} square km of territory shown of ${formatAreaPie(finalTotal)} square km at AD 117. ${explain}`}
          slices={slices}
          center={`${formatAreaPie(total)}\nsq km`}
          highlightKey={selected}
          onSlice={(key) => onRegion(selected === key ? null : key)}
          format={formatAreaPie}
        />
        <div className="donut-foot">
          <span className="donut-foot-swatch" aria-hidden="true" />
          <span>Select a part to dim the rest of the map</span>
        </div>
      </div>
    </div>
  );
}

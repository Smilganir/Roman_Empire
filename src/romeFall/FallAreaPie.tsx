import { Donut } from "../Charts";
import { EMPEROR_COLORS, formatAreaPie } from "../constants";

const UNCERTAIN_KEY = "Control uncertain";

export interface FallAreaRow {
  label: string;
  roman: string;
  color: string;
  areaKm2: number;
}

/**
 * The fall's territory card, the rise story's donut in the fall's terms: the
 * area still held this year, split by the period in which each part was lost,
 * in the same colours the map and the stage card use.
 */
export default function FallAreaPie({
  rows,
  uncertain,
  total,
  finalTotal,
  selected,
  onRow,
}: {
  rows: FallAreaRow[];
  /** Shown but not surely held: drawn as a hatched band of its own. */
  uncertain: number;
  total: number;
  finalTotal: number;
  selected: string | null;
  onRow: (label: string | null) => void;
}) {
  const slices: { key: string; label: string; value: number; color: string; hatchArea?: { attribution: number; control: number } }[] =
    rows.map((row) => ({ key: row.label, label: row.label, value: row.areaKm2, color: row.color }));
  if (uncertain > 0) {
    slices.push({
      key: UNCERTAIN_KEY,
      label: "Control uncertain",
      value: uncertain,
      color: EMPEROR_COLORS["Still Roman in 476"],
      hatchArea: { attribution: 0, control: uncertain },
    });
  }
  const explain = "Sum of the province outlines still shown for this year, split by the period in which each province left the empire. The hatched band is territory whose control was mixed: northern Gaul came loose from the central government in 461, with the Franks in the north and a Roman enclave at Soissons, so it is counted apart from the sure subtotal. The province outlines are the story's own reconstruction of the AD 117 extent, so the areas are approximate.";
  return (
    <div className="donut-card" data-territory-donut>
      <div>
        <h2>Territory area</h2>
        <div className="donut-note" title={explain}>Still held, by period lost</div>
        <Donut
          finalTotal={finalTotal}
          summary={`${formatAreaPie(total)} square km of territory shown of ${formatAreaPie(finalTotal)} square km at AD 117. ${explain}`}
          slices={slices}
          center={`${formatAreaPie(total)}\nsq km`}
          highlightKey={selected}
          onSlice={(key) => onRow(selected === key ? null : key)}
          format={formatAreaPie}
          hideLabels
        />
        <div className="donut-foot">
          <span className="donut-foot-swatch" aria-hidden="true" />
          <span>Each ring band is a period; the list on the map names them</span>
        </div>
      </div>
    </div>
  );
}

import { Donut } from "../Charts";
import { formatAreaPie } from "../constants";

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
  total,
  finalTotal,
  selected,
  onRow,
}: {
  rows: FallAreaRow[];
  total: number;
  finalTotal: number;
  selected: string | null;
  onRow: (label: string | null) => void;
}) {
  const slices = rows.map((row) => ({ key: row.label, label: row.label, value: row.areaKm2, color: row.color }));
  const explain = "Sum of the province outlines still shown for this year, split by the period in which each province left the empire. The province outlines are the story's own reconstruction of the AD 117 extent, so the areas are approximate.";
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

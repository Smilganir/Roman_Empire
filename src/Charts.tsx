import { useEffect, useId, useState, type PointerEvent } from "react";
import {
  REPUBLIC_DISPLAY_LABEL,
  EMPEROR_COLORS,
  GROUP_COLORS,
  ROAD_COLORS,
  asset,
  formatAreaPie,
  formatMillions,
  formatRoadK,
} from "./constants";
import type { Highlight, Stats } from "./types";
import { TipRows, VizTooltip } from "./VizTooltip";
import { HATCH, type HatchAreas, type HatchKind } from "./territoryHatch";

const COIN_FILES: Record<string, string> = {
  Rome: "rome",
  Augustus: "augustus",
  Trajan: "trajan",
  "Julius Caesar": "caesar",
  Claudius: "claudius",
  "Pompey the Great": "pompey",
  Tiberius: "tiberius",
  Nero: "nero",
  Domitian: "domitian",
};

// Display sequence follows the historical periods, not the sizes of the attributed shapes.
const RULER_ORDER = new Map([
  "Rome", "Pompey the Great", "Julius Caesar", "Augustus", "Tiberius", "Caligula",
  "Claudius", "Nero", "Galba", "Otho", "Vitellius", "Vespasian", "Titus", "Domitian", "Nerva", "Trajan",
].map((name, index) => [name, index] as const));

export function EmperorsArea({
  stats,
  highlight,
  onEmperor,
}: {
  stats: Stats;
  highlight: Highlight;
  onEmperor: (name: string) => void;
}) {
  const rows = Object.entries(stats.conquestAreasKm2)
    .filter(([, value]) => value > 0)
    .sort(([a], [b]) =>
      (RULER_ORDER.get(a) ?? RULER_ORDER.size) - (RULER_ORDER.get(b) ?? RULER_ORDER.size)
      || a.localeCompare(b),
    )
    .map(([name, value]) => ({ name, label: name === "Rome" ? REPUBLIC_DISPLAY_LABEL : name, value }));

  const max = 2_000_000;
  const [open, setOpen] = useState(true);
  const [tip, setTip] = useState<{
    name: string;
    area: string;
    x: number;
    y: number;
    sticky: boolean;
  } | null>(null);

  useEffect(() => {
    if (!tip?.sticky) return;
    const close = () => setTip(null);
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [tip?.sticky]);

  function show(name: string, value: number, ev: PointerEvent, sticky: boolean) {
    setTip({
      name,
      area: formatMillions(value),
      x: ev.clientX,
      y: ev.clientY,
      sticky,
    });
  }

  return (
    <div className="emperors-card" data-collapsed={!open}>
      <button type="button" className="card-collapse" aria-expanded={open}
        aria-label={open ? "Collapse the areas list" : "Expand the areas list"}
        title={open ? "Collapse the areas list" : "Expand the areas list"}
        onClick={() => setOpen(on => !on)}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d={open ? "m8 4 6 6-6 6" : "m12 4-6 6 6 6"} /></svg>
      </button>
      <h2 hidden={!open}>
        Area of attributed map shapes <span style={{ fontSize: 12 }}>(km²)</span>
      </h2>
      <div hidden={!open}>
      <div style={{ borderTop: "1px solid #ccc", marginBottom: 6 }} />
      {rows.map((r) => {
        const dim = Boolean((highlight.dimEmperor ?? highlight.emperor) && (highlight.dimEmperor ?? highlight.emperor) !== r.name);
        const coin = COIN_FILES[r.name];
        return (
          <button
            key={r.name}
            type="button"
            aria-pressed={highlight.emperor === r.name}
            className={`bar-row${dim ? " dim" : ""}`}
            onClick={() => onEmperor(r.name)}
            onPointerEnter={(ev) => {
              if (ev.pointerType === "mouse") show(r.name, r.value, ev, false);
            }}
            onPointerMove={(ev) => {
              if (ev.pointerType !== "mouse") return;
              setTip((cur) =>
                cur && !cur.sticky ? { ...cur, x: ev.clientX, y: ev.clientY } : cur,
              );
            }}
            onPointerLeave={(ev) => {
              if (ev.pointerType === "mouse") {
                setTip((cur) => (cur?.sticky ? cur : null));
              }
            }}
            onPointerUp={(ev) => {
              if (ev.pointerType === "mouse") return;
              ev.stopPropagation();
              show(r.name, r.value, ev, true);
            }}
          >
            <span className="bar-name">{r.label}</span>
            {coin ? (
              <img
                className="coin-img"
                src={asset(`images/coins/${coin}.png`)}
                alt=""
              />
            ) : (
              <span className="coin">{r.name.slice(0, 2)}</span>
            )}
            <span className="bar-track">
              <span
                className="bar-fill"
                style={{
                  width: `${Math.min(100, (r.value / max) * 100)}%`,
                  background: EMPEROR_COLORS[r.name] ?? "#999",
                }}
              />
              <span
                className="bar-val"
                style={{
                  left: `${Math.min(100, (r.value / max) * 100)}%`,
                  transform:
                    r.value / max > 0.72
                      ? "translate(-100%, -50%)"
                      : "translate(4px, -50%)",
                }}
              >
                {formatMillions(r.value)}
              </span>
            </span>
          </button>
        );
      })}
      </div>
      {tip && (
        <VizTooltip x={tip.x} y={tip.y}>
          <TipRows
            title={tip.name}
            rows={[{ label: "Provinces Area:", value: tip.area }]}
          />
        </VizTooltip>
      )}
    </div>
  );
}

export function RoadsPie({
  stats,
  finalTotal,
  highlight,
  onClass,
  onAllRoads,
}: {
  stats: Stats;
  finalTotal: number;
  highlight: Highlight;
  onClass: (cls: string) => void;
  onAllRoads: () => void;
}) {
  const major = stats.roadKm["Major Road"] ?? 0;
  const minor = stats.roadKm["Minor Road"] ?? 0;
  const total = stats.roadKmTotal;
  const [open, setOpen] = useState(true);
  return (
    <div className="donut-card" data-road-filter data-collapsed={!open}>
      <button type="button" className="card-collapse" aria-expanded={open}
        aria-label={open ? "Collapse the roads card" : "Expand the roads card"}
        title={open ? "Collapse the roads card" : "Expand the roads card"}
        onClick={() => setOpen(on => !on)}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d={open ? "m12 4-6 6 6 6" : "m8 4 6 6-6 6"} /></svg>
      </button>
      <div hidden={!open}>
      <h2>Roads within borders</h2>
      <div className="donut-note" title="The undated composite clipped to the selected borders. These are not historical road totals.">Undated composite</div>
      <Donut
        finalTotal={finalTotal}
        summary={`${formatRoadK(total)} km shown of ${formatRoadK(finalTotal)} km within the 117 AD map borders`}
        slices={[
          { key: "Minor Road", label: "Minor", value: minor, color: ROAD_COLORS["Minor Road"], labelColor: "#999999" },
          { key: "Major Road", label: "Major", value: major, color: ROAD_COLORS["Major Road"], labelColor: "#343434" },
        ]}
        center={`${formatRoadK(total)}\nkm`}
        highlightKey={highlight.allRoads ? null : highlight.roadClass}
        centerToggle={{ label: "Show all roads", pressed: !!highlight.allRoads, onClick: onAllRoads }}
        onSlice={onClass}
        format={formatRoadK}
      />
      <div className="donut-foot" aria-hidden="true" />
      </div>
    </div>
  );
}

export function AreaPie({
  area,
  hatchArea,
  finalTotal,
  highlight,
  onGroup,
}: {
  area: Record<"Empire" | "Republic", number>;
  hatchArea: HatchAreas;
  finalTotal: number;
  highlight: Highlight;
  onGroup: (g: "Empire" | "Republic") => void;
}) {
  const total = area.Empire + area.Republic;
  const slices = [
    { key: "Empire", label: "Empire", value: area.Empire, color: GROUP_COLORS.Empire },
    { key: "Republic", label: REPUBLIC_DISPLAY_LABEL, value: area.Republic, color: GROUP_COLORS.Republic, hatchArea },
  ] as const;
  const hasHatch = hatchArea.attribution > 0 || hatchArea.control > 0;
  const explain = "Teal includes historical Republican holdings plus later land not attributed to a ruler. Close hatching marks uncertain direct control; spaced hatching marks unassigned date or ruler. The AD 117 outline-only fill is not counted.";
  const [open, setOpen] = useState(true);
  return (
    <div className="donut-card" data-territory-donut data-collapsed={!open}>
      <button type="button" className="card-collapse" aria-expanded={open}
        aria-label={open ? "Collapse the territory card" : "Expand the territory card"}
        title={open ? "Collapse the territory card" : "Expand the territory card"}
        onClick={() => setOpen(on => !on)}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d={open ? "m12 4-6 6 6 6" : "m8 4 6 6-6 6"} /></svg>
      </button>
      <div hidden={!open}>
      <h2>Territory area</h2>
      <div className="donut-note" title={explain}>Sum of shown polygons</div>
      <Donut
        finalTotal={finalTotal}
        summary={`${formatAreaPie(total)} square km of story polygons shown of ${formatAreaPie(finalTotal)} square km at AD 117. ${explain}${hasHatch ? ` Hatched area: ${hatchArea.attribution.toLocaleString("en-US", { maximumFractionDigits: 0 })} square km unassigned; ${hatchArea.control.toLocaleString("en-US", { maximumFractionDigits: 0 })} square km uncertain direct control.` : ""}`}
        slices={[...slices]}
        center={`${formatAreaPie(total)}\nsq km`}
        highlightKey={highlight.group}
        onSlice={onGroup}
        format={formatAreaPie}
      />
      <div className="donut-foot">
        <span className="donut-foot-swatch" aria-hidden="true" />
        <span>Hatched teal: land with no dated ruler</span>
      </div>
      </div>
    </div>
  );
}

function Donut<Key extends string>({
  slices,
  center,
  finalTotal,
  summary,
  highlightKey,
  onSlice,
  format,
  centerToggle,
}: {
  slices: { key: Key; label: string; value: number; color: string; labelColor?: string; hatchArea?: HatchAreas; inert?: boolean }[];
  center: string;
  finalTotal: number;
  summary: string;
  highlightKey?: string | null;
  onSlice: (key: Key) => void;
  format: (n: number) => string;
  centerToggle?: { label: string; pressed: boolean; onClick: () => void };
}) {
  const scale = finalTotal || 1;
  const current = slices.reduce((sum, slice) => sum + slice.value, 0);
  const r = 52;
  const patternId = useId();
  const hatchKinds: HatchKind[] = ["attribution", "control"];
  const hasPattern = slices.some(s => s.hatchArea);
  let offset = 0;
  // Fixed-side labels stay clear of the white remainder and don't jump when the year changes.
  const labels = slices.map((s, index) => ({ ...s,
    left: index === 0 ? 192 : index === 1 ? 24 : 108,
    top: index < 2 ? 79 : 153,
  }));
  const point = (fraction: number) => {
    const angle = (fraction - 0.25) * 2 * Math.PI;
    return `${84 + r * Math.cos(angle)} ${84 + r * Math.sin(angle)}`;
  };
  const arc = (start: number, end: number) => end - start >= 1
    ? `M ${point(start)} A ${r} ${r} 0 1 1 ${point(start + 0.5)} A ${r} ${r} 0 1 1 ${point(start)}`
    : `M ${point(start)} A ${r} ${r} 0 ${end - start > 0.5 ? 1 : 0} 1 ${point(end)}`;
  return (
    <div className="donut-plot" role="group" aria-label={summary} data-current={current} data-final={finalTotal}>
      <svg viewBox="0 0 168 168" width="148" height="148" aria-hidden="true">
        {hasPattern && <defs>{hatchKinds.map(kind => {
          const { spacing, weight, opacity, ink } = HATCH[kind];
          return <pattern key={kind} id={`${patternId}-${kind}`} width={spacing} height={spacing} patternUnits="userSpaceOnUse">
            <path d={`M -1 -1 L ${spacing + 1} ${spacing + 1} M -1 ${spacing - 1} L 1 ${spacing + 1} M ${spacing - 1} -1 L ${spacing + 1} 1`}
              stroke={ink} strokeOpacity={opacity} strokeWidth={weight} />
          </pattern>;
        })}</defs>}
        <circle cx="84" cy="84" r={r} fill="none" stroke="#dedbd7" strokeWidth="24" pointerEvents="none" />
        <circle cx="84" cy="84" r={r} fill="none" stroke="#fff" strokeWidth="22" pointerEvents="none" />
        {slices.map((s) => {
          const start = offset;
          offset = Math.min(1, offset + s.value / scale);
          const frac = offset - start;
          if (frac <= 0) return null;
          // Use actual arcs so each pointer hit belongs to the painted slice,
          // rather than overlapping full-circle elements with dashed strokes.
          const opacity = highlightKey && highlightKey !== s.key ? 0.3 : 1;
          const paths = [];
          let end = offset;
          for (const kind of hatchKinds) {
            const value = s.hatchArea?.[kind] ?? 0;
            if (value <= 0) continue;
            const begin = Math.max(start, end - value / scale);
            paths.push(<path key={kind} data-hatch={kind} data-area={value} data-fraction={end - begin}
              d={arc(begin, end)} fill="none" stroke={`url(#${patternId}-${kind})`}
              strokeWidth="22" pointerEvents="none" />);
            end = begin;
          }
          return (
            <g key={s.key} opacity={opacity}>
            <path
              d={arc(start, offset)}
              data-slice={s.key}
              data-fraction={frac}
              fill="none"
              stroke={s.color}
              strokeWidth="22"
              style={{ cursor: s.inert ? "default" : "pointer" }}
              onClick={s.inert ? undefined : () => onSlice(s.key)}
            />
            {paths}
            </g>
          );
        })}
        <circle cx="84" cy="84" r="36" fill="#fbfbfb" />
        {center.split("\n").map((line, i) => (
          <text
            key={line}
            x="84"
            y={i === 0 ? 82 : 98}
            textAnchor="middle"
            fontSize={i === 0 ? 20 : 12}
            fontWeight={i === 0 ? 700 : 400}
            fill="#1b1b1b"
          >
            {line}
          </text>
        ))}
      </svg>
      {centerToggle && (
        <button type="button" className="donut-center-toggle" aria-label={centerToggle.label}
          aria-pressed={centerToggle.pressed} onClick={centerToggle.onClick} />
      )}
      {labels.map((s) => (
        <button
          key={s.key}
          type="button"
          className="donut-label"
          aria-pressed={highlightKey === s.key}
          disabled={s.inert || (s.value <= 0 && highlightKey !== s.key)}
          style={{
            left: s.left,
            top: s.top,
            width: s.inert ? 88 : undefined,
            opacity: highlightKey && highlightKey !== s.key ? 0.35 : 1,
            color: s.labelColor ?? s.color,
          }}
          onClick={() => onSlice(s.key)}
        >
          {s.label}
          <b>{format(s.value)}</b>
        </button>
      ))}
    </div>
  );
}

export function SizeLegend() {
  const [open, setOpen] = useState(true);
  const items = [
    { n: "0", d: 4 },
    { n: "5", d: 11 },
    { n: "10", d: 14 },
    { n: "15", d: 17 },
    { n: "17.83", d: 18 },
  ];
  return (
    <div className="legend-size" data-collapsed={!open}>
      <button type="button" className="card-collapse" aria-expanded={open}
        aria-label={open ? "Collapse the city size legend" : "Expand the city size legend"}
        title={open ? "Collapse the city size legend" : "Expand the city size legend"}
        onClick={() => setOpen(on => !on)}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d={open ? "m8 4 6 6-6 6" : "m12 4-6 6 6 6"} /></svg>
      </button>
      <div hidden={!open}>
        <div>Cities Area (km²)</div>
        {items.map(({ n, d }) => (
          <div key={n}>
            <span className="dot" style={{ width: d, height: d }} />
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}

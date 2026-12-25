import { useEffect, useState, type PointerEvent } from "react";
import {
  COIN_EMPERORS,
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

export function EmperorsArea({
  stats,
  highlight,
  onEmperor,
}: {
  stats: Stats;
  highlight: Highlight;
  onEmperor: (name: string) => void;
}) {
  const extra = Object.keys(stats.conquestAreasKm2).filter(
    (name) => !(COIN_EMPERORS as readonly string[]).includes(name),
  );
  const rows = [...COIN_EMPERORS, ...extra].map((name) => ({
    name,
    label: name === "Rome" ? "Rome Republic" : name,
    value: stats.conquestAreasKm2[name] ?? 0,
  })).filter((r) => r.value > 0);

  const max = 2_000_000;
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
    <div className="emperors-card">
      <h2>
        Area of attributed map shapes <span style={{ fontSize: 12 }}>(km²)</span>
      </h2>
      <div style={{ borderTop: "1px solid #ccc", marginBottom: 6 }} />
      {rows.map((r) => {
        const dim = Boolean(highlight.emperor && highlight.emperor !== r.name);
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
  visible,
  highlight,
  onClass,
}: {
  stats: Stats;
  visible: boolean;
  highlight: Highlight;
  onClass: (cls: string) => void;
}) {
  if (!visible) return null;
  const major = stats.roadKm["Major Road"] ?? 0;
  const minor = stats.roadKm["Minor Road"] ?? 0;
  const total = stats.roadKmTotal;
  return (
    <div className="donut-card" data-road-filter>
      <h2>Roads (undated composite)</h2>
      <Donut
        slices={[
          { key: "Minor Road", label: "Minor", value: minor, color: ROAD_COLORS["Minor Road"] },
          { key: "Major Road", label: "Major", value: major, color: ROAD_COLORS["Major Road"] },
        ]}
        center={`${formatRoadK(total)}\nkm`}
        highlightKey={highlight.roadClass}
        onSlice={onClass}
        format={formatRoadK}
      />
    </div>
  );
}

export function AreaPie({
  stats,
  visible,
  highlight,
  onGroup,
}: {
  stats: Stats;
  visible: boolean;
  highlight: Highlight;
  onGroup: (g: "Empire" | "Republic") => void;
}) {
  if (!visible) return null;
  let republic = 0;
  let empire = 0;
  for (const [emp, area] of Object.entries(stats.conquestAreasKm2)) {
    if (emp === "Rome" || emp === "Pompey the Great") republic += area;
    else empire += area;
  }
  const total = republic + empire;
  return (
    <div className="donut-card">
      <h2>Area</h2>
      <Donut
        slices={[
          { key: "Empire", label: "Empire", value: empire, color: GROUP_COLORS.Empire },
          { key: "Republic", label: "Republic", value: republic, color: GROUP_COLORS.Republic },
        ]}
        center={`${formatAreaPie(total)}\nsqr km`}
        highlightKey={highlight.group}
        onSlice={onGroup}
        format={formatAreaPie}
      />
    </div>
  );
}

function Donut<Key extends string>({
  slices,
  center,
  highlightKey,
  onSlice,
  format,
}: {
  slices: { key: Key; label: string; value: number; color: string }[];
  center: string;
  highlightKey?: string | null;
  onSlice: (key: Key) => void;
  format: (n: number) => string;
}) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const r = 52;
  let offset = 0;
  const labels = slices.map((s) => {
    const frac = s.value / total;
    const mid = offset + frac / 2;
    offset += frac;
    const angle = -Math.PI / 2 + mid * Math.PI * 2;
    return {
      ...s,
      left: 104 + Math.cos(angle) * 86,
      top: 86 + Math.sin(angle) * 70,
    };
  });
  offset = 0;
  const point = (fraction: number) => {
    const angle = (fraction - 0.25) * 2 * Math.PI;
    return `${84 + r * Math.cos(angle)} ${84 + r * Math.sin(angle)}`;
  };
  return (
    <div className="donut-plot">
      <svg viewBox="0 0 168 168" width="148" height="148" aria-hidden="true">
        {slices.map((s) => {
          const frac = s.value / total;
          const start = offset;
          offset += frac;
          if (frac <= 0) return null;
          // Use actual arcs so each pointer hit belongs to the painted slice,
          // rather than overlapping full-circle elements with dashed strokes.
          const d = frac >= 1
            ? `M ${point(start)} A ${r} ${r} 0 1 1 ${point(start + 0.5)} A ${r} ${r} 0 1 1 ${point(start)}`
            : `M ${point(start)} A ${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${point(offset)}`;
          return (
            <path
              key={s.key}
              d={d}
              fill="none"
              stroke={s.color}
              strokeWidth="22"
              opacity={highlightKey && highlightKey !== s.key ? 0.3 : 1}
              style={{ cursor: "pointer" }}
              onClick={() => onSlice(s.key)}
            />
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
      {labels.map((s) => (
        <button
          key={s.key}
          type="button"
          className="donut-label"
          aria-pressed={highlightKey === s.key}
          style={{
            left: s.left,
            top: s.top,
            opacity: highlightKey && highlightKey !== s.key ? 0.35 : 1,
            color: s.color,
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
  const items = [
    { n: "0", d: 4 },
    { n: "5", d: 11 },
    { n: "10", d: 14 },
    { n: "15", d: 17 },
    { n: "17.83", d: 18 },
  ];
  return (
    <div className="legend-size">
      <div>Cities Area (km²)</div>
      {items.map(({ n, d }) => (
        <div key={n}>
          <span className="dot" style={{ width: d, height: d }} />
          {n}
        </div>
      ))}
    </div>
  );
}

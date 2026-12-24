import { useEffect, useMemo, useState, type PointerEvent, type ReactNode } from "react";
import { YEAR_VALUES, asset } from "./constants";
import type { Emperor, Highlight, TimelineRow } from "./types";
import { TipRows, VizTooltip } from "./VizTooltip";

const RULE_MIN = -79;
const RULE_MAX = 117;

const REIGN_COLORS: Record<string, string> = {
  "Pompey the Great": "#b4a1a3",
  "Julius Caesar": "#9c6f6a",
  Augustus: "#a0a18f",
  Tiberius: "#9a9da5",
  Caligula: "#b3b7b8",
  Claudius: "#d7c1a2",
  Nero: "#d4d4d4",
  Galba: "#c4b7a6",
  Otho: "#b7a99a",
  Vitellius: "#a89888",
  Vespasian: "#acb0b1",
  Titus: "#9b938f",
  Domitian: "#b7afab",
  Nerva: "#cdc4c0",
  Trajan: "#b3957b",
};

const BUST_FILES: Record<string, string> = {
  "Pompey the Great": "pompey",
  "Julius Caesar": "caesar",
  Augustus: "augustus",
  Tiberius: "tiberius",
  Caligula: "caligula",
  Claudius: "claudius",
  Nero: "nero",
  Vespasian: "vespasian",
  Titus: "titus",
  Domitian: "domitian",
  Nerva: "nerva",
  Trajan: "trajan",
};

const DYNASTIES = [
  {
    order: "a",
    year: -79,
    roman: "Ⅰ",
    lines: ["Transition from", "Republic to Empire"],
  },
  {
    order: "b",
    year: -27,
    roman: "Ⅱ",
    lines: ["Augustus and the Establishment", "of the Roman Empire"],
  },
  {
    order: "c",
    year: 14,
    roman: "Ⅲ",
    lines: ["Julio-Claudian Dynasty", "and Turmoil"],
  },
  {
    order: "d",
    year: 69,
    roman: "Ⅳ",
    lines: ["Flavian Dynasty", "and the Jewish War"],
  },
  {
    order: "e",
    year: 96,
    roman: "Ⅴ",
    lines: ['The "Five', 'Good Emperors"'],
  },
];

/** Workbook scroll marks sit 0.025 past the dynasty start on the 0–1 axis. */
const MEDAL_OFFSET = 2.5;

const AXIS_MARKS = [
  { year: -79, label: "79 BC" },
  { year: -30, label: "30 BC" },
  { year: 14, label: "14 AD" },
  { year: 69, label: "69 AD" },
  { year: 96, label: "96 AD" },
];

function pct(year: number): number {
  return ((year - RULE_MIN) / (RULE_MAX - RULE_MIN)) * 100;
}

interface TipState {
  node: ReactNode;
  x: number;
  y: number;
  sticky: boolean;
  wide?: boolean;
}

interface Props {
  year: number;
  emperors: Emperor[];
  timeline: TimelineRow[];
  stepperYears: number[];
  highlight: Highlight;
  onYear: (year: number) => void;
  onEmperor: (name: string | null) => void;
  onDynasty: (order: string | null) => void;
}

export default function Timeline({
  year,
  emperors,
  timeline,
  stepperYears,
  highlight,
  onYear,
  onEmperor,
  onDynasty,
}: Props) {
  const [tip, setTip] = useState<TipState | null>(null);

  const tickInfo = useMemo(() => {
    const map = new Map<number, { date: string; title: string }>();
    for (const row of timeline) {
      const y = Math.trunc(row.cleanYear);
      const prev = map.get(y);
      if (!prev || (!prev.title && row.eventTitle)) {
        map.set(y, {
          date: row.established ?? "",
          title: row.eventTitle ?? "",
        });
      }
    }
    return map;
  }, [timeline]);

  useEffect(() => {
    if (!tip?.sticky) return;
    const close = () => setTip(null);
    window.addEventListener("pointerdown", close);
    window.addEventListener("scroll", close, true);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [tip?.sticky]);

  function show(node: ReactNode, ev: PointerEvent, sticky: boolean, wide = false) {
    setTip({ node, x: ev.clientX, y: ev.clientY, sticky, wide });
  }

  function hoverProps(node: ReactNode, wide = false) {
    return {
      onPointerEnter: (ev: PointerEvent) => {
        if (ev.pointerType === "mouse") show(node, ev, false, wide);
      },
      onPointerMove: (ev: PointerEvent) => {
        if (ev.pointerType !== "mouse") return;
        setTip((cur) =>
          cur && !cur.sticky ? { ...cur, x: ev.clientX, y: ev.clientY } : cur,
        );
      },
      onPointerLeave: (ev: PointerEvent) => {
        if (ev.pointerType === "mouse") {
          setTip((cur) => (cur?.sticky ? cur : null));
        }
      },
      onPointerUp: (ev: PointerEvent) => {
        if (ev.pointerType === "mouse") return;
        ev.stopPropagation();
        show(node, ev, true, wide);
      },
    };
  }

  return (
    <div className="timeline">
      <div className="timeline-scroll">
        <div className="timeline-board">
          <div
            className="timeline-track"
            onClick={(ev) => {
              const rect = ev.currentTarget.getBoundingClientRect();
              const t = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
              onYear(nearestYear(RULE_MIN + t * (RULE_MAX - RULE_MIN), stepperYears));
            }}
          >
            <div className="axis-line" />
            {YEAR_VALUES.map((y) => {
              const info = tickInfo.get(y);
              const node = info ? (
                <>
                  <div className="viz-tip-title">{info.date}</div>
                  {info.title ? <div className="viz-tip-body">{info.title}</div> : null}
                </>
              ) : null;
              return (
                <span
                  key={y}
                  className="axis-tick"
                  style={{ left: `${pct(y)}%` }}
                  {...(node ? hoverProps(node) : {})}
                />
              );
            })}
            {AXIS_MARKS.map((m) => {
              const sample = emperors.find((e) => e.dynastyStart === m.year);
              const node = sample ? (
                <>
                  <div className="viz-tip-title">{sample.dynasty}</div>
                  <div className="viz-tip-period">{sample.dynastyPeriod}</div>
                </>
              ) : null;
              return (
                <span
                  key={m.year}
                  className="axis-bronze"
                  style={{ left: `${pct(m.year)}%` }}
                  {...(node ? hoverProps(node) : {})}
                >
                  <img src={asset("images/timeline/year-bead.png")} alt="" />
                  <em>{m.label}</em>
                </span>
              );
            })}
            {DYNASTIES.map((d) => {
              const dim =
                highlight.dynastyOrder && highlight.dynastyOrder !== d.order;
              const sample = emperors.find((e) => e.dynastyOrder === d.order);
              const node = sample ? (
                <>
                  <div className="viz-tip-title viz-tip-pre">
                    {sample.dynastyLabel}
                  </div>
                  <div className="viz-tip-period">{sample.dynastyPeriod}</div>
                  <div className="viz-tip-bio viz-tip-pre">
                    {sample.dynastyDescription}
                  </div>
                </>
              ) : null;
              return (
                <button
                  key={d.order}
                  type="button"
                  className={`dynasty-mark${dim ? " dim" : ""}`}
                  style={{ left: `${pct(d.year) + MEDAL_OFFSET}%` }}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    onDynasty(highlight.dynastyOrder === d.order ? null : d.order);
                  }}
                  {...(node ? hoverProps(node, true) : {})}
                >
                  <span className="dynasty-medal">
                    <img src={asset("images/timeline/white-button.png")} alt="" />
                    <b>{d.roman}</b>
                  </span>
                  <span className="dynasty-label">
                    {d.lines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
            <span className="axis-arrow" />
            <span
              className="axis-pin"
              style={{ left: `${pct(year)}%` }}
              title={String(year)}
            />
          </div>

          <div className="reign-row">
            {emperors.map((e) => {
              if (e.ruleStart == null || e.ruleEnd == null) return null;
              const left = pct(e.ruleStart);
              const width = Math.max(0.4, pct(e.ruleEnd) - pct(e.ruleStart));
              const dim = Boolean(
                (highlight.emperor && highlight.emperor !== e.name) ||
                  (highlight.dynastyOrder &&
                    highlight.dynastyOrder !== e.dynastyOrder),
              );
              const file = BUST_FILES[e.name];
              const bustTip = (
                <>
                  <div className="viz-tip-title">{e.name}</div>
                  <div className="viz-tip-years">{e.rulingYearsLabel}</div>
                  <div className="viz-tip-bio viz-tip-pre">{e.emperorShortSummary}</div>
                </>
              );
              return (
                <button
                  key={`bust-${e.name}`}
                  type="button"
                  className={`reign reign-bust-slot${dim ? " dim" : ""}`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                  onClick={() => {
                    onEmperor(highlight.emperor === e.name ? null : e.name);
                    onYear(nearestYear(e.ruleStart!, stepperYears));
                  }}
                >
                  {file && (
                    <img
                      className="reign-bust"
                      src={asset(`images/busts/${file}.png`)}
                      alt=""
                      {...hoverProps(bustTip, true)}
                    />
                  )}
                  {e.ruleEnd! - e.ruleStart! >= 2 && (
                    <span
                      className="reign-name"
                      style={
                        e.name === "Vespasian"
                          ? { marginLeft: -8 }
                          : e.name === "Titus"
                            ? { marginLeft: 10 }
                            : undefined
                      }
                    >
                      {e.name}
                    </span>
                  )}
                </button>
              );
            })}
            <div className="reign-band" aria-hidden="true" />
            {emperors.map((e) => {
              if (e.ruleStart == null || e.ruleEnd == null) return null;
              const left = pct(e.ruleStart);
              const width = Math.max(0.4, pct(e.ruleEnd) - pct(e.ruleStart));
              const dim = Boolean(
                (highlight.emperor && highlight.emperor !== e.name) ||
                  (highlight.dynastyOrder &&
                    highlight.dynastyOrder !== e.dynastyOrder),
              );
              const reignTip = (
                <TipRows
                  title={e.name}
                  rows={[
                    {
                      label: e.name === "Pompey the Great" ? "Career Start:" : "Rule Start:",
                      value: formatRule(e.ruleStart),
                    },
                    {
                      label: e.name === "Pompey the Great" ? "Career End:" : "Rule End:",
                      value: formatRule(e.ruleEnd),
                    },
                  ]}
                />
              );
              return (
                <button
                  key={`bar-${e.name}`}
                  type="button"
                  className={`reign reign-bar-slot${dim ? " dim" : ""}`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                  onClick={() => {
                    onEmperor(highlight.emperor === e.name ? null : e.name);
                    onYear(nearestYear(e.ruleStart!, stepperYears));
                  }}
                >
                  <span
                    className="reign-bar"
                    style={{ background: REIGN_COLORS[e.name] ?? "#b7b1a6" }}
                    {...hoverProps(reignTip)}
                  />
                </button>
              );
            })}
            <span
              className="four-emperors-leader"
              style={{ left: `${(pct(68.45) + pct(69.96)) / 2}%` }}
              aria-hidden="true"
            />
            <span
              className="reign-name four-emperors"
              style={{ left: `${(pct(68.45) + pct(69.96)) / 2}%` }}
            >
              Galba, Otho, Vitellius
            </span>
          </div>
        </div>
      </div>
      {tip && (
        <VizTooltip x={tip.x} y={tip.y} wide={tip.wide}>
          {tip.node}
        </VizTooltip>
      )}
    </div>
  );
}

function formatRule(value: number): string {
  const year = Math.round(value);
  return year > 0 ? `${year} AD` : `${Math.abs(year)} BC`;
}

function nearestYear(raw: number, years: number[]): number {
  let best = years[0] ?? YEAR_VALUES[0];
  let dist = Math.abs(raw - best);
  for (const y of years) {
    const d = Math.abs(raw - y);
    if (d < dist) {
      best = y;
      dist = d;
    }
  }
  return best;
}

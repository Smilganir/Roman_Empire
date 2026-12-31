import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { EMPEROR_COLORS, EVENT_MARKER, YEAR_VALUES, asset } from "./constants";
import type { Emperor, Highlight, MapEvent, TimelineRow } from "./types";
import { TipRows, VizTooltip } from "./VizTooltip";

const RULE_MIN = -79;
const RULE_MAX = 117;

const NO_MAPPED_CONQUEST = "#a8a8a8";
const REPUBLICANS = new Set(["Pompey the Great", "Julius Caesar"]);
const SUCCESSION_NAMES = new Set(["Galba", "Otho", "Vitellius"]);
const SUCCESSION_START = 68.43;
const SUCCESSION_END = 70;
const SUCCESSION = [
  { name: "Galba", start: 68.43, end: 69.04, label: "June 68–January 69", detail: "Recognised after Nero's death; killed in Rome in January 69." },
  { name: "Otho", start: 69.04, end: 69.29, label: "January–April 69", detail: "Recognised in Rome in January; died after defeat by Vitellius's forces." },
  { name: "Vitellius", start: 69.29, end: 69.97, label: "April–December 69 (rule); acclaimed in January", detail: "Rhine legions hailed him in January. He gained recognition after Otho's defeat and held Rome until December." },
  { name: "Vespasian", start: 69.50, end: 69.97, label: "July–December 69 (rival claim)", detail: "Troops proclaimed him in July while Vitellius still held Rome. The Senate recognised Vespasian in December." },
] as const;

function successionPct(year: number) {
  return ((year - SUCCESSION_START) / (SUCCESSION_END - SUCCESSION_START)) * 100;
}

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

// The ruler track is 1200 CSS px at every viewport; mobile scrolls it.
const REIGN_TRACK_WIDTH = 1200;
const TRACK_INSET = 55.5;
// Match the dashboard's narrow touch layouts, including short phone landscape.
const MOBILE_TIMELINE = "(max-width: 900px) and (any-pointer: coarse), (max-width: 1000px) and (max-height: 500px) and (orientation: landscape) and (pointer: coarse)";
const BUST_WIDTH = 64;
const BUST_GAP = 68;

function placeBusts(emperors: Emperor[], cfg: TimelineConfig) {
  const busts = emperors.flatMap((emperor) => {
    const file = cfg.busts[emperor.name];
    if (!file || emperor.ruleStart == null || emperor.ruleEnd == null) return [];
    const anchor = pctOf((emperor.ruleStart + emperor.ruleEnd) / 2, cfg.min, cfg.max) * REIGN_TRACK_WIDTH / 100;
    return [{ emperor, file, anchor }];
  }).sort((a, b) => a.anchor - b.anchor);
  // A story with more rulers than the row can hold shows the longest reigns and
  // folds the rest behind a count; the row never spills past the track.
  const limit = cfg.maxBusts ?? Infinity;
  const shown = busts.length > limit ? [...busts].sort((a, b) =>
    (b.emperor.ruleEnd! - b.emperor.ruleStart!) - (a.emperor.ruleEnd! - a.emperor.ruleStart!)).slice(0, limit)
    .sort((a, b) => a.anchor - b.anchor) : busts;
  const ideals = shown.map(({ anchor }, i) => Math.max(
    BUST_WIDTH / 2 + i * BUST_GAP,
    Math.min(REIGN_TRACK_WIDTH - BUST_WIDTH / 2 - (shown.length - 1 - i) * BUST_GAP, anchor),
  ));
  const fromLeft = [...ideals], fromRight = [...ideals];
  for (let i = 1; i < shown.length; i++) fromLeft[i] = Math.max(fromLeft[i], fromLeft[i - 1] + BUST_GAP);
  for (let i = shown.length - 2; i >= 0; i--) fromRight[i] = Math.min(fromRight[i], fromRight[i + 1] - BUST_GAP);
  const placed = shown.map((b, i) => ({ ...b, center: (fromLeft[i] + fromRight[i]) / 2 }));
  return { placed, hidden: busts.length - shown.length };
}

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

function pctOf(year: number, min: number, max: number): number {
  return ((year - min) / (max - min)) * 100;
}

/** The story's timeline shape. The rise story uses these defaults; another
 *  story passes its own so both share one component and one design system. */
export interface TimelineConfig {
  min: number;
  max: number;
  busts: Record<string, string>;
  bustDir?: string;
  /** Most busts the row can hold; the rest are counted, not drawn. */
  maxBusts?: number;
  eras: { order: string; year: number; roman: string; lines: string[] }[];
  axisMarks: { year: number; label: string }[];
  republicans?: ReadonlySet<string>;
  /** Names drawn by a dedicated panel instead of a reign bar. */
  panelNames?: ReadonlySet<string>;
  /** Colour for a reign bar; defaults to the map's emperor palette. */
  colorFor?: (name: string) => string;
  /** A bar only earns its name on the track after this many years. */
  nameMinYears?: number;
  nameNudge?: Record<string, number>;
  /** Lanes for overlapping reigns; 1 is the rise story's single band. */
  lanes?: number;
  trackLabels?: { text: string; year: number }[];
  succession?: {
    start: number;
    end: number;
    toggleYear: number;
    toggleLabel: string;
    title: string;
    intro: string;
    rows: { name: string; start: number; end: number; label: string; detail: string; rivalFrom?: number }[];
  };
  /** Adds the "no conquest attributed" tooltip row. */
  territoryNote?: boolean;
  /** Extra class on the timeline root, for story-specific layout rules. */
  rootClass?: string;
}

interface TipState {
  node: ReactNode;
  x: number;
  y: number;
  sticky: boolean;
  wide?: boolean;
}

/** The rise story keeps exactly the shape it shipped with. */
const RISE_CONFIG: TimelineConfig = {
  min: RULE_MIN,
  max: RULE_MAX,
  busts: BUST_FILES,
  eras: DYNASTIES,
  axisMarks: AXIS_MARKS,
  republicans: REPUBLICANS,
  panelNames: SUCCESSION_NAMES,
  nameMinYears: 2,
  nameNudge: { Vespasian: -8, Titus: 10 },
  lanes: 1,
  trackLabels: [{ text: "Late Republic · political and military leaders", year: RULE_MIN }, { text: "Roman emperors", year: -27 }],
  territoryNote: true,
  succession: {
    start: SUCCESSION_START,
    end: SUCCESSION_END,
    toggleYear: 69,
    toggleLabel: "Year of the Four Emperors",
    title: "Year of the Four Emperors, 68–69 AD",
    intro: "Striped bars mark rival claims before recognition in Rome. The main imperial band begins Vespasian's rule at Senate recognition.",
    rows: SUCCESSION.map((row) => ({ ...row })),
  },
};

interface Props {
  config?: TimelineConfig;
  year: number;
  arrowFocus: { year: number } | null;
  emperors: Emperor[];
  timeline: TimelineRow[];
  mapEvents: MapEvent[];
  mappedConquerors: ReadonlySet<string>;
  stepperYears: number[];
  highlight: Highlight;
  onYear: (year: number) => void;
  onEmperor: (name: string) => void;
  onDynasty: (order: string | null) => void;
}

export default function Timeline({
  config,
  year,
  arrowFocus,
  emperors,
  timeline,
  mapEvents,
  mappedConquerors,
  stepperYears,
  highlight,
  onYear,
  onEmperor,
  onDynasty,
}: Props) {
  const cfg = config ?? RISE_CONFIG;
  const pct = (value: number) => pctOf(value, cfg.min, cfg.max);
  const laneCount = cfg.lanes ?? 1;
  const scrollRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const axisRef = useRef<HTMLDivElement>(null);
  const [canFollow, setCanFollow] = useState(false);
  const [tip, setTip] = useState<TipState | null>(null);
  const [showSuccession, setShowSuccession] = useState(false);
  const republicans = cfg.republicans ?? new Set<string>();
  const panelNames = cfg.panelNames ?? new Set<string>();
  const noMappedConquest = (name: string) => cfg.territoryNote
    ? !republicans.has(name) && !mappedConquerors.has(name)
    : false;
  // Ruler colors use the same palette as the map and ruler-area bars.
  const reignColor = (name: string) => cfg.colorFor
    ? cfg.colorFor(name)
    : noMappedConquest(name) ? NO_MAPPED_CONQUEST : EMPEROR_COLORS[name] ?? NO_MAPPED_CONQUEST;
  const { placed: busts, hidden: hiddenBusts } = useMemo(() => placeBusts(emperors, cfg), [emperors, cfg]);
  // Overlapping reigns stack into lanes, so a story with co-emperors never
  // hides one ruler under another.
  const laneOf = useMemo(() => {
    const lanes: number[] = new Array(laneCount).fill(-Infinity);
    const map = new Map<string, number>();
    for (const emperor of [...emperors].sort((a, b) => (a.ruleStart ?? 0) - (b.ruleStart ?? 0))) {
      if (emperor.ruleStart == null) continue;
      let lane = lanes.findIndex((end) => end <= emperor.ruleStart! + 0.001);
      if (lane < 0) lane = lanes.indexOf(Math.min(...lanes));
      lanes[lane] = emperor.ruleEnd ?? emperor.ruleStart;
      map.set(emperor.name, lane);
    }
    return map;
  }, [emperors, laneCount]);
  const laneHeight = 18 / laneCount;

  const tickInfo = useMemo(() => {
    const map = new Map<number, { date: string; titles: Set<string> }>();
    for (const row of timeline) {
      const y = Math.trunc(row.cleanYear);
      const info = map.get(y) ?? { date: "", titles: new Set<string>() };
      if (row.established && !info.date) info.date = row.established;
      if (row.eventTitle) info.titles.add(row.eventTitle);
      map.set(y, info);
    }
    return map;
  }, [timeline]);

  const mappedYears = useMemo(() => {
    const byYear = new Map<number, Set<string>>();
    for (const event of mapEvents) {
      const y = event.eventYear;
      if (y == null || !Number.isFinite(y) || y < cfg.min || y > cfg.max || event.lat == null || event.lon == null) continue;
      const titles = byYear.get(y) ?? new Set<string>();
      titles.add(event.event);
      byYear.set(y, titles);
    }
    return byYear;
  }, [mapEvents]);
  // The axis shows every year the stepper can select, so a corrected province date
  // always has a tick of its own instead of a neighbouring year carrying its label.
  const axisYears = useMemo(() => [...new Set([...stepperYears, ...mappedYears.keys()])].sort((a, b) => a - b), [mappedYears, stepperYears]);
  const yearTitles = useMemo(() => {
    const map = new Map<number, Set<string>>();
    for (const [year, info] of tickInfo) if (info.titles.size) map.set(year, new Set(info.titles));
    for (const [year, names] of mappedYears) map.set(year, new Set([...(map.get(year) ?? []), ...names]));
    return [...map].sort(([a], [b]) => b - a);
  }, [tickInfo, mappedYears]);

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

  function hoverProps(node: ReactNode, wide = false, anchorBelow = false) {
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
        if (anchorBelow) {
          const box = ev.currentTarget.getBoundingClientRect();
          setTip({ node, x: ev.clientX, y: box.bottom, sticky: true, wide });
        } else show(node, ev, true, wide);
      },
    };
  }

  const cursorX = TRACK_INSET + REIGN_TRACK_WIDTH * pct(year) / 100;
  // A selected era stays fully lit up to its end: the mask that fades the
  // timeline after the current year moves to the era boundary, and the era's
  // own medal and event dots read as active. The year pin itself does not move.
  const activeIndex = highlight.dynastyOrder ? cfg.eras.findIndex(d => d.order === highlight.dynastyOrder) : -1;
  const activeEra = activeIndex >= 0 ? cfg.eras[activeIndex] : undefined;
  const activeEnd = activeEra ? (cfg.eras[activeIndex + 1]?.year ?? cfg.max) : undefined;
  const activeStart = activeEra?.year;
  const cutX = activeEnd != null ? TRACK_INSET + REIGN_TRACK_WIDTH * pct(activeEnd) / 100 : cursorX;
  useLayoutEffect(() => {
    const scroll = scrollRef.current;
    const axis = axisRef.current;
    if (!scroll || !axis) return;
    const mobile = window.matchMedia(MOBILE_TIMELINE);
    const measure = () => {
      // Use the unpadded axis footprint, not scrollWidth: the following rail
      // adds its own padding, which would otherwise manufacture overflow.
      setCanFollow(mobile.matches && axis.offsetLeft + axis.offsetWidth > scroll.clientWidth + 1);
    };
    const size = new ResizeObserver(measure);
    size.observe(scroll);
    size.observe(axis);
    mobile.addEventListener("change", measure);
    measure();
    return () => { size.disconnect(); mobile.removeEventListener("change", measure); };
  }, []);
  useLayoutEffect(() => {
    const scroll = scrollRef.current;
    const board = boardRef.current;
    if (!canFollow || !arrowFocus || !scroll || !board) return;
    const x = TRACK_INSET + REIGN_TRACK_WIDTH * pct(arrowFocus.year) / 100;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroll.scrollTo({ left: board.offsetLeft + x - scroll.clientWidth / 2, behavior: reduced ? "auto" : "smooth" });
  }, [arrowFocus, canFollow]);
  const succession = cfg.succession;
  const quarterCut = succession ? Math.max(0, Math.min(100, ((year - succession.start) / (succession.end - succession.start)) * 100)) : 0;
  const successionStyle = succession && year < succession.end
    ? { "--timeline-cut": `${quarterCut}%` } as CSSProperties : undefined;

  return (
    <div className={`timeline${cfg.rootClass ? ` ${cfg.rootClass}` : ""}`}>
      <div ref={scrollRef} className="timeline-scroll" data-following={canFollow && !!arrowFocus}>
        <div className="timeline-scroll-rail"><div className="timeline-board" ref={boardRef}>
          <div className="timeline-layers" style={year < cfg.max
            ? { "--timeline-cut": `${cutX}px` } as CSSProperties : undefined}>
          <div
            className="timeline-track"
            ref={axisRef}
            onClick={(ev) => {
              const rect = ev.currentTarget.getBoundingClientRect();
              const t = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
              onYear(nearestYear(cfg.min + t * (cfg.max - cfg.min), stepperYears));
            }}
          >
            <div className="axis-line" />
            {axisYears.map((y) => {
              const info = tickInfo.get(y);
              const mapped = mappedYears.get(y);
              const detail = yearTitles.find(([eventYear]) => eventYear <= y);
              const dateLabel = (value: number) => `${Math.abs(value)} ${value < 0 ? "BC" : "AD"}`;
              const node = (
                <>
                  <div className="viz-tip-title">{info?.date || dateLabel(y)}</div>
                  {detail && detail[0] !== y && <div className="viz-tip-period">Most recent {detail[1].size === 1 ? "event" : "events"} ({dateLabel(detail[0])})</div>}
                  {detail
                    ? [...detail[1]].map(title => <div className="viz-tip-body" key={title}>{title}</div>)
                    : <div className="viz-tip-body">No event recorded for this year.</div>}
                </>
              );
              return (
                <span
                  key={y}
                  className={`axis-tick${mapped ? " axis-tick-mapped" : ""}${activeStart != null
                    ? (y < activeStart || y > (activeEnd ?? cfg.max) ? " tick-outside" : " tick-inside")
                    : ""}`}
                  style={{ left: `${pct(y)}%` }}
                  data-tick-year={y}
                  {...hoverProps(node)}
                >
                  {mapped && <i className="axis-map-event" style={{ backgroundColor: EVENT_MARKER.fill, borderColor: EVENT_MARKER.edge }} aria-hidden="true" />}
                </span>
              );
            })}
            {cfg.axisMarks.map((m) => {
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
            {cfg.eras.map((d) => {
              // Only the dynasties after the selected one dim; earlier ones keep full strength.
              const dim =
                highlight.dynastyOrder != null && d.order > highlight.dynastyOrder;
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
                  className={`dynasty-mark${dim ? " dim" : ""}${activeEra?.order === d.order ? " active" : ""}`}
                  style={{ left: `${pct(d.year) + MEDAL_OFFSET}%` }}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    const next = highlight.dynastyOrder === d.order ? null : d.order;
                    onDynasty(next);
                    // Opening an era also moves the map to it, the way a click on
                    // the track moves it to a year. The medal's year is the era's
                    // start, snapped to a stepper year so the arrows keep working.
                    if (next) onYear(nearestYear(d.year, stepperYears));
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
          </div>

          <div className="reign-row">
            <svg className="reign-bust-guides" viewBox="0 0 1200 82" preserveAspectRatio="none" aria-hidden="true">
              {busts.map(({ emperor, center, anchor }) => Math.abs(center - anchor) > 2 ? (
                <line key={emperor.name} x1={center} y1="73" x2={anchor} y2="82" />
              ) : null)}
            </svg>
            {busts.map(({ emperor: e, file, center }) => {
              const dim = Boolean(
                ((highlight.dimEmperor ?? highlight.emperor) && (highlight.dimEmperor ?? highlight.emperor) !== e.name) ||
                  (highlight.dynastyOrder != null && e.dynastyOrder != null && e.dynastyOrder > highlight.dynastyOrder),
              );
              const bustTip = (
                <>
                  <div className="viz-tip-title">{e.name}</div>
                  <div className="viz-tip-years">{e.rulingYearsLabel}</div>
                  <div className="viz-tip-bio viz-tip-pre">{e.emperorShortSummary}</div>
                  {e.bioSource && <div className="viz-tip-period">Source: {new URL(e.bioSource).hostname.replace(/^www\./, "")}</div>}
                </>
              );
              return (
                <button
                  key={`bust-${e.name}`}
                  type="button"
                  className={`reign reign-bust-slot${dim ? " dim" : ""}`}
                  style={{ left: `${center / REIGN_TRACK_WIDTH * 100}%`, width: BUST_WIDTH }}
                  aria-label={e.name}
                  aria-pressed={highlight.emperor === e.name}
                  onClick={() => onEmperor(e.name)}
                  {...hoverProps(bustTip, true, true)}
                >
                  <img className="reign-bust" src={asset(`${cfg.bustDir ?? "images/busts"}/${file}.png`)} alt="" />
                </button>
              );
            })}
            <div className="reign-band" aria-hidden="true" />
            {emperors.map((e) => {
              if (panelNames.has(e.name) || e.ruleStart == null || e.ruleEnd == null) return null;
              const left = pct(e.ruleStart);
              const width = Math.max(0.4, pct(e.ruleEnd) - pct(e.ruleStart));
              const dim = Boolean(
                ((highlight.dimEmperor ?? highlight.emperor) && (highlight.dimEmperor ?? highlight.emperor) !== e.name) ||
                  (highlight.dynastyOrder != null && e.dynastyOrder != null && e.dynastyOrder > highlight.dynastyOrder),
              );
              const republican = republicans.has(e.name);
              const reignTip = republican ? (
                <TipRows title={e.name} rows={[{ label: "Republican period shown:", value: e.rulingYearsLabel ?? "" }]} />
              ) : (
                <TipRows
                  title={e.name}
                  rows={[
                    {
                      label: "Rule Start:",
                      value: formatRule(e.ruleStart),
                    },
                    {
                      label: "Rule End:",
                      value: formatRule(e.ruleEnd),
                    },
                    ...(noMappedConquest(e.name) ? [{ label: "Territory:", value: "No conquest attributed on this map" }] : []),
                  ]}
                />
              );
              return (
                <button
                  key={`bar-${e.name}`}
                  type="button"
                  className={`reign reign-bar-slot${republican ? " republican-bar-slot" : ""}${dim ? " dim" : ""}`}
                  style={{ left: `${left}%`, width: `${width}%`, top: 82 + (laneOf.get(e.name) ?? 0) * laneHeight, height: laneHeight }}
                  aria-label={e.name}
                  aria-pressed={highlight.emperor === e.name}
                  onClick={() => onEmperor(e.name)}
                >
                  <span
                    className={`reign-bar${noMappedConquest(e.name) ? " no-mapped-conquest" : ""}${!republican && e.ruleEnd < cfg.max ? " has-reign-seam" : ""}${e.name === "Julius Caesar" ? " has-republican-seam" : ""}`}
                    style={{ background: reignColor(e.name) }}
                    {...hoverProps(reignTip)}
                  />
                  {e.ruleEnd - e.ruleStart >= (cfg.nameMinYears ?? 2) && (
                    <span className="reign-name" aria-hidden="true" style={{
                      top: 20,
                      marginLeft: cfg.nameNudge?.[e.name],
                      pointerEvents: "none",
                    }}>
                      {e.name}
                    </span>
                  )}
                </button>
              );
            })}
            {cfg.trackLabels?.map((label, i) => (
              <span key={label.text} className={`track-label ${i === 0 ? "republican-track" : "imperial-track"}`} style={{ left: `${pct(label.year)}%` }}>{label.text}</span>
            ))}
            {hiddenBusts > 0 && (
              <span className="track-label reign-fold-note" style={{ right: 0, left: "auto", top: 134 }}>+{hiddenBusts} more rulers, portraits not drawn at this width</span>
            )}
            {succession && (
              <button
                type="button"
                className="succession-toggle"
                style={{ left: `${pct(succession.toggleYear)}%` }}
                aria-controls="succession-panel"
                aria-expanded={showSuccession}
                onClick={() => setShowSuccession((open) => !open)}
              >
                {succession.toggleLabel} {showSuccession ? "▴" : "▾"}
              </button>
            )}
          </div>
          </div>
          <span
            className="axis-pin"
            style={{
              left: cursorX,
              // Keep the label inside the strip at either end, where it would otherwise
              // run over the end-of-rail arrow. --pin-anchor keeps the hairline on the
              // year itself once the pill is clamped to the strip edge.
              transform: pct(year) > 97 ? "translateX(-100%)" : pct(year) < 3 ? "translateX(0)" : "translateX(-50%)",
              "--pin-anchor": pct(year) > 97 ? "100%" : pct(year) < 3 ? "0%" : "50%",
            } as CSSProperties}
            title={String(year)}
          >
            {Math.abs(year)} {year < 0 ? "BC" : "AD"}
          </span>
        </div></div>
      </div>
      {showSuccession && succession && (
        <section id="succession-panel" className="succession-panel" style={successionStyle} aria-label={succession.title}>
          <div className="succession-heading">
            <h2>{succession.title}</h2>
            <button type="button" className="succession-close" aria-label="Close succession details" onClick={() => setShowSuccession(false)}>×</button>
          </div>
          <p>{succession.intro}</p>
          <div className="succession-axis" aria-hidden="true">
            {[{ year: succession.start, label: "June 68" }, { year: 69, label: "Jan 69" }, { year: 69.5, label: "July 69" }, { year: succession.end, label: "Dec 69" }].map(({ year: date, label }, index) => (
              <span key={date} className={date > year ? "timeline-future" : undefined} style={{ left: `${succession ? ((date - succession.start) / (succession.end - succession.start)) * 100 : 0}%`, transform: `translateX(${index === 0 ? 0 : index === 3 ? -100 : -50}%)` }}>{label}</span>
            ))}
          </div>
          {succession.rows.map(({ name, start, end, label, detail, rivalFrom }) => (
            <div className="succession-row" key={name}>
              <b className={start > year ? "timeline-future" : undefined}>{name}</b> <span className={start > year ? "timeline-future" : undefined}>{label}</span>
              <div className="succession-rail" aria-hidden="true">
                {rivalFrom != null && <span className="rival" style={{ left: `${succession ? ((rivalFrom - succession.start) / (succession.end - succession.start)) * 100 : 0}%`, width: `${succession ? ((start - rivalFrom) / (succession.end - succession.start)) * 100 : 0}%`, backgroundColor: reignColor(name) }} />}
                <span className={name === "Vespasian" ? "rival" : undefined} style={{ left: `${successionPct(start)}%`, width: `${successionPct(end) - successionPct(start)}%`, backgroundColor: reignColor(name) }} />
              </div>
              <small className={start > year ? "timeline-future" : undefined}>{detail}</small>
            </div>
          ))}
        </section>
      )}
      {tip && (
        <VizTooltip x={tip.x} y={tip.y} wide={tip.wide}>
          {tip.node}
        </VizTooltip>
      )}
    </div>
  );
}

function formatRule(value: number): string {
  const year = Math.trunc(value);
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

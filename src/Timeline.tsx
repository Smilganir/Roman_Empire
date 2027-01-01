import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { EMPEROR_COLORS, EVENT_MARKER, YEAR_VALUES, asset } from "./constants";
import type { Emperor, Highlight, MapEvent, TimelineRow } from "./types";
import { TipRows, VizTooltip } from "./VizTooltip";

const RULE_MIN = -105;
const RULE_MAX = 117;

const NO_MAPPED_CONQUEST = "#a8a8a8";
const REPUBLICANS = new Set(["Gaius Marius", "Sulla", "Pompey the Great", "Julius Caesar"]);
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
  "Gaius Marius": "marius",
  "Sulla": "sulla",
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

function placeBusts(emperors: Emperor[]) {
  const busts = emperors.flatMap((emperor) => {
    const file = BUST_FILES[emperor.name];
    if (!file || emperor.ruleStart == null || emperor.ruleEnd == null) return [];
    const anchor = pct((emperor.ruleStart + emperor.ruleEnd) / 2) * REIGN_TRACK_WIDTH / 100;
    return [{ emperor, file, anchor }];
  }).sort((a, b) => a.anchor - b.anchor);
  const ideals = busts.map(({ anchor }, i) => Math.max(
    BUST_WIDTH / 2 + i * BUST_GAP,
    Math.min(REIGN_TRACK_WIDTH - BUST_WIDTH / 2 - (busts.length - 1 - i) * BUST_GAP, anchor),
  ));
  const fromLeft = [...ideals], fromRight = [...ideals];
  for (let i = 1; i < busts.length; i++) fromLeft[i] = Math.max(fromLeft[i], fromLeft[i - 1] + BUST_GAP);
  for (let i = busts.length - 2; i >= 0; i--) fromRight[i] = Math.min(fromRight[i], fromRight[i + 1] - BUST_GAP);
  return busts.map((b, i) => ({ ...b, center: (fromLeft[i] + fromRight[i]) / 2 }));
}

const DYNASTIES = [
  {
    order: "a",
    year: -105,
    end: -27,
    roman: "Ⅰ",
    lines: ["Transition from", "Republic to Empire"],
  },
  {
    order: "b",
    year: -27,
    end: 14,
    roman: "Ⅱ",
    lines: ["Augustus and the Establishment", "of the Roman Empire"],
  },
  {
    order: "c",
    year: 14,
    end: 69,
    roman: "Ⅲ",
    lines: ["Julio-Claudian Dynasty", "and Turmoil"],
  },
  {
    order: "d",
    year: 69,
    end: 96,
    roman: "Ⅳ",
    lines: ["Flavian Dynasty", "and the Jewish War"],
  },
  {
    order: "e",
    year: 96,
    end: 117,
    roman: "Ⅴ",
    lines: ['The "Five', 'Good Emperors"'],
  },
];


const AXIS_MARKS = [
  { year: -105, label: "105 BC" },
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
  const scrollRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const axisRef = useRef<HTMLDivElement>(null);
  const [canFollow, setCanFollow] = useState(false);
  // The ruler is measured, not assumed: the first centring pass can run before the
  // axis has its width, scroll to nothing and mark itself done. Feeding the
  // measured width into the effect lets it centre again once the ruler is real.
  const [axisWidth, setAxisWidth] = useState(0);
  const [tip, setTip] = useState<TipState | null>(null);
  const [showSuccession, setShowSuccession] = useState(false);
  // A ruler with no territory attributed on the map reads as grey with a white
  // seam, republican or not: Marius and Sulla hold no mapped province, so their
  // old republican hatch was claiming ground the map does not show.
  const noMappedConquest = (name: string) => !mappedConquerors.has(name);
  // Bust images are not all exposed alike: measured over their own pixels,
  // Marius sits at 136 and Sulla at 151 against about 180 for the rest, so each
  // lifts by the factor that brings it to that mean.
  const BUST_BRIGHTNESS: Record<string, number> = { "Gaius Marius": 1.32, Sulla: 1.19 };
  const bustFilter = (name: string) => {
    const factor = BUST_BRIGHTNESS[name];
    return factor ? `brightness(${factor})` : undefined;
  };
  // Ruler colors use the same palette as the map and ruler-area bars.
  const reignColor = (name: string) => noMappedConquest(name) ? NO_MAPPED_CONQUEST : EMPEROR_COLORS[name] ?? NO_MAPPED_CONQUEST;
  const busts = useMemo(() => placeBusts(emperors), [emperors]);

  // Gold connectors: each era medal runs back to its own start marker on the
  // axis, the way the reference draws them. The run ends where the medal begins,
  // so it never crosses the era's own label, and its width is measured from the
  // medal rather than guessed from the chip's text.
  const markRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [elbowWidths, setElbowWidths] = useState<number[]>([]);
  useEffect(() => {
    const measure = () => {
      const track = axisRef.current;
      if (!track) return;
      const trackRect = track.getBoundingClientRect();
      setElbowWidths(DYNASTIES.map((d, i) => {
        const el = markRefs.current[i];
        if (!el) return 0;
        const startX = trackRect.width * pct(d.year) / 100;
        return Math.max(0, el.getBoundingClientRect().left - trackRect.left - startX);
      }));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [emperors, axisWidth]);

  // Ruler labels: a two- or three-year reign has a bar a few pixels wide, so its
  // centred label ran into its neighbour's ("TituDomitian"). Each label is placed
  // on the track in order and pushed clear of the one before it, so the names stay
  // in their sequence and keep their own bar's centre wherever there is room.
  const rulerLabelOffsets = useMemo(() => {
    const TRACK = 1200, PER_CHAR = 6.9, GAP = 6;
    const placed: Array<{ name: string; centre: number; half: number }> = [];
    const out = new Map<string, number>();
    for (const e of emperors) {
      if (e.ruleStart == null || e.ruleEnd == null) continue;
      if (e.ruleEnd - e.ruleStart < 2) continue;
      const centre = (pct(e.ruleStart) + pct(e.ruleEnd)) / 2 / 100 * TRACK;
      const half = (e.name.length * PER_CHAR) / 2;
      placed.push({ name: e.name, centre, half });
    }
    let lastRight = -Infinity;
    for (const item of placed) {
      const wanted = item.centre;
      const left = Math.max(wanted - item.half, lastRight + GAP);
      const centre = left + item.half;
      out.set(item.name, centre - item.centre);
      lastRight = left + item.half * 2;
    }
    return out;
  }, [emperors]);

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
      if (y == null || !Number.isFinite(y) || y < RULE_MIN || y > RULE_MAX || event.lat == null || event.lon == null) continue;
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
  const activeIndex = highlight.dynastyOrder ? DYNASTIES.findIndex(d => d.order === highlight.dynastyOrder) : -1;
  const activeEra = activeIndex >= 0 ? DYNASTIES[activeIndex] : undefined;
  const activeEnd = activeEra ? (DYNASTIES[activeIndex + 1]?.year ?? RULE_MAX) : undefined;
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
      setAxisWidth(Math.round(axis.offsetWidth));
    };
    const size = new ResizeObserver(measure);
    size.observe(scroll);
    size.observe(axis);
    mobile.addEventListener("change", measure);
    measure();
    return () => { size.disconnect(); mobile.removeEventListener("change", measure); };
  }, []);
  // Keep the selected year in the middle of the strip on phones. The ruler is
  // wider than the screen, so a step or a tap that leaves the marker off-screen
  // reads as if the selection was lost. This follows the year itself, not just
  // the arrows, so a tap on an event or on the ruler centres the same way.
  const centredOn = useRef<number | null>(null);
  const ownScroll = useRef(false);
  const centre = () => {
    const scroll = scrollRef.current;
    const board = boardRef.current;
    if (!canFollow || !scroll || !board) return;
    const x = TRACK_INSET + REIGN_TRACK_WIDTH * pct(year) / 100;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ownScroll.current = true;
    scroll.scrollTo({ left: board.offsetLeft + x - scroll.clientWidth / 2, behavior: reduced ? "auto" : "smooth" });
    window.setTimeout(() => { ownScroll.current = false; }, reduced ? 60 : 700);
  };
  const centredWidth = useRef(0);
  useLayoutEffect(() => {
    if (centredOn.current === year && centredWidth.current === axisWidth) return;
    if (axisWidth < 40) return;
    centredOn.current = year;
    centredWidth.current = axisWidth;
    centre();
  }, [year, canFollow, axisWidth]);
  // Opening a city panel re-lays out the strip and can drop the scroll position
  // back to the start, which leaves the selected year off-screen even though the
  // centring above already ran. Any scroll that is not ours and lands at the
  // start re-centres once.
  useLayoutEffect(() => {
    const scroll = scrollRef.current;
    if (!canFollow || !scroll) return;
    const onScroll = () => {
      if (ownScroll.current || scroll.scrollLeft > 4) return;
      const x = TRACK_INSET + REIGN_TRACK_WIDTH * pct(year) / 100;
      if (x - scroll.clientWidth / 2 < 8) return;
      centre();
    };
    scroll.addEventListener("scroll", onScroll, { passive: true });
    return () => scroll.removeEventListener("scroll", onScroll);
  }, [year, canFollow]);
  const quarterCut = Math.max(0, Math.min(100, successionPct(year)));
  const successionStyle = year < SUCCESSION_END
    ? { "--timeline-cut": `${quarterCut}%` } as CSSProperties : undefined;

  return (
    <div className="timeline">
      <div ref={scrollRef} className="timeline-scroll" data-following={canFollow && !!arrowFocus}>
        <div className="timeline-scroll-rail"><div className="timeline-board" ref={boardRef}>
          <div className="timeline-layers" style={year < RULE_MAX
            ? { "--timeline-cut": `${cutX}px` } as CSSProperties : undefined}>
          <div
            className="timeline-track"
            ref={axisRef}
            onClick={(ev) => {
              const rect = ev.currentTarget.getBoundingClientRect();
              const t = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
              onYear(nearestYear(RULE_MIN + t * (RULE_MAX - RULE_MIN), stepperYears));
            }}
          >
            {DYNASTIES.map((d, i) => (
              <span
                key={`elbow-${d.order}`}
                className="dynasty-elbow"
                style={{ left: `${pct(d.year)}%`, width: `${elbowWidths[i] ?? 0}px` }}
                aria-hidden="true"
              />
            ))}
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
                    ? (y < activeStart || y > (activeEnd ?? RULE_MAX) ? " tick-outside" : " tick-inside")
                    : ""}`}
                  style={{ left: `${pct(y)}%` }}
                  data-tick-year={y}
                  {...hoverProps(node)}
                >
                  {mapped && <i className="axis-map-event" style={{ backgroundColor: EVENT_MARKER.fill, borderColor: EVENT_MARKER.edge }} aria-hidden="true" />}
                </span>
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
                  ref={(el) => { markRefs.current[DYNASTIES.indexOf(d)] = el; }}
                  className={`dynasty-mark${dim ? " dim" : ""}${activeEra?.order === d.order ? " active" : ""}${d === DYNASTIES[DYNASTIES.length - 1] ? " dynasty-mark-last" : ""}`}
                  style={{ "--chip-mid": `${pct((d.year + (d.end ?? RULE_MAX)) / 2)}%`, "--chip-start": `${pct(d.year) + 2.5}%` } as React.CSSProperties}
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
                  <img className="reign-bust" src={asset(`images/busts/${file}.png`)} alt="" style={bustFilter(e.name) ? { filter: bustFilter(e.name) } : undefined} />
                </button>
              );
            })}
            <div className="reign-band" aria-hidden="true" />
            {emperors.map((e) => {
              if (SUCCESSION_NAMES.has(e.name) || e.ruleStart == null || e.ruleEnd == null) return null;
              const left = pct(e.ruleStart);
              const width = Math.max(0.4, pct(e.ruleEnd) - pct(e.ruleStart));
              const dim = Boolean(
                ((highlight.dimEmperor ?? highlight.emperor) && (highlight.dimEmperor ?? highlight.emperor) !== e.name) ||
                  (highlight.dynastyOrder != null && e.dynastyOrder != null && e.dynastyOrder > highlight.dynastyOrder),
              );
              const republican = REPUBLICANS.has(e.name);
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
                  style={{ left: `${left}%`, width: `${width}%` }}
                  aria-label={e.name}
                  aria-pressed={highlight.emperor === e.name}
                  onClick={() => onEmperor(e.name)}
                >
                  <span
                    className={`reign-bar${noMappedConquest(e.name) ? " no-mapped-conquest" : ""}${(!republican || noMappedConquest(e.name)) && e.ruleEnd < RULE_MAX ? " has-reign-seam" : ""}${e.name === "Julius Caesar" ? " has-republican-seam" : ""}${emperors.indexOf(e) > 0 ? " bar-seam" : ""}`}
                    style={{ background: reignColor(e.name) }}
                    {...hoverProps(reignTip)}
                  />
                  {e.ruleEnd - e.ruleStart >= 2 && (
                    <span className="reign-name" aria-hidden="true" style={{
                      top: 20,
                      marginLeft: rulerLabelOffsets.get(e.name) ?? undefined,
                      pointerEvents: "none",
                    }}>
                      {e.name}
                    </span>
                  )}
                </button>
              );
            })}
            <span className="track-label republican-track">Late Republic · political and military leaders</span>
            <span className="track-label imperial-track" style={{ left: `${pct(-27)}%` }}>Roman emperors</span>
            <button
              type="button"
              className="succession-toggle"
              style={{ left: `${pct(69)}%` }}
              aria-controls="succession-panel"
              aria-expanded={showSuccession}
              onClick={() => setShowSuccession((open) => !open)}
            >
              Year of the Four Emperors {showSuccession ? "▴" : "▾"}
            </button>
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
      {showSuccession && (
        <section id="succession-panel" className="succession-panel" style={successionStyle} aria-label="Roman succession, June 68 to December 69 AD">
          <div className="succession-heading">
            <h2>Year of the Four Emperors, 68–69 AD</h2>
            <button type="button" className="succession-close" aria-label="Close succession details" onClick={() => setShowSuccession(false)}>×</button>
          </div>
          <p>Striped bars mark rival claims before recognition in Rome. The main imperial band begins Vespasian's rule at Senate recognition.</p>
          <div className="succession-axis" aria-hidden="true">
            {[{ year: 68.43, label: "June 68" }, { year: 69, label: "Jan 69" }, { year: 69.5, label: "July 69" }, { year: 69.97, label: "Dec 69" }].map(({ year: date, label }, index) => (
              <span key={date} className={date > year ? "timeline-future" : undefined} style={{ left: `${successionPct(date)}%`, transform: `translateX(${index === 0 ? 0 : index === 3 ? -100 : -50}%)` }}>{label}</span>
            ))}
          </div>
          {SUCCESSION.map(({ name, start, end, label, detail }) => (
            <div className="succession-row" key={name}>
              <b className={start > year ? "timeline-future" : undefined}>{name}</b> <span className={start > year ? "timeline-future" : undefined}>{label}</span>
              <div className="succession-rail" aria-hidden="true">
                {name === "Vitellius" && <span className="rival" style={{ left: `${successionPct(69.01)}%`, width: `${successionPct(start) - successionPct(69.01)}%`, backgroundColor: reignColor(name) }} />}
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

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FALL_CHAPTERS,
  FALL_EMPERORS,
  FALL_EVENTS,
  FALL_FIRST_YEAR,
  FALL_LAST_YEAR,
  FALL_PERIOD_COLORS,
  FALL_YEARS,
  fallChapterFor,
  fallReignLabel,
} from "./fallData";
import type { FallEmperor } from "./fallData";

const TRACK_WIDTH = 1200;

function pct(year: number): number {
  return ((year - FALL_FIRST_YEAR) / (FALL_LAST_YEAR - FALL_FIRST_YEAR)) * 100;
}

const AXIS_YEARS = [117, 200, 235, 284, 337, 395, 410, 439, 476];

export default function FallTimeline({
  year,
  onYear,
  mobile = false,
}: {
  year: number;
  onYear: (year: number) => void;
  mobile?: boolean;
}) {
  const width = mobile ? 900 : TRACK_WIDTH;
  const scrollRef = useRef<HTMLDivElement>(null);
  // On a phone the strip is wider than the screen: keep the selected year in
  // view whenever the year changes, so stepping never leaves the marker off-screen.
  useEffect(() => {
    const view = scrollRef.current;
    if (!view || view.scrollWidth <= view.clientWidth + 4) return;
    const x = (pct(year) / 100) * view.scrollWidth;
    view.scrollTo({ left: Math.max(0, x - view.clientWidth / 2), behavior: "smooth" });
  }, [year]);
  const [picked, setPicked] = useState<FallEmperor | null>(null);
  const chapter = fallChapterFor(year);

  const periods = useMemo(() => {
    const seen: string[] = [];
    for (const emperor of FALL_EMPERORS) if (!seen.includes(emperor.period)) seen.push(emperor.period);
    return seen;
  }, []);

  return (
    <div className="fall-timeline">
      <div className="fall-timeline-scroll" ref={scrollRef}>
        <div className="fall-track" style={{ width, minWidth: width }}>
          <div className="fall-chapters" aria-label="Chapters">
            {FALL_CHAPTERS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="fall-chapter"
                aria-current={entry.id === chapter.id}
                style={{ left: `${pct(entry.from)}%`, width: `${pct(entry.to) - pct(entry.from)}%` }}
                title={`${entry.lines.join(" ")} — ${entry.summary}`}
                onClick={() => onYear(entry.from)}
              >
                <b>{entry.roman}</b>
                <span>{entry.lines[0]}<br />{entry.lines[1]}</span>
              </button>
            ))}
          </div>

          <div className="fall-reigns" aria-label="Reigns, AD 117 to 476">
            {FALL_EMPERORS.map((emperor) => {
              const start = Math.max(emperor.start, FALL_FIRST_YEAR);
              const end = Math.min(emperor.end + 1, FALL_LAST_YEAR);
              const left = pct(start);
              const widthPct = Math.max(0.24, pct(end) - pct(start));
              const top = emperor.realm === "both" ? 3 : emperor.realm === "west" ? 2 : 17;
              const height = emperor.realm === "both" ? 24 : 11;
              return (
                <button
                  key={`${emperor.name}-${emperor.start}`}
                  type="button"
                  className="fall-reign"
                  data-dim={emperor.realm !== "both" && year < 395 ? "true" : "false"}
                  style={{
                    left: `${left}%`,
                    width: `${widthPct}%`,
                    top,
                    height,
                    background: FALL_PERIOD_COLORS[emperor.period] ?? "#a0a18f",
                    border: "none",
                    padding: 0,
                  }}
                  title={`${emperor.name} · ${fallReignLabel(emperor)}${emperor.realm === "east" ? " · East" : emperor.realm === "west" ? " · West" : ""}${emperor.note ? ` · ${emperor.note}` : ""}`}
                  aria-label={`${emperor.name}, ${fallReignLabel(emperor)}`}
                  onMouseEnter={() => setPicked(emperor)}
                  onMouseLeave={() => setPicked(null)}
                  onFocus={() => setPicked(emperor)}
                  onBlur={() => setPicked(null)}
                  onClick={() => {
                    setPicked(emperor);
                    onYear(Math.min(Math.max(start, FALL_FIRST_YEAR), FALL_LAST_YEAR));
                  }}
                />
              );
            })}
            <span className="fall-split" style={{ left: `${pct(395)}%` }} aria-hidden="true" />
            <span className="fall-now" style={{ left: `${pct(year)}%` }} aria-hidden="true" />
          </div>

          <div className="fall-events" aria-label="Events">
            {FALL_EVENTS.map((event) => (
              <button
                key={`${event.year}-${event.place}`}
                type="button"
                className="fall-event-pin"
                style={{ left: `${pct(event.year)}%`, border: "1px solid #813d3a", padding: 0 }}
                title={`${event.label} · ${event.place}: ${event.text}`}
                aria-label={`${event.label}: ${event.text}`}
                onClick={() => onYear(event.year)}
              />
            ))}
            <span className="fall-now" style={{ left: `${pct(year)}%` }} aria-hidden="true" />
          </div>

          <div className="fall-axis" aria-label="Jump to a year">
            {AXIS_YEARS.map((tick) => (
              <button
                key={tick}
                type="button"
                className="fall-tick"
                style={{ left: `${pct(tick)}%`, background: "none", border: "none", padding: 0, cursor: "pointer" }}
                aria-label={`Go to ${tick} AD`}
                title={`Go to ${tick} AD`}
                onClick={() => onYear(tick)}
              >
                {tick}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul className="fall-legend">
        {periods.map((period) => (
          <li key={period}>
            <span className="fall-swatch" style={{ background: FALL_PERIOD_COLORS[period] ?? "#a0a18f" }} />
            {period}
          </li>
        ))}
        <li><span className="fall-swatch" style={{ background: "#e89a97", border: "1px solid #813d3a" }} />event</li>
        <li style={{ color: "#7c332c" }}>West on top, East below after 395</li>
      </ul>
      <div className="fall-chapter-note">
        <b style={{ color: "#7c332c" }}>{chapter.roman}</b> {chapter.lines.join(" · ")} — {chapter.summary}
      </div>
      <div className="fall-legend fall-steps-line" style={{ opacity: 0.75 }}>
        {picked ? (
          <span>
            <b style={{ color: "#7c332c" }}>{picked.name}</b> · {fallReignLabel(picked)}
            {picked.realm === "east" ? " · East" : picked.realm === "west" ? " · West" : ""}
            {picked.note ? ` — ${picked.note}` : ""}
          </span>
        ) : (
          <span>{FALL_YEARS.length} dated steps · tap a reign for the emperor, or an event, to move the year</span>
        )}
      </div>
      <div className="fall-scroll-hint">
        {picked ? (
          <span>
            <b style={{ color: "#7c332c" }}>{picked.name}</b> · {fallReignLabel(picked)}
            {picked.note ? ` — ${picked.note}` : ""}
          </span>
        ) : (
          <span>Swipe the strip sideways for the later chapters →</span>
        )}
      </div>
    </div>
  );
}

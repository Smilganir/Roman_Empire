import { YEAR_VALUES, asset } from "./constants";
import type { Emperor, Highlight } from "./types";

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
    roman: "I",
    lines: ["Transition from", "Republic to Empire"],
  },
  {
    order: "b",
    year: -30,
    roman: "II",
    lines: ["Augustus and the Establishment", "of the Roman Empire"],
  },
  {
    order: "c",
    year: 14,
    roman: "III",
    lines: ["Julio-Claudian Dynasty", "and Turmoil"],
  },
  {
    order: "d",
    year: 69,
    roman: "IV",
    lines: ["Flavian Dynasty", "and the Jewish War"],
  },
  {
    order: "e",
    year: 96,
    roman: "V",
    lines: ['The "Five', 'Good Emperors"'],
  },
];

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

interface Props {
  year: number;
  emperors: Emperor[];
  highlight: Highlight;
  onYear: (year: number) => void;
  onEmperor: (name: string | null) => void;
  onDynasty: (order: string | null) => void;
}

export default function Timeline({
  year,
  emperors,
  highlight,
  onYear,
  onEmperor,
  onDynasty,
}: Props) {
  return (
    <div className="timeline">
      <div className="timeline-scroll">
        <div className="timeline-board">
          <div
            className="axis-row"
            onClick={(ev) => {
              const rect = ev.currentTarget.getBoundingClientRect();
              const t = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
              onYear(nearestYear(RULE_MIN + t * (RULE_MAX - RULE_MIN)));
            }}
          >
            <div className="axis-line" />
            {YEAR_VALUES.map((y) => (
              <span
                key={y}
                className="axis-tick"
                style={{ left: `${pct(y)}%` }}
              />
            ))}
            {AXIS_MARKS.map((m) => (
              <span
                key={m.year}
                className="axis-bronze"
                style={{ left: `${pct(m.year)}%` }}
              >
                <i />
                <em>{m.label}</em>
              </span>
            ))}
            {DYNASTIES.map((d) => {
              const dim =
                highlight.dynastyOrder && highlight.dynastyOrder !== d.order;
              return (
                <button
                  key={d.order}
                  type="button"
                  className={`dynasty-mark${dim ? " dim" : ""}`}
                  style={{ left: `${pct(d.year)}%` }}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    onDynasty(highlight.dynastyOrder === d.order ? null : d.order);
                  }}
                >
                  <span className="dynasty-medal">{d.roman}</span>
                  <span className="dynasty-label">
                    {d.lines[0]}
                    <br />
                    {d.lines[1]}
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
              const width = Math.max(1.2, pct(e.ruleEnd) - pct(e.ruleStart));
              const dim = Boolean(
                (highlight.emperor && highlight.emperor !== e.name) ||
                  (highlight.dynastyOrder &&
                    highlight.dynastyOrder !== e.dynastyOrder),
              );
              const file = BUST_FILES[e.name];
              return (
                <button
                  key={e.name}
                  type="button"
                  className={`reign${dim ? " dim" : ""}`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                  onClick={() => {
                    onEmperor(highlight.emperor === e.name ? null : e.name);
                    onYear(nearestYear(e.ruleStart!));
                  }}
                >
                  {file && (
                    <img
                      className="reign-bust"
                      src={asset(`images/busts/${file}.png`)}
                      alt=""
                    />
                  )}
                  <span
                    className="reign-bar"
                    style={{ background: REIGN_COLORS[e.name] ?? "#b7b1a6" }}
                  />
                  <span className="reign-name">
                    {e.name === "Julius Caesar" ? (
                      <>
                        Julius
                        <br />
                        Caesar
                      </>
                    ) : e.name === "Pompey the Great" ? (
                      "Pompey the Great"
                    ) : (
                      e.name
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function nearestYear(raw: number): number {
  let best: number = YEAR_VALUES[0];
  let dist = Math.abs(raw - best);
  for (const y of YEAR_VALUES) {
    const d = Math.abs(raw - y);
    if (d < dist) {
      best = y;
      dist = d;
    }
  }
  return best;
}

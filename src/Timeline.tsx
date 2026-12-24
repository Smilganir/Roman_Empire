import { DYNASTY_MARKERS, YEAR_VALUES } from "./constants";
import type { Emperor, Highlight } from "./types";

const RULE_MIN = -79;
const RULE_MAX = 117;

function nx(year: number): number {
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
  const dynasties = uniqueDynasties(emperors);

  return (
    <div className="timeline">
      <svg viewBox="0 0 1000 210" preserveAspectRatio="none">
        <line x1="40" y1="78" x2="960" y2="78" stroke="#b7b1a6" strokeWidth="2" />
        {DYNASTY_MARKERS.map((m) => {
          const x = 40 + nx(m.year) * 9.2;
          return (
            <g key={m.year}>
              <circle cx={x} cy="78" r="6" fill="#8d8374" />
              <text x={x} y="98" textAnchor="middle" fontSize="12" fill="#666">
                {m.label}
              </text>
            </g>
          );
        })}
        {YEAR_VALUES.map((y) => {
          const x = 40 + nx(y) * 9.2;
          return (
            <line
              key={y}
              x1={x}
              y1="72"
              x2={x}
              y2="84"
              stroke="#c8c2b8"
              strokeWidth="1"
            />
          );
        })}
        {dynasties.map((d) => {
          const x1 = 40 + nx(d.start) * 9.2;
          const x2 = 40 + nx(Math.min(d.end, 117)) * 9.2;
          const dim =
            highlight.dynastyOrder && highlight.dynastyOrder !== d.order;
          return (
            <g
              key={d.order}
              opacity={dim ? 0.35 : 1}
              style={{ cursor: "pointer" }}
              onClick={() =>
                onDynasty(highlight.dynastyOrder === d.order ? null : d.order)
              }
            >
              <text x={(x1 + x2) / 2} y="22" textAnchor="middle" fontSize="13" fill="#858585">
                {d.roman}
              </text>
              <text x={(x1 + x2) / 2} y="40" textAnchor="middle" fontSize="11" fill="#666">
                {d.label.replace("\n", " ")}
              </text>
            </g>
          );
        })}
        {emperors.map((e) => {
          if (e.ruleStart == null || e.ruleEnd == null) return null;
          const x1 = 40 + nx(e.ruleStart) * 9.2;
          const x2 = 40 + nx(e.ruleEnd) * 9.2;
          const mid = (x1 + x2) / 2;
          const color =
            e.name === "Pompey the Great" || e.name === "Julius Caesar"
              ? "#9a8478"
              : e.name === "Augustus"
                ? "#a0a18f"
                : "#b3957b";
          const dim = highlight.emperor && highlight.emperor !== e.name;
          return (
            <g
              key={e.name}
              opacity={dim ? 0.3 : 1}
              style={{ cursor: "pointer" }}
              onClick={() => {
                onEmperor(highlight.emperor === e.name ? null : e.name);
                onYear(nearestYear(e.ruleStart!));
              }}
            >
              <rect
                x={x1}
                y="128"
                width={Math.max(8, x2 - x1)}
                height="16"
                fill={color}
              />
              <image
                href={`${import.meta.env.BASE_URL}images/bust.svg`}
                x={mid - 16}
                y="96"
                width="32"
                height="36"
              />
              <text x={mid} y="160" textAnchor="middle" fontSize="11" fill="#555">
                {e.name === "Pompey the Great" ? "Pompey the Great" : e.name}
              </text>
            </g>
          );
        })}
        <polygon
          points={`${40 + nx(year) * 9.2 - 8},62 ${40 + nx(year) * 9.2 + 8},62 ${40 + nx(year) * 9.2},78`}
          fill="#7c332c"
          style={{ cursor: "pointer" }}
        />
        <rect
          x="40"
          y="50"
          width="920"
          height="40"
          fill="transparent"
          style={{ cursor: "pointer" }}
          onClick={(ev) => {
            const svg = ev.currentTarget.ownerSVGElement;
            if (!svg) return;
            const pt = svg.createSVGPoint();
            pt.x = ev.clientX;
            pt.y = ev.clientY;
            const ctm = svg.getScreenCTM();
            if (!ctm) return;
            const loc = pt.matrixTransform(ctm.inverse());
            const t = Math.min(1, Math.max(0, (loc.x - 40) / 920));
            const raw = RULE_MIN + t * (RULE_MAX - RULE_MIN);
            onYear(nearestYear(raw));
          }}
        />
      </svg>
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

function uniqueDynasties(emperors: Emperor[]) {
  const map = new Map<
    string,
    { order: string; start: number; end: number; label: string; roman: string }
  >();
  const romans: Record<string, string> = {
    a: "Ⅰ",
    b: "Ⅱ",
    c: "Ⅲ",
    d: "Ⅳ",
    e: "Ⅴ",
  };
  for (const e of emperors) {
    if (!e.dynastyOrder || e.dynastyStart == null || e.dynastyEnd == null) continue;
    if (!map.has(e.dynastyOrder)) {
      map.set(e.dynastyOrder, {
        order: e.dynastyOrder,
        start: e.dynastyStart,
        end: e.dynastyEnd,
        label: e.dynastyLabel ?? e.dynasty ?? "",
        roman: romans[e.dynastyOrder] ?? e.dynastyOrder,
      });
    }
  }
  return [...map.values()].sort((a, b) => a.order.localeCompare(b.order));
}

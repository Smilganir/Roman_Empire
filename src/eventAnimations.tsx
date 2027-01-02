import { useEffect, useRef } from "react";
import type { Map } from "maplibre-gl";
import type { MapEvent } from "./types";

// Animations that play on the map itself, at the event's own ground.
// Keyed by the event's year so the event data needs no extra field.
export type EventAnimationKind = "rubicon" | "vesuvius" | "jerusalem";

export function eventAnimationKind(event: MapEvent | null): EventAnimationKind | null {
  if (!event || event.eventYear == null) return null;
  const text = event.event.toLowerCase();
  if (event.eventYear === -49 && text.includes("rubicon")) return "rubicon";
  if (event.eventYear === 79 && (text.includes("vesuvius") || text.includes("pompeii"))) return "vesuvius";
  if (event.eventYear === 70 && text.includes("jerusalem")) return "jerusalem";
  return null;
}

// Vesuvius erupts at the summit, not at the settlement the pin marks.
const VESUVIUS_SUMMIT: [number, number] = [14.4265, 40.8214];

const STYLE = `
.ev-scene { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
.ev-scene svg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; }
.ev-scene .ev-walk { animation: ev-walk .62s ease-in-out infinite alternate; }
.ev-scene .ev-walk:nth-of-type(even) { animation-delay: -.31s; }
@keyframes ev-walk { from { transform: translateY(0); } to { transform: translateY(-1.6px); } }
.ev-scene .ev-dust { animation: ev-dust 2.6s ease-out infinite; opacity: 0; }
@keyframes ev-dust { 0% { opacity: .34; transform: translate(0,0) scale(.6); } 100% { opacity: 0; transform: translate(18px,-6px) scale(1.5); } }
.ev-scene .ev-smoke { animation: ev-rise 5.4s ease-out infinite; opacity: 0; }
.ev-scene .ev-smoke.s2 { animation-delay: -1.4s; }
.ev-scene .ev-smoke.s3 { animation-delay: -2.8s; }
.ev-scene .ev-smoke.s4 { animation-delay: -4.2s; }
@keyframes ev-rise { 0% { transform: translateY(0) scale(.45); opacity: 0; } 18% { opacity: .5; } 100% { transform: translateY(-74px) scale(1.7); opacity: 0; } }
.ev-scene .ev-flame { transform-origin: 50% 100%; animation: ev-flicker 1.05s ease-in-out infinite alternate; }
.ev-scene .ev-flame.f2 { animation-delay: -.35s; }
.ev-scene .ev-flame.f3 { animation-delay: -.7s; }
@keyframes ev-flicker { from { transform: scaleY(.84) scaleX(.96); opacity: .82; } to { transform: scaleY(1.1) scaleX(1.04); opacity: 1; } }
.ev-scene .ev-glow { animation: ev-glow 1.7s ease-in-out infinite alternate; }
@keyframes ev-glow { from { opacity: .5; } to { opacity: 1; } }
.ev-scene .ev-lava { animation: ev-lava 3.2s linear infinite; }
@keyframes ev-lava { from { stroke-dashoffset: 120; } to { stroke-dashoffset: 0; } }
.ev-scene .ev-plume { transform-origin: 0 0; animation: ev-plume 6.6s ease-in-out infinite alternate; }
@keyframes ev-plume { from { transform: scale(.95) translateY(0); } to { transform: scale(1.06) translateY(-3px); } }
.ev-scene .ev-ember { animation: ev-ember 2.6s linear infinite; opacity: 0; }
@keyframes ev-ember { 0% { opacity: 0; transform: translate(0,0); } 25% { opacity: .85; } 100% { opacity: 0; transform: translate(7px,-30px); } }
@media (prefers-reduced-motion: reduce) { .ev-scene * { animation: none !important; } }
`;

function Legionary({ x, delay, flip }: { x: number; delay: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x},0)`}>
    <g className="ev-walk" transform={flip ? "scale(-1,1)" : undefined} style={{ animationDelay: `${delay}s` }}>
      <line x1="-1.8" y1="-7" x2="-3.4" y2="0" stroke="#6b5a3a" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="1.8" y1="-7" x2="3.2" y2="0" stroke="#6b5a3a" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M-3.6 -15 L3.6 -15 L4.4 -6.6 L-4.4 -6.6 Z" fill="#9c3b2a" />
      <path d="M-3.6 -15 L3.6 -15 L3.2 -10.5 L-3.2 -10.5 Z" fill="#b8462f" />
      <circle cx="0" cy="-17.6" r="2.7" fill="#d9b28a" />
      <path d="M-3 -18.4 A3 3 0 0 1 3 -18.4 L3.2 -19.6 L-3.2 -19.6 Z" fill="#8f9295" />
      <rect x="-2.9" y="-21.4" width="5.8" height="2.1" rx="1" fill="#7d3b2a" />
      <ellipse cx="-4.6" cy="-11.6" rx="2.5" ry="4.6" fill="#b0894f" stroke="#7d5a2c" strokeWidth=".7" />
      <line x1="4.2" y1="-20" x2="5.6" y2="-29" stroke="#6b5a3a" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M5.6 -29 L7 -26.4 L5.6 -25.6 Z" fill="#9aa0a6" />
    </g>
    </g>
  );
}

function Julius() {
  return (
    <g transform="translate(46,0)">
    <g className="ev-walk" style={{ animationDelay: "-.2s" }}>
      <path d="M-11 -9 C-11 -15, -3 -16, 4 -15 C9 -14.4, 12 -12, 12 -9.5 L9 -8 C4 -9.6, -6 -9.6, -11 -9 Z" fill="#6b4a2f" />
      <path d="M11 -12.6 C14 -15.4, 17 -15.6, 18.6 -13.6 L16.4 -11.6 C15 -12.4, 13 -12.6, 11 -12 Z" fill="#6b4a2f" />
      <path d="M17.4 -14.6 L18.4 -17.6 L19.8 -14.2 Z" fill="#5a3c26" />
      <line x1="-8" y1="-9" x2="-8.6" y2="0" stroke="#5a3c26" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="-4.4" y1="-9" x2="-3.4" y2="0" stroke="#5a3c26" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="6.6" y1="-9.4" x2="6" y2="0" stroke="#5a3c26" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="10.2" y1="-9.6" x2="11.2" y2="0" stroke="#5a3c26" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M-1 -15 L-1 -26 L4 -26 L4 -15 Z" fill="#f0e6cf" />
      <path d="M4 -26 C8 -24, 9 -17, 5 -15 L4 -15 Z" fill="#8c2f1e" />
      <path d="M-3.4 -26.6 L5.4 -26.6 L5.4 -24.4 L-3.4 -24.4 Z" fill="#8c2f1e" />
      <circle cx="1.6" cy="-29.2" r="2.7" fill="#d9b28a" />
      <path d="M-1.4 -30 A3 3 0 0 1 4.6 -30 L4.8 -31.4 L-1.6 -31.4 Z" fill="#c9a94f" />
      <line x1="-1.6" y1="-22" x2="-6" y2="-24" stroke="#d9b28a" strokeWidth="1.5" strokeLinecap="round" />
    </g>
    </g>
  );
}

export default function EventAnimation({ map, event }: { map: Map | null; event: MapEvent }) {
  const kind = eventAnimationKind(event);
  const root = useRef<SVGSVGElement | null>(null);
  const ground = useRef<SVGGElement | null>(null);
  const summit = useRef<SVGGElement | null>(null);
  const lava = useRef<SVGPathElement | null>(null);
  const lavaGlow = useRef<SVGPathElement | null>(null);
  const water = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (!map || !kind || event.lat == null || event.lon == null) return;
    const city: [number, number] = [event.lon, event.lat];
    // The Rubicon crossing is approximate in the data, so the marching line is
    // laid across the nearest river the map itself draws.
    let crossing: { point: [number, number]; bearing: number; line: [number, number][] } | null = null;
    const findRiver = () => {
      if (kind !== "rubicon" || crossing) return;
      const features = map.querySourceFeatures("openmaptiles", { sourceLayer: "waterway" });
      let best: { d: number; point: [number, number]; tangent: [number, number]; line?: [number, number][] } | null = null;
      for (const feature of features) {
        const g = feature.geometry;
        const lines = g.type === "LineString" ? [g.coordinates] : g.type === "MultiLineString" ? g.coordinates : [];
        for (const line of lines) {
          for (let i = 0; i < line.length; i++) {
            const c = line[i] as [number, number];
            const d = Math.hypot(c[0] - city[0], c[1] - city[1]);
            if (!best || d < best.d) {
              const next = (line[i + 1] ?? line[i - 1] ?? c) as [number, number];
              best = { d, point: [c[0], c[1]], tangent: [next[0] - c[0], next[1] - c[1]] };
              const from = Math.max(0, i - 6);
              const to = Math.min(line.length, i + 7);
              best.line = line.slice(from, to).map((p) => [p[0], p[1]] as [number, number]);
            }
          }
        }
      }
      if (!best || best.d > 0.05) return;
      const a = map.project(best.point);
      const b = map.project([best.point[0] + best.tangent[0], best.point[1] + best.tangent[1]]);
      crossing = { point: best.point, bearing: Math.atan2(b.y - a.y, b.x - a.x), line: best.line ?? [best.point] };
      place();
    };
    // The overlay shares its parent with the map chrome, so measure where the
    // canvas actually sits before placing anything on it.
    const offset = () => {
      const host = root.current?.parentElement;
      const canvas = map.getCanvas().getBoundingClientRect();
      const box = host?.getBoundingClientRect();
      return box ? { x: canvas.left - box.left, y: canvas.top - box.top } : { x: 0, y: 0 };
    };
    const place = () => {
      const o = offset();
      const p = map.project(crossing ? crossing.point : city);
      const px = p.x + o.x, py = p.y + o.y;
      if (ground.current) {
        // Figures march along the group's x axis, so turning the group by the
        // river's own bearing + 90 degrees makes the line cross the water.
        const turn = crossing ? ` rotate(${(((crossing.bearing * 180) / Math.PI) + 90).toFixed(1)})` : "";
        ground.current.setAttribute("transform", `translate(${px.toFixed(1)},${py.toFixed(1)})${turn}`);
      }
      if (water.current && crossing) {
        const d = crossing.line.map((c, i) => {
          const q = map.project(c);
          return `${i ? "L" : "M"}${(q.x + o.x).toFixed(1)} ${(q.y + o.y).toFixed(1)}`;
        }).join(" ");
        water.current.setAttribute("d", d);
      }
      if (summit.current) {
        const s = map.project(VESUVIUS_SUMMIT);
        const sx = s.x + o.x, sy = s.y + o.y;
        summit.current.setAttribute("transform", `translate(${sx.toFixed(1)},${sy.toFixed(1)})`);
        if (lava.current) {
          const mx = (sx + px) / 2 + 10;
          const my = (sy + py) / 2;
          const d = `M${sx.toFixed(1)} ${(sy + 3).toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${px.toFixed(1)} ${(py - 2).toFixed(1)}`;
          lava.current.setAttribute("d", d);
          lavaGlow.current?.setAttribute("d", d);
        }
      }
    };
    place();
    findRiver();
    map.on("move", place);
    map.on("zoom", place);
    map.on("resize", place);
    map.on("idle", findRiver);
    map.on("moveend", findRiver);
    map.on("sourcedata", findRiver);
    return () => {
      map.off("move", place);
      map.off("zoom", place);
      map.off("resize", place);
      map.off("idle", findRiver);
      map.off("moveend", findRiver);
      map.off("sourcedata", findRiver);
    };
  }, [map, kind, event.lat, event.lon]);

  if (!kind) return null;

  return (
    <div className="ev-scene" aria-hidden="true">
      <style>{STYLE}</style>
      <svg ref={root}>
        {kind === "vesuvius" && (
          <g ref={summit}>
            <ellipse className="ev-glow" cx="0" cy="2" rx="24" ry="8" fill="#f08a2c" opacity=".45" />
            <g className="ev-plume">
              <path d="M-10 2 C-15 -32, -28 -56, -33 -88 C-9 -101, 18 -96, 33 -80 C26 -53, 13 -26, 10 2 Z" fill="#6f655c" opacity=".42" />
              <path d="M-8 2 C-11 -28, -18 -50, -23 -76 C-3 -87, 14 -83, 23 -72 C18 -49, 10 -25, 8 2 Z" fill="#514a43" opacity=".5" />
              {[0, 1, 2, 3, 4, 5].map(i => (
                <circle key={i} className={`ev-smoke s${(i % 4) + 1}`} cx={-16 + (i % 3) * 14} cy={-22 - (i % 2) * 12} r={12 + (i % 3) * 5} fill="#6f655c" />
              ))}
            </g>
            <ellipse className="ev-glow" cx="0" cy="0" rx="8" ry="3.5" fill="#ffb04a" />
            <ellipse cx="0" cy="0" rx="13" ry="5" fill="#3c352f" opacity=".55" />
          </g>
        )}
        {kind === "vesuvius" && (
          <>
            <path ref={lavaGlow} className="ev-lava" fill="none" stroke="#e2541c" strokeWidth="12" strokeLinecap="round" opacity=".22" />
            <path ref={lava} className="ev-lava" fill="none" stroke="#ef6a22" strokeWidth="6" strokeLinecap="round" strokeDasharray="18 9" />
          </>
        )}
        {kind === "rubicon" && (
          <>
            <path ref={water} fill="none" stroke="#9dc0d0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity=".95" />

          </>
        )}
        <g ref={ground}>
          {kind === "rubicon" && (
            <>
              {[0, 1, 2, 3, 4, 5, 6].map(i => (
                <Legionary key={i} x={-84 + i * 22} delay={i * 0.09} flip={i > 3} />
              ))}
              <Julius />
              <circle className="ev-dust" cx="-40" cy="-3" r="7" fill="#c9b98e" />
            </>
          )}
          {kind === "vesuvius" && (
            <>
              <ellipse className="ev-glow" cx="0" cy="-2" rx="30" ry="9" fill="#f08a2c" opacity=".22" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
                <path key={i} className={`ev-flame${i % 3 === 0 ? " f2" : i % 3 === 1 ? " f3" : ""}`}
                  transform={`translate(${-24 + i * 7},${(i % 3) * 3}) scale(.72)`}
                  d="M0 0 C-5 -7, 3 -11, 0 -17 C5 -11, 8 -6, 0 0 Z"
                  fill={i % 2 ? "#e2541c" : "#f08a2c"} opacity=".85" />
              ))}
              {[0, 1, 2, 3, 4].map(i => (
                <circle key={i} className="ev-ember" cx={-20 + i * 9} cy="-6" r="1.6" fill="#ffcf7a" style={{ animationDelay: `${i * 0.5}s` }} />
              ))}
            </>
          )}
          {kind === "jerusalem" && (
            <g transform="scale(1.8)">
              <ellipse className="ev-glow" cx="0" cy="-2" rx="34" ry="11" fill="#f08a2c" opacity=".28" />
              {[0, 1, 2, 3, 4, 5].map(i => (
                <path key={i} className={`ev-flame${i % 3 === 0 ? " f2" : i % 3 === 1 ? " f3" : ""}`}
                  d={`M${-34 + i * 13} 0 C${-40 + i * 13} -9, ${-30 + i * 13} -14, ${-34 + i * 13} -22 C${-27 + i * 13} -14, ${-23 + i * 13} -8, ${-34 + i * 13} 0 Z`}
                  fill={i % 2 ? "#e2541c" : "#f08a2c"} opacity=".9" />
              ))}
              {[0, 1, 2, 3].map(i => (
                <circle key={i} className={`ev-smoke s${i + 1}`} cx={-22 + i * 15} cy="-26" r="14" fill="#6f655c" />
              ))}
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}

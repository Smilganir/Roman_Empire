import type { MapEvent } from "./types";

// Short illustrative animations that play when an event pin is opened.
// Keyed by the event's year so the event data needs no extra field.
export type EventAnimationKind = "rubicon" | "vesuvius";

export function eventAnimationKind(event: MapEvent | null): EventAnimationKind | null {
  if (!event || event.eventYear == null) return null;
  const text = event.event.toLowerCase();
  if (event.eventYear === -49 && text.includes("rubicon")) return "rubicon";
  if (event.eventYear === 79 && (text.includes("vesuvius") || text.includes("pompeii"))) return "vesuvius";
  return null;
}

const STYLE = `
.ev-anim { position: absolute; left: 50%; top: 64px; transform: translateX(-50%); z-index: 6; pointer-events: none;
  width: min(340px, calc(100vw - 24px)); }
.ev-anim svg { display: block; width: 100%; height: auto; filter: drop-shadow(0 2px 6px rgba(40,28,18,.25)); }
.ev-anim .ev-marcher { animation: ev-march 6s linear infinite; }
.ev-anim .ev-marcher:nth-of-type(2) { animation-delay: -1.2s; }
.ev-anim .ev-marcher:nth-of-type(3) { animation-delay: -2.4s; }
.ev-anim .ev-marcher:nth-of-type(4) { animation-delay: -3.6s; }
.ev-anim .ev-marcher:nth-of-type(5) { animation-delay: -4.8s; }
@keyframes ev-march { from { transform: translateX(-46px); } to { transform: translateX(316px); } }
.ev-anim .ev-river { stroke-dasharray: 10 6; animation: ev-flow 1.6s linear infinite; }
@keyframes ev-flow { to { stroke-dashoffset: -32; } }
.ev-anim .ev-smoke { animation: ev-rise 5s ease-out infinite; opacity: 0; }
.ev-anim .ev-smoke.s2 { animation-delay: -1.2s; }
.ev-anim .ev-smoke.s3 { animation-delay: -2.4s; }
.ev-anim .ev-smoke.s4 { animation-delay: -3.6s; }
@keyframes ev-rise { 0% { transform: translateY(0) scale(.5); opacity: 0; } 15% { opacity: .55; } 100% { transform: translateY(-120px) scale(1.9); opacity: 0; } }
.ev-anim .ev-lava { stroke-dasharray: 60 140; animation: ev-lava 3.4s linear infinite; }
@keyframes ev-lava { from { stroke-dashoffset: 200; } to { stroke-dashoffset: 0; } }
.ev-anim .ev-glow { animation: ev-glow 1.8s ease-in-out infinite alternate; }
@keyframes ev-glow { from { opacity: .55; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .ev-anim * { animation: none !important; } }
`;

export default function EventAnimation({ kind }: { kind: EventAnimationKind }) {
  if (kind === "rubicon") {
    return (
      <div className="ev-anim" aria-hidden="true">
        <style>{STYLE}</style>
        <svg viewBox="0 0 340 120">
          <rect x="0" y="86" width="340" height="34" rx="6" fill="#d8c9a8" />
          <path d="M0 92 C 60 82, 110 100, 170 90 S 280 82, 340 92 L340 104 C 280 94, 220 112, 170 102 S 60 94, 0 104 Z" fill="#8fb6c9" />
          <path className="ev-river" d="M0 98 C 60 88, 110 106, 170 96 S 280 88, 340 98" fill="none" stroke="#eaf4f8" strokeWidth="2" />
          {[0, 1, 2, 3].map(i => (
            <g key={i} className="ev-marcher" style={{ animationDelay: `${-i * 1.2}s` }}>
              <circle cx="0" cy="58" r="6" fill="#8a5a2b" />
              <rect x="-5" y="64" width="10" height="20" rx="2" fill="#9c3b2a" />
              <rect x="-2" y="48" width="4" height="14" rx="2" fill="#6b5a3a" />
            </g>
          ))}
          <g className="ev-marcher" style={{ animationDelay: "-0.6s" }}>
            <circle cx="0" cy="52" r="6.5" fill="#7a4a1f" />
            <rect x="-6" y="58" width="12" height="24" rx="2" fill="#b02a1f" />
            <path d="M-14 60 L14 60" stroke="#6b5a3a" strokeWidth="2" />
          </g>
        </svg>
      </div>
    );
  }
  return (
    <div className="ev-anim" aria-hidden="true">
      <style>{STYLE}</style>
      <svg viewBox="0 0 340 220">
        <path d="M20 210 L150 70 L230 70 L330 210 Z" fill="#8c7a63" />
        <ellipse cx="190" cy="70" rx="44" ry="12" fill="#5c4a38" />
        <ellipse className="ev-glow" cx="190" cy="68" rx="30" ry="9" fill="#f08a2c" />
        <path className="ev-lava" d="M196 78 C 210 120, 230 140, 246 190" fill="none" stroke="#e2541c" strokeWidth="7" strokeLinecap="round" />
        {[0, 1, 2, 3].map(i => (
          <circle key={i} className={`ev-smoke s${i + 1}`} cx={176 + (i % 2) * 26} cy="58" r="18" fill="#6f655c" />
        ))}
      </svg>
    </div>
  );
}

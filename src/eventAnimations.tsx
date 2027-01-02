import type { MapEvent } from "./types";

// Short illustrative animations that play when an event pin is opened.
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

const STYLE = `
.ev-anim { position: absolute; left: 50%; top: 64px; transform: translateX(-50%); z-index: 6; pointer-events: none;
  width: min(340px, calc(100vw - 24px)); padding: 8px 10px 6px; border-radius: 10px;
  background: rgba(248,242,230,.96); border: 1px solid #ddcfb4; box-shadow: 0 6px 18px rgba(60,45,25,.12); }
.ev-anim svg { display: block; width: 100%; height: auto; filter: drop-shadow(0 2px 6px rgba(40,28,18,.25)); }
.ev-anim-cap { display: flex; gap: 6px; align-items: baseline; margin: 0 0 4px; padding: 0 2px;
  font-family: inherit; font-size: 11.5px; line-height: 1.3; color: #55452f; }
.ev-anim-cap b { flex: none; color: #8c2f1e; font-size: 11px; font-weight: 700; letter-spacing: .04em; }
.ev-anim-cap span { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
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
.ev-anim .ev-flame { transform-origin: 50% 100%; animation: ev-flicker 1.1s ease-in-out infinite alternate; }
.ev-anim .ev-flame.f2 { animation-delay: -.4s; }
.ev-anim .ev-flame.f3 { animation-delay: -.8s; }
@keyframes ev-flicker { from { transform: scaleY(.82) scaleX(.95); opacity: .8; } to { transform: scaleY(1.08) scaleX(1.05); opacity: 1; } }
@keyframes ev-glow { from { opacity: .55; } to { opacity: 1; } }
/* While an animated event is open the panel carries the title, so the year's
   event line above the map would only repeat it. */
.map-viewport:has(.ev-anim) .year-context .event-title { display: none; }
@media (prefers-reduced-motion: reduce) { .ev-anim * { animation: none !important; } }
`;

export default function EventAnimation({ kind, title, yearLabel }: {
  kind: EventAnimationKind;
  title?: string | null;
  yearLabel?: string | null;
}) {
  // The animation replaces the map's event card, so the panel carries the title.
  const caption = (
    <p className="ev-anim-cap">
      {yearLabel ? <b>{yearLabel}</b> : null}
      {title ? <span>{title.replace(/\s+/g, " ").trim()}</span> : null}
    </p>
  );
  if (kind === "rubicon") {
    return (
      <div className="ev-anim">
        <style>{STYLE}</style>
        {caption}
        <svg viewBox="0 0 340 120" aria-hidden="true">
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
  if (kind === "jerusalem") {
    return (
      <div className="ev-anim">
        <style>{STYLE}</style>
        {caption}
        <svg viewBox="0 0 340 180" aria-hidden="true">
          <rect x="10" y="120" width="320" height="56" rx="6" fill="#d8c9a8" />
          <rect x="26" y="96" width="34" height="28" fill="#e9dfc7" />
          <rect x="68" y="104" width="28" height="20" fill="#e2d6bb" />
          <rect x="244" y="100" width="32" height="24" fill="#e2d6bb" />
          <rect x="284" y="92" width="30" height="32" fill="#e9dfc7" />
          <rect x="140" y="52" width="60" height="72" fill="#f2ead6" stroke="#c9b98e" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map(i => (
            <rect key={i} x={145 + i * 12} y="62" width="4" height="60" fill="#ddcfae" />
          ))}
          <path d="M136 40 L204 40 L170 22 Z" fill="#e0c471" stroke="#c9a94f" strokeWidth="1.5" />
          <rect x="136" y="40" width="68" height="8" fill="#e6cd86" />
          <ellipse className="ev-flame" cx="170" cy="112" rx="22" ry="26" fill="#f08a2c" opacity=".85" />
          <ellipse className="ev-flame f2" cx="86" cy="116" rx="14" ry="18" fill="#e2541c" opacity=".8" />
          <ellipse className="ev-flame f3" cx="262" cy="114" rx="16" ry="20" fill="#f08a2c" opacity=".8" />
          <ellipse className="ev-flame" cx="42" cy="118" rx="10" ry="14" fill="#e2541c" opacity=".75" />
          {[0, 1, 2, 3, 4, 5].map(i => (
            <circle key={i} className={`ev-smoke s${(i % 4) + 1}`} cx={50 + i * 48} cy="44" r="16" fill="#6f655c" />
          ))}
        </svg>
      </div>
    );
  }
  return (
    <div className="ev-anim">
      <style>{STYLE}</style>
      {caption}
      <svg viewBox="0 0 340 190" aria-hidden="true">
        <defs>
          <linearGradient id="ev-cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c3b195" />
            <stop offset="1" stopColor="#9d8a70" />
          </linearGradient>
          <linearGradient id="ev-cone-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a08d72" />
            <stop offset="1" stopColor="#7d6a52" />
          </linearGradient>
        </defs>
        <path d="M24 178 L136 58 L204 58 L316 178 Z" fill="url(#ev-cone)" />
        <path d="M170 58 L204 58 L316 178 L170 178 Z" fill="url(#ev-cone-shade)" />
        <ellipse cx="170" cy="58" rx="34" ry="9" fill="#5a4835" />
        <ellipse className="ev-glow" cx="170" cy="57" rx="22" ry="6" fill="#f6a24a" />
        <path className="ev-lava" d="M176 64 C 186 96, 196 122, 206 168" fill="none" stroke="#e2541c" strokeWidth="6" strokeLinecap="round" />
        <path className="ev-lava" d="M164 64 C 152 98, 146 126, 140 168" fill="none" stroke="#d24a18" strokeWidth="4" strokeLinecap="round" />
        {[0, 1, 2, 3].map(i => (
          <circle key={i} className={`ev-smoke s${i + 1}`} cx={158 + (i % 2) * 24} cy="48" r="17" fill="#8b8078" />
        ))}
      </svg>
    </div>
  );
}

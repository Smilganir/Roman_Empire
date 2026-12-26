import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

export function VizTooltip({
  x,
  y,
  children,
  wide,
  interactive,
  mapHover,
}: {
  x: number;
  y: number;
  children: ReactNode;
  wide?: boolean;
  interactive?: { label: string; focusClose?: boolean };
  mapHover?: { onEnter: () => void; onLeave: () => void };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  const besideMarker = !!mapHover;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      const box = el.getBoundingClientRect();
      const pad = 8;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const gap = besideMarker ? 9 : 14;
      const right = x + gap;
      const leftOf = x - box.width - (besideMarker ? 9 : 12);
      let left = right + box.width <= vw - pad ? right : leftOf;
      let top = besideMarker ? y - 22 : y + 16;
      if (besideMarker && right + box.width > vw - pad && leftOf < pad) {
        // On phones the whole card rarely fits to either side of a central pin.
        left = x - box.width / 2;
        top = y + 16 + box.height <= vh - pad ? y + 16 : y - box.height - 16;
      } else if (!besideMarker && top + box.height > vh - pad) {
        top = y - box.height - 12;
      }
      left = Math.max(pad, Math.min(left, vw - box.width - pad));
      top = Math.max(pad, Math.min(top, vh - box.height - pad));
      setPos((cur) => (cur && cur.left === left && cur.top === top ? cur : { left, top }));
    };
    place();
    const frame = requestAnimationFrame(place);
    void document.fonts?.ready.then(place);
    const observer = new ResizeObserver(place);
    observer.observe(el);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [x, y, children, besideMarker]);

  const focusClose = interactive?.focusClose;
  useLayoutEffect(() => {
    if (!focusClose) return;
    const id = requestAnimationFrame(() => ref.current?.querySelector<HTMLButtonElement>(".map-event-tip-close")?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id);
  }, [focusClose]);

  return createPortal(
    <div
      ref={ref}
      className={`viz-tip${wide ? " wide" : ""}${mapHover ? " map-hover-tip" : ""}${interactive ? " map-event-tip" : ""}`}
      style={{
        left: pos?.left ?? 8,
        top: pos?.top ?? 8,
        visibility: pos ? "visible" : "hidden",
      }}
      role={interactive ? "dialog" : "tooltip"}
      aria-label={interactive?.label}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") mapHover?.onEnter(); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") mapHover?.onLeave(); }}
    >
      {children}
    </div>,
    document.body,
  );
}

export function TipRows({
  title,
  rows,
}: {
  title: string;
  rows: { label: string; value: string }[];
}) {
  return (
    <>
      <div className="viz-tip-title">{title}</div>
      {rows.map((row) => (
        <div className="viz-tip-row" key={row.label}>
          <span>{row.label}</span>
          <b>{row.value}</b>
        </div>
      ))}
    </>
  );
}

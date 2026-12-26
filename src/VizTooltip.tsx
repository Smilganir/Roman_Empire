import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

export function VizTooltip({
  x,
  y,
  children,
  wide,
  interactive,
}: {
  x: number;
  y: number;
  children: ReactNode;
  wide?: boolean;
  interactive?: { label: string; onEnter: () => void; onLeave: () => void };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      const box = el.getBoundingClientRect();
      const pad = 8;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let left = x + 14;
      let top = y + 16;
      if (left + box.width > vw - pad) left = x - box.width - 12;
      if (top + box.height > vh - pad) top = y - box.height - 12;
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
  }, [x, y, children]);

  return createPortal(
    <div
      ref={ref}
      className={`viz-tip${wide ? " wide" : ""}${interactive ? " map-event-tip" : ""}`}
      style={{
        left: pos?.left ?? 8,
        top: pos?.top ?? 8,
        visibility: pos ? "visible" : "hidden",
      }}
      role={interactive ? "dialog" : "tooltip"}
      aria-label={interactive?.label}
      onPointerEnter={interactive?.onEnter}
      onPointerLeave={interactive?.onLeave}
      onFocus={interactive?.onEnter}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) interactive?.onLeave(); }}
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

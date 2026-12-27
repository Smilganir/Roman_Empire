import { useCallback, useEffect, useRef, useState } from "react";
import type { City, MapEvent } from "./types";

export type MapTipPoint = { x: number; y: number };
export type EventTipTrigger = { activated?: boolean; keyboardOpener?: HTMLButtonElement };
type Content = { kind: "city"; city: City } | { kind: "event"; events: MapEvent[] };
type Tip = Content & { point: MapTipPoint; key: string; mode: "hover" | "touch" | "keyboard"; opener?: HTMLButtonElement };
const HANDOFF_MS = 180;

export function useMapTip() {
  const [tip, setTip] = useState<Tip | null>(null);
  const current = useRef<Tip | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const touch = useRef(false);

  const stay = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = undefined;
  }, []);
  const dismiss = useCallback((restoreFocus = false) => {
    const opener = current.current?.opener;
    stay();
    current.current = null;
    setTip(null);
    if (restoreFocus && opener?.isConnected) opener.focus({ preventScroll: true });
  }, [stay]);
  const leave = useCallback((kind?: Content["kind"]) => {
    const tip = current.current;
    if (!tip || (kind && tip.kind !== kind) || tip.mode !== "hover" || timer.current !== undefined) return;
    // A tooltip with no further click action (the city catalogue) hides the moment the
    // pointer leaves its point, even if the cursor is over the tooltip itself. Only a
    // tooltip you can act in - the event list - waits for the pointer to cross the gap.
    if (tip.kind !== "event") { dismiss(); return; }
    // Repeated mousemove events over empty map must not postpone dismissal.
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      // A native map mouseout can follow the card's pointerenter in the same move.
      // Only actual pointer presence, not a control left focused by a click, keeps it open.
      if (!document.querySelector(".map-hover-tip:hover")) dismiss();
    }, HANDOFF_MS);
  }, [dismiss]);
  const open = useCallback((next: Tip) => {
    stay();
    if (current.current?.key === next.key && current.current.mode === next.mode) return;
    current.current = next;
    setTip(next);
  }, [stay]);
  const onHoverEvent = useCallback((events: MapEvent[] | null, point?: MapTipPoint, trigger?: EventTipTrigger) => {
    if (!events || !point) { leave("event"); return; }
    if (touch.current && !trigger?.activated && !trigger?.keyboardOpener) return;
    if (current.current?.mode === "keyboard" && !trigger?.keyboardOpener && !trigger?.activated) return;
    open({ kind: "event", events, point, key: `event:${events.map(e => e.id ?? e.event).join("|")}`,
      mode: trigger?.keyboardOpener ? "keyboard" : touch.current ? "touch" : "hover", opener: trigger?.keyboardOpener });
  }, [leave, open]);
  const onHoverCity = useCallback((city: City | null, point?: MapTipPoint) => {
    if (!city || !point) { leave("city"); return; }
    if (touch.current || current.current?.mode === "keyboard") return;
    open({ kind: "city", city, point, key: `city:${city.ancient}`, mode: "hover" });
  }, [leave, open]);

  useEffect(() => {
    const targetIs = (event: Event, selector: string) => event.target instanceof Element && !!event.target.closest(selector);
    const pointerDown = (event: PointerEvent) => {
      touch.current = event.pointerType !== "mouse";
      if (!targetIs(event, ".map-hover-tip, .roma-event-group")) dismiss();
    };
    const pointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      touch.current = false;
      const tip = current.current;
      if (!tip) return;
      // Only an actionable tooltip may hold the pointer; the rest dismiss when it leaves the point.
      if (targetIs(event, ".map-hover-tip") && tip.kind === "event") return;
      if (targetIs(event, ".roma-event-group, .maplibregl-canvas")) return;
      leave();
    };
    const focusIn = (event: FocusEvent) => {
      if (current.current?.mode === "keyboard" && !targetIs(event, ".map-hover-tip, .roma-event-group")) dismiss();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && current.current) dismiss(true);
    };
    const blur = () => { if (current.current?.mode === "hover" && !document.querySelector(".map-hover-tip:hover")) dismiss(); };
    window.addEventListener("pointerdown", pointerDown, true);
    window.addEventListener("pointermove", pointerMove, true);
    window.addEventListener("focusin", focusIn);
    window.addEventListener("keydown", escape);
    window.addEventListener("blur", blur);
    return () => {
      stay();
      window.removeEventListener("pointerdown", pointerDown, true);
      window.removeEventListener("pointermove", pointerMove, true);
      window.removeEventListener("focusin", focusIn);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("blur", blur);
    };
  }, [dismiss, leave, stay]);

  return { tip, onHoverEvent, onHoverCity, dismiss, stay, leave };
}

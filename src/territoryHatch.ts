import { useEffect, useState } from "react";
import type { GeoJSONSource, Map } from "maplibre-gl";
import { EMPEROR_COLORS, asset } from "./constants";
import type { Highlight, ProvinceProps } from "./types";

export const LATE_GAP_LAYER = "awmc-gap-fill";
export const LATE_GAP_SOURCE = "awmc-outline-gaps";
export const LATE_GAP_FILE = "territory-117-unassigned.v1.geojson";
export const HATCH = {
  attribution: { ink: "#365965", spacing: 8, weight: 0.85, opacity: 0.69 },
  control: { ink: "#293e47", spacing: 4, weight: 0.95, opacity: 0.92 },
} as const;
export type HatchKind = keyof typeof HATCH;
export type HatchAreas = Record<HatchKind, number>;
export type LateGapProperties = { sourceYear: 117; kind: "outline" | "control"; name: string; areaKm2: number };
export type LateGap = GeoJSON.FeatureCollection<GeoJSON.Polygon | GeoJSON.MultiPolygon, LateGapProperties>;

export function territoryHatch(p: ProvinceProps, year: number): HatchKind | null {
  // The fall story: a province whose control was mixed from a given year (the
  // Franks in the north, a Roman enclave in the south) is hatched densely from
  // then on, so it is never counted as surely held.
  if (p.controlUncertainFrom != null && year >= p.controlUncertainFrom) return "control";
  // The c. 60 BC Pityuses polygon here is Ibiza. Inscriptions establish Ebusus
  // as a Flavian municipality by the end of the dynasty, not a particular year.
  if (p.name === "Pityuses · by c. 60 BC" && year < 96) return "control";
  // Date/ruler attribution gaps in the story data do not imply disputed control.
  if (year === 117 && p.cleanYear === 117 && p.group === null && p.emperor === null && p.sourceScope) return "attribution";
  return null;
}

export function useLateGap(year: number) {
  const [result, setResult] = useState<LateGap | "failed" | null>(null);
  const loaded = result !== null;
  useEffect(() => {
    if (year !== 117 || loaded) return;
    const request = new AbortController();
    void fetch(asset(`data/${LATE_GAP_FILE}`), { signal: request.signal })
      .then(async response => {
        if (!response.ok) throw new Error("AD 117 fill unavailable");
        const data = await response.json() as LateGap;
        if (data.type !== "FeatureCollection" || data.features.length !== 2 ||
            !data.features.every(f => f.properties?.sourceYear === 117 &&
              Number.isFinite(f.properties.areaKm2) && f.properties.areaKm2 > 0 &&
              ["outline", "control"].includes(f.properties.kind) &&
              ["Polygon", "MultiPolygon"].includes(f.geometry.type))) throw new Error("Unexpected AD 117 fill");
        if (!request.signal.aborted) setResult(data);
      }).catch(() => { if (!request.signal.aborted) setResult("failed"); });
    return () => request.abort();
  }, [year, loaded]);
  return { extent: year === 117 && result !== "failed" ? result : null, failed: year === 117 && result === "failed" };
}

function addPattern(map: Map, kind: HatchKind) {
  const name = `territory-hatch-${kind}`;
  if (map.hasImage(name)) return;
  const { spacing, weight, ink, opacity } = HATCH[kind];
  const size = spacing * 4;
  const pixelRatio = 2;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size * pixelRatio;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(pixelRatio, pixelRatio);
  ctx.lineWidth = weight;
  ctx.strokeStyle = ink;
  ctx.globalAlpha = opacity;
  ctx.beginPath();
  for (let x = -size; x <= size; x += spacing) {
    ctx.moveTo(x - 1, -1);
    ctx.lineTo(x + size + 1, size + 1);
  }
  ctx.stroke();
  map.addImage(name, ctx.getImageData(0, 0, canvas.width, canvas.height), { pixelRatio });
}

export function updateTerritoryHatches(map: Map, extent: LateGap | null, highlight: Highlight, focused: boolean) {
  const dim = !!(highlight.allRoads || highlight.roadClass);
  for (const kind of ["attribution", "control"] as const) {
    addPattern(map, kind);
    const id = `province-hatch-${kind}`;
    if (!map.getLayer(id)) map.addLayer({
      id, type: "fill", source: "provinces",
      filter: ["==", ["get", "territoryHatch"], kind],
      paint: { "fill-pattern": `territory-hatch-${kind}` },
    }, "minor-roads");
    map.setPaintProperty(id, "fill-opacity", ["case", ["get", "white"], 0, ["get", "dim"], dim ? 0.12 : 0.34, dim ? 0.35 : 1]);
  }
  if (!extent && !map.getSource(LATE_GAP_SOURCE)) return;
  const shown = extent ?? { type: "FeatureCollection", features: [] };
  const source = map.getSource(LATE_GAP_SOURCE);
  if (source?.type === "geojson") (source as GeoJSONSource).setData(shown);
  else {
    map.addSource(LATE_GAP_SOURCE, { type: "geojson", data: shown });
    map.addLayer({ id: LATE_GAP_LAYER, type: "fill", source: LATE_GAP_SOURCE,
      paint: { "fill-color": EMPEROR_COLORS.Rome },
    }, "province-fill");
    for (const kind of ["attribution", "control"] as const) {
      map.addLayer({ id: `awmc-gap-hatch-${kind}`, type: "fill", source: LATE_GAP_SOURCE,
        filter: ["==", ["get", "kind"], kind === "control" ? "control" : "outline"],
        paint: { "fill-pattern": `territory-hatch-${kind}` },
      }, "province-fill");
    }
  }
  const dimEmperor = highlight.dimEmperor ?? highlight.emperor;
  const opacity = dimEmperor || highlight.group === "Empire" ? 0 : dim ? 0.23 : 1;
  map.setPaintProperty(LATE_GAP_LAYER, "fill-opacity", opacity * 0.57);
  for (const kind of ["attribution", "control"] as const) {
    map.setPaintProperty(`awmc-gap-hatch-${kind}`, "fill-opacity", opacity * (kind === "control" ? 1 : 0.68));
  }
  for (const id of [LATE_GAP_LAYER, "awmc-gap-hatch-attribution", "awmc-gap-hatch-control"]) {
    map.setLayoutProperty(id, "visibility", focused ? "none" : "visible");
  }
}

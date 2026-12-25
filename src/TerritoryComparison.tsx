import { useEffect, useState } from "react";
import manifest from "../public/data/territory-snapshots.v1.json";
import { asset } from "./constants";

export const comparisonManifest = manifest;
type Snapshot = typeof manifest.snapshots[number];
type Outline = GeoJSON.FeatureCollection<GeoJSON.Polygon | GeoJSON.MultiPolygon>;
type Loaded = { year: number; outline: Outline | null };

export function useComparisonOutline(snapshot?: Snapshot) {
  const [loaded, setLoaded] = useState<Loaded>();
  useEffect(() => {
    if (!snapshot) return;
    const request = new AbortController();
    void fetch(asset(`data/${snapshot.outline}`), { signal: request.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Outline unavailable");
        const outline = await response.json() as Outline;
        if (outline.type !== "FeatureCollection" || !outline.features.length ||
            outline.features.some((feature) => feature.properties?.sourceYear !== snapshot.year ||
              !["Polygon", "MultiPolygon"].includes(feature.geometry.type))) throw new Error("Wrong outline");
        if (!request.signal.aborted) setLoaded({ year: snapshot.year, outline });
      })
      .catch(() => {
        if (!request.signal.aborted) setLoaded({ year: snapshot.year, outline: null });
      });
    return () => request.abort();
  }, [snapshot]);
  const current = snapshot && loaded?.year === snapshot.year ? loaded : undefined;
  return { outline: current?.outline ?? null, failed: current?.outline === null };
}

export function TerritoryComparison({ enabled, snapshot, ready, failed, onToggle, onYear }: {
  enabled: boolean;
  snapshot?: Snapshot;
  ready: boolean;
  failed: boolean;
  onToggle: () => void;
  onYear: (year: number) => void;
}) {
  return (
    <div className="territory-comparison" data-road-filter>
      <button type="button" className="territory-toggle" aria-pressed={enabled} onClick={onToggle}>
        <span aria-hidden="true" className="territory-switch" />
        Sourced borders (AWMC)
      </button>
      {enabled && (
        <div className="territory-context">
          <div className="territory-years" aria-label="Available comparison dates">
            {manifest.snapshots.map((entry) => (
              <button type="button" key={entry.id} aria-current={snapshot === entry ? "date" : undefined} onClick={() => onYear(entry.year)}>
                {entry.label}
              </button>
            ))}
          </div>
          <div className="territory-status" role="status">
            {!snapshot ? "No AWMC outline for this year." : failed ? "AWMC outline could not load." : !ready ? "Loading AWMC outline…" : (
              <>
                <span className="territory-drawn"><span className="territory-line" aria-hidden="true" /> {snapshot.label} · {snapshot.name}</span>
                <span className="territory-3d">Outline hidden in city 3D.</span>
              </>
            )}
          </div>
          <div className="territory-method">
            <div>Colors and totals use the story map's schematic borders and ruler attributions.</div>
            {snapshot?.year === 117 && <div>Gray in Tunisia: shown by AD 117, with no ruler assigned.</div>}
            <div><a href={asset("data/story-border-method.html")} target="_blank" rel="noreferrer">Tunisia and eastern Numidia notes</a></div>
            <a href={snapshot?.sourceUrl ?? "https://awmc.unc.edu/gis-data/"} target="_blank" rel="noreferrer" title={manifest.credit}>AWMC source</a>
            {snapshot && <> · <a href={asset(`data/${snapshot.outline}`)} download>Outline data</a></>}
            {" · "}<a href={manifest.licenseUrl} target="_blank" rel="noreferrer" title={manifest.method}>ODbL</a>
          </div>
        </div>
      )}
    </div>
  );
}

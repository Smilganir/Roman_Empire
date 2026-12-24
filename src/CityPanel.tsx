import { useEffect, useRef, useState } from "react";
import { asset } from "./constants";
import { addSceneLayers, loadBasemap, type CityIndexEntry, type CityScene } from "./city3d";
import type { City } from "./types";

function pointInRing(lon: number, lat: number, ring: number[][]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function nearRing(lon: number, lat: number, ring: number[][], tol: number) {
  for (let i = 1; i < ring.length; i++) {
    const ax = ring[i - 1][0], ay = ring[i - 1][1];
    const bx = ring[i][0], by = ring[i][1];
    const dx = bx - ax, dy = by - ay;
    const len = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((lon - ax) * dx + (lat - ay) * dy) / len));
    const px = ax + t * dx, py = ay + t * dy;
    if (Math.hypot(lon - px, lat - py) < tol) return true;
  }
  return false;
}

function hideSimulatedBuildingsInWater(map: import("maplibre-gl").Map, scene: CityScene): boolean {
  const style = map.getStyle();
  const sourceId = style.sources?.openmaptiles ? "openmaptiles" : Object.keys(style.sources ?? {})[0];
  if (!sourceId) return false;
  let water: GeoJSON.Feature[] = [];
  try {
    water = map.querySourceFeatures(sourceId, { sourceLayer: "water" }) as GeoJSON.Feature[];
  } catch {
    return false;
  }
  if (!water.length) return false;
  const rings: number[][][] = [];
  for (const feat of water) {
    const geom = feat.geometry;
    if (!geom) continue;
    if (geom.type === "Polygon") rings.push(geom.coordinates[0] as number[][]);
    if (geom.type === "MultiPolygon") {
      for (const poly of geom.coordinates) rings.push(poly[0] as number[][]);
    }
  }
  if (!rings.length) return false;
  const kept = scene.buildings.features.filter((feat) => {
    if (feat.geometry.type !== "Polygon") return true;
    const ring = feat.geometry.coordinates[0];
    return !ring.some((pt) => rings.some((waterRing) => pointInRing(pt[0], pt[1], waterRing) || nearRing(pt[0], pt[1], waterRing, 0.0012)));
  });
  const source = map.getSource("city-buildings") as import("maplibre-gl").GeoJSONSource | undefined;
  source?.setData({ type: "FeatureCollection", features: kept });
  return true;
}

interface Props {
  city: City;
  year: number;
  onClose: () => void;
}

export default function CityPanel({ city, year, onClose }: Props) {
  const mapNode = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<CityScene | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("Loading city…");

  useEffect(() => {
    let cancelled = false;
    setScene(null);
    setError(null);
    setStatus("Loading city…");
    (async () => {
      const indexRes = await fetch(asset("data/cities3d/index.json"));
      if (!indexRes.ok) throw new Error("City index missing");
      const index = (await indexRes.json()) as Record<string, CityIndexEntry>;
      const entry = index[city.ancient];
      if (!entry) throw new Error("No 3D view for this city");
      const sceneRes = await fetch(asset(`data/cities3d/${entry.file}`));
      if (!sceneRes.ok) throw new Error("City file missing");
      const data = (await sceneRes.json()) as CityScene;
      if (!cancelled) setScene(data);
    })().catch((err: Error) => {
      if (!cancelled) setError(err.message);
    });
    return () => {
      cancelled = true;
    };
  }, [city.ancient]);

  useEffect(() => {
    if (!scene || !mapNode.current) return;
    let map: import("maplibre-gl").Map | null = null;
    let cancelled = false;
    setStatus("Loading map…");
    (async () => {
      const maplibregl = await import("maplibre-gl");
      if (cancelled || !mapNode.current) return;
      const style = await loadBasemap();
      if (cancelled || !mapNode.current) return;
      const mobile = window.innerWidth <= 900;
      map = new maplibregl.Map({
        container: mapNode.current,
        style,
        center: scene.center,
        zoom: mobile ? scene.zoom - 0.7 : scene.zoom,
        pitch: scene.pitch || 60,
        bearing: scene.bearing || -20,
        maxPitch: 75,
        attributionControl: false,
        canvasContextAttributes: { antialias: true },
      });
      map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-right");
      map.dragRotate.enable();
      map.touchZoomRotate.enableRotation();
      map.on("load", () => {
        if (!map || cancelled) return;
        addSceneLayers(map, scene);
        setStatus("");
        if (scene.kind === "generic") {
          let waterDone = false;
          const tryWater = () => {
            if (!map || cancelled || waterDone) return;
            waterDone = hideSimulatedBuildingsInWater(map, scene);
          };
          map.on("idle", tryWater);
          window.setTimeout(tryWater, 1200);
        }
      });
    })().catch((err: Error) => {
      if (!cancelled) setError(err.message);
    });
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [scene]);

  const era = year < 0 ? `${-year} BC` : `${year} AD`;

  return (
    <aside className="city-panel" role="dialog" aria-label={`${city.ancient} in 3D`}>
      <header className="city-panel-head">
        <div>
          <h2>{scene?.title ?? city.ancient}</h2>
          <p>
            {city.modern ? `${city.modern} · ` : ""}
            {era}
          </p>
        </div>
        <button type="button" className="city-panel-close" onClick={onClose} aria-label="Close city view">
          Close
        </button>
      </header>
      <div className="city-panel-map" ref={mapNode} />
      {status && !error && <div className="city-panel-status">{status}</div>}
      {error && <div className="city-panel-status">{error}</div>}
      <div className="city-panel-legend">
        <strong>Legend</strong>
        {scene?.kind === "landmarks" && (
          <div className="city-legend-row">
            <span className="swatch marble" /> Landmark, real outline
          </div>
        )}
        {scene?.hasOsmBuildings && (
          <div className="city-legend-row">
            <span className="swatch osm" /> Excavated building outline
          </div>
        )}
        <div className="city-legend-row">
          <span className="swatch sim" /> Simulated buildings (illustrative)
        </div>
        {scene?.hasLater && (
          <div className="city-legend-row">
            <span className="swatch later" /> Built after 117
          </div>
        )}
        {scene?.note && <p className="city-panel-note">{scene.note}</p>}
        <p className="city-panel-attr">
          Ancient outlines © OpenStreetMap contributors (ODbL). Basemap © OpenFreeMap © OpenMapTiles © OpenStreetMap contributors.
        </p>
      </div>
    </aside>
  );
}

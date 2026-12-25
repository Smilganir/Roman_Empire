import { useEffect, useMemo, useState } from "react";
import EmpireMap from "./EmpireMap";
import Timeline from "./Timeline";
import { RoadsPie, SizeLegend, SnapshotAreaPie } from "./Charts";
import { asset, cityStartLabel, yearDisplay, YEAR_VALUES } from "./constants";
import { loadData, type AppData } from "./loadData";
import type { City, Highlight, MapEvent } from "./types";
import { VizTooltip } from "./VizTooltip";

const LAST_YEAR = YEAR_VALUES[YEAR_VALUES.length - 1];
const EMPTY_MAP_DATA: GeoJSON.FeatureCollection = { type: "FeatureCollection", features: [] };

export default function App() {
  const [data, setData] = useState<AppData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [year, setYear] = useState<number>(LAST_YEAR);
  const [highlight, setHighlight] = useState<Highlight>({});
  const [infoOpen, setInfoOpen] = useState(false);
  const [hoverEvents, setHoverEvents] = useState<MapEvent[] | null>(null);
  const [hoverCity, setHoverCity] = useState<City | null>(null);
  const [tipPos, setTipPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    loadData()
      .then(setData)
      .catch((e: Error) => setError(e.message));
  }, []);

  useEffect(() => {
    const apply = () => {
      const desktop = window.innerWidth > 900;
      const scale = desktop
        ? Math.min(1, Math.max(0.45, (window.innerWidth - 16) / 1400))
        : 1;
      document.documentElement.style.setProperty("--dash-scale", String(scale));
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  const title = useMemo(() => {
    if (!data) return "";
    const titles = [
      ...new Set(
        data.timeline
          .filter((r) => Math.trunc(r.cleanYear) === year && r.eventTitle)
          .map((r) => r.eventTitle as string),
      ),
    ];
    if (titles.length) return titles.join("\n");
    const prev = [...data.timeline]
      .filter((r) => r.cleanYear <= year && r.eventTitle)
      .sort((a, b) => b.cleanYear - a.cleanYear)[0];
    return prev?.eventTitle
      ? `Earlier event (${yearDisplay(Math.trunc(prev.cleanYear))}): ${prev.eventTitle}`
      : "";
  }, [data, year]);

  const roadClass = highlight.roadClass;
  useEffect(() => {
    if (!roadClass) return;
    const clearRoadOnOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("[data-road-filter]")) return;
      setHighlight((current) => ({ ...current, roadClass: null }));
    };
    document.addEventListener("click", clearRoadOnOutsideClick, true);
    return () => document.removeEventListener("click", clearRoadOnOutsideClick, true);
  }, [roadClass]);

  const snapshot = useMemo(() => {
    const anchors = data?.snapshots ?? [];
    for (let i = anchors.length - 1; i >= 0; i--) {
      if (anchors[i].entry.year <= year) return anchors[i];
    }
    return null;
  }, [data, year]);

  function toggleEmperor(name: string) {
    setHighlight((h) => ({
      ...h,
      emperor: h.emperor === name ? null : name,
      group: null,
      dynastyOrder: null,
    }));
  }

  if (error) return <div className="app-shell">{error}</div>;
  if (!data) return <div className="app-shell">Loading…</div>;
  const lastSnapshot = data.snapshots[data.snapshots.length - 1];

  return (
    <div className="app-shell">
      <div className="dash-fit">
      <div className="dash">
        <img className="dash-bg" src={asset("images/frame-background.png")} alt="" />
        <div className="dash-inner">
          <div className="top-bar">
            <button
              className="icon-btn"
              title="Phone Freindly Layout"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <img src={asset("images/mobile-button.png")} alt="Phone Freindly Layout" />
            </button>
            <button
              className="icon-btn"
              title={infoOpen ? "Explore the Viz!" : "See explanatory video "}
              onClick={() => setInfoOpen((v) => !v)}
            >
              <img
                src={asset(infoOpen ? "images/x-button.png" : "images/i-button.png")}
                alt=""
              />
            </button>
          </div>

          <div className="timeline-wrap">
            <Timeline
              year={year}
              emperors={data.emperors}
              timeline={data.timeline}
              stepperYears={data.stepperYears}
              snapshotYears={data.snapshots.map(s => s.entry.year)}
              highlight={highlight}
              onYear={setYear}
              onEmperor={toggleEmperor}
              onDynasty={(order) =>
                setHighlight((h) => ({ ...h, dynastyOrder: order }))
              }
            />
          </div>

          <div className="map-stage" data-snapshot-id={snapshot?.entry.id ?? "none"}>
            <div className="year-block">
              <div className="year-row">
                <div className="year-label">{yearDisplay(year)}</div>
                <div className="year-stepper">
                  <button
                    type="button"
                    aria-label="Previous year"
                    disabled={year === data.stepperYears[0]}
                    onClick={() => {
                      const i = data.stepperYears.indexOf(year);
                      if (i > 0) setYear(data.stepperYears[i - 1]);
                    }}
                  >
                    ‹
                  </button>
                  <span className="year-track" aria-hidden="true" />
                  <button
                    type="button"
                    aria-label="Next year"
                    disabled={year === data.stepperYears[data.stepperYears.length - 1]}
                    onClick={() => {
                      const i = data.stepperYears.indexOf(year);
                      if (i >= 0 && i < data.stepperYears.length - 1) {
                        setYear(data.stepperYears[i + 1]);
                      }
                    }}
                  >
                    ›
                  </button>
                </div>
              </div>
              <div className="event-title">{title}</div>
              <div className="snapshot-status" role="status" aria-label="Territory source date">
                {snapshot ? (
                  <>
                    <strong>Territory snapshot: {snapshot.entry.label} · {snapshot.entry.name}</strong>
                    <span>{snapshot.entry.year === year
                      ? "AWMC reconstruction · approximate borders"
                      : "Earlier AWMC outline · no snapshot for the selected year"}</span>
                  </>
                ) : (
                  <>
                    <strong>No sourced territory snapshot</strong>
                    <span>Earliest outline: {data.snapshots[0].entry.label}. Territory and clipped roads are not shown.</span>
                  </>
                )}
              </div>
            </div>

            <EmpireMap
              territory={snapshot?.outline ?? EMPTY_MAP_DATA}
              roads={snapshot?.roads ?? EMPTY_MAP_DATA}
              cities={data.cities}
              events={data.events}
              year={year}
              roadClass={highlight.roadClass}
              onHoverEvent={(ev, pt) => {
                setHoverEvents(ev);
                if (pt) setTipPos(pt);
              }}
              onHoverCity={(city, pt) => {
                setHoverCity(city);
                if (pt) setTipPos(pt);
              }}
            />

            {snapshot && (
              <div className="pies">
                <RoadsPie
                  stats={snapshot}
                  finalTotal={lastSnapshot.roadKmTotal}
                  highlight={highlight}
                  onClass={(cls) => {
                    setHighlight((h) => ({ ...h, roadClass: h.roadClass === cls ? null : cls }));
                  }}
                />
                <SnapshotAreaPie areaKm2={snapshot.areaKm2} finalTotal={lastSnapshot.areaKm2} />
              </div>
            )}

            <SizeLegend />
            <div className="attr snapshot-attribution">
              {snapshot ? <>Territory: <a href={snapshot.entry.sourceUrl}>Ancient World Mapping Center (UNC)</a> · <a href={data.manifest.licenseUrl}>ODbL 1.0</a> · <a href={asset("data/territory-snapshots.v1.json")}>Data and method</a>. Roads are undated and clipped to the shown outline. White: remainder to AD 117.</> : <>No source outline, road length or territory area is shown for this year. Cities and events follow their own dates.</>}
              {" · © OpenFreeMap © OpenStreetMap"}
            </div>

            {(hoverEvents || hoverCity) && (
              <VizTooltip x={tipPos.x} y={tipPos.y}>
                {hoverEvents?.map((event) => (
                  <div className="map-event-entry" key={event.id ?? event.event}>
                    <div>{event.yearLabel}</div>
                    <b>{event.event}</b>
                    {event.cloudinaryUrl && <img src={event.cloudinaryUrl} alt="" />}
                  </div>
                ))}
                {hoverCity && (
                  <>
                    <b>{hoverCity.displayName ?? hoverCity.ancient}</b>
                    <div>
                      <span className="muted">Catalogue region: </span>
                      <b>{hoverCity.province}</b>
                    </div>
                    <div>
                      <span className="muted">Archaeological area estimate: </span>
                      <b>{hoverCity.area == null ? "Not recorded" : `${hoverCity.area.toFixed(2)} km²`}</b>
                    </div>
                    <div>
                      <span className="muted">Oxford catalogue start: </span>
                      <b>{cityStartLabel(hoverCity.startDate) || "Not dated"}</b>
                    </div>
                    <div className="muted">Catalogue dates are not necessarily founding dates; area is not measured for the selected year.</div>
                    {hoverCity.historyNote && <div className="city-history-note">{hoverCity.historyNote}</div>}
                    {hoverCity.endDate != null && (
                      <div><span className="muted">Oxford catalogue end: </span><b>{cityStartLabel(hoverCity.endDate)}</b></div>
                    )}
                    <div>
                      <span className="muted">Modern Toponym: </span>
                      <b>{hoverCity.modern}</b>
                    </div>
                    <div>
                      <span className="muted">Modern Country: </span>
                      <b>{hoverCity.country}</b>
                    </div>
                  </>
                )}
              </VizTooltip>
            )}
          </div>

          <div className="footer">
            <span>
              <b>Data:</b> Project Mercury, ArcGIS, OpenAI, Oxford Roman Economy Project, Getty TGN
            </span>
            <span className="footer-sep">|</span>
            <span>
              <b>Images:</b> Wikimedia Commons (<a href={asset("images/coins/credits.html")} target="_blank" rel="noreferrer">coin credits</a>)
            </span>
            <span className="footer-sep">|</span>
            <span>
              <b>Design:</b> Nir Smilga
            </span>
            <a href="https://www.linkedin.com/in/%E2%80%ABnir-smilga%E2%80%AC%E2%80%8E-1a744631/" target="_blank" rel="noreferrer">
              <img src={asset("images/linkedin.png")} alt="LinkedIn" />
            </a>
            <a href="https://twitter.com/SmilgaNir" target="_blank" rel="noreferrer">
              <img src={asset("images/twitter.png")} alt="Twitter" />
            </a>
            <a href="https://public.tableau.com/app/profile/nir.smilga" target="_blank" rel="noreferrer">
              <img src={asset("images/tableau.png")} alt="Tableau" />
            </a>
          </div>
        </div>

        {infoOpen && (
          <div className="overlay">
            <button
              className="icon-btn overlay-close"
              title="Explore the Viz!"
              onClick={() => setInfoOpen(false)}
            >
              <img src={asset("images/x-button.png")} alt="Close" />
            </button>
            <div className="banner">
              ** This visualization is a simplified representation of history, some details may be inaccurate **
            </div>
            <iframe
              title="Explanatory video"
              src="https://www.youtube.com/embed/AY7hQaWZIUU?autoplay=1&showinfo=0&fs=0&modestbranding=1"
              allow="autoplay; encrypted-media"
            />
          </div>
        )}
      </div>
      </div>
    </div>
  );
}

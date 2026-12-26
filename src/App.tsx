import { useEffect, useMemo, useRef, useState } from "react";
import EmpireMap from "./EmpireMap";
import CitySearch from "./CitySearch";
import Timeline from "./Timeline";
import { territoryDisplayGroup } from "./constants";
import { AreaPie, EmperorsArea, RoadsPie, SizeLegend } from "./Charts";
import { asset, cityStartLabel, isTerritoryVisible, yearDisplay, YEAR_VALUES } from "./constants";
import { loadData, type AppData } from "./loadData";
import type { City, Highlight, MapEvent } from "./types";
import comparisonManifest from "../public/data/territory-snapshots.v1.json";
import { VizTooltip } from "./VizTooltip";
import { AQUEDUCT_FILE } from "./empireAqueducts";
import { CITY_MONUMENT_YEARS } from "./cityMonuments";
import { territoryHatch, useLateGap, type HatchAreas } from "./territoryHatch";

const LAST_YEAR = YEAR_VALUES[YEAR_VALUES.length - 1];

export default function App() {
  const [data, setData] = useState<AppData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [year, setYear] = useState<number>(LAST_YEAR);
  const [arrowFocus, setArrowFocus] = useState<{ year: number } | null>(null);
  const [highlight, setHighlight] = useState<Highlight>({});
  const lateGap = useLateGap(year);
  const [citySearchSelection, setCitySearchSelection] = useState<{ city: City } | null>(null);
  const [datedScene, setDatedScene] = useState(false);
  const [aqueductYears, setAqueductYears] = useState<number[]>([]);
  const stepperYears = useMemo(() => {
    if (!data) return [];
    if (!datedScene && !aqueductYears.length && data.stepperYears.includes(year)) return data.stepperYears;
    const milestones = datedScene ? CITY_MONUMENT_YEARS : [];
    return [...new Set([...data.stepperYears, ...milestones, ...aqueductYears, year])].sort((a, b) => a - b);
  }, [data, datedScene, aqueductYears, year]);
  const [panel, setPanel] = useState<"info" | "video" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const view = dialog.current;
    if (panel && view && !view.open) view.showModal();
  }, [panel]);
  const [hoverEvents, setHoverEvents] = useState<MapEvent[] | null>(null);
  const [hoverCity, setHoverCity] = useState<City | null>(null);
  const [tipPos, setTipPos] = useState({ x: 0, y: 0 });
  const [eventTipPos, setEventTipPos] = useState({ x: 0, y: 0 });
  const eventAnchor = useRef("");
  const eventClose = useRef<number | undefined>(undefined);
  const cancelEventClose = () => window.clearTimeout(eventClose.current);
  const closeEventNow = () => {
    cancelEventClose();
    eventAnchor.current = "";
    setHoverEvents(null);
  };
  const delayEventClose = () => {
    cancelEventClose();
    eventClose.current = window.setTimeout(() => {
      const card = document.querySelector(".map-event-tip");
      if (!card?.matches(":hover, :focus-within")) closeEventNow();
    }, 500);
  };
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest(".map-event-tip, .roma-event-group, .maplibregl-canvas")) return;
      cancelEventClose();
      eventAnchor.current = "";
      setHoverEvents(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      cancelEventClose();
      eventAnchor.current = "";
      setHoverEvents(null);
    };
    window.addEventListener("pointerdown", dismiss);
    window.addEventListener("keydown", escape);
    return () => {
      cancelEventClose();
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", escape);
    };
  }, []);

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

  const mappedConquerors = useMemo(() => {
    const firstYear = YEAR_VALUES[0];
    return new Set(data?.provinces.features.flatMap(({ properties: p }) => (
      p.emperor && p.areaKm2 > 0 && p.cleanYear != null && p.cleanYear <= LAST_YEAR &&
      (p.territoryVisibleUntil == null || p.territoryVisibleUntil > Math.max(firstYear, p.cleanYear))
        ? [p.emperor] : []
    )));
  }, [data]);

  const title = useMemo(() => {
    if (!data) return "";
    const titles = [
      ...new Set(
        data.timeline
          .filter((r) => Math.trunc(r.cleanYear) === year && r.eventTitle)
          .map((r) => r.eventTitle as string),
      ),
    ];
    const checkpoint = data.storyCheckpoints[year];
    if (checkpoint && !titles.includes(checkpoint)) titles.push(checkpoint);
    if (titles.length) return titles.join("\n");
    const prev = [...data.timeline]
      .filter((r) => r.cleanYear <= year && r.eventTitle)
      .sort((a, b) => b.cleanYear - a.cleanYear)[0];
    if (prev?.eventTitle && (CITY_MONUMENT_YEARS.includes(year) || data.storyStatusNotes.some((note) => isTerritoryVisible(note.from, note.until, year)))) {
      return `Earlier event (${yearDisplay(Math.trunc(prev.cleanYear))}): ${prev.eventTitle}`;
    }
    return prev?.eventTitle ?? "";
  }, [data, year]);

  function chooseYear(next: number, fromArrow = false) {
    if (fromArrow) setArrowFocus({ year: next });
    closeEventNow();
    setHoverCity(null);
    setYear(next);
  }

  const roadClass = highlight.allRoads ? null : highlight.roadClass;
  useEffect(() => {
    if (!roadClass) return;
    const clearRoadOnOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("[data-road-filter]")) return;
      setHighlight((current) => current.allRoads ? current : { ...current, roadClass: null });
    };
    document.addEventListener("click", clearRoadOnOutsideClick, true);
    return () => document.removeEventListener("click", clearRoadOnOutsideClick, true);
  }, [roadClass]);

  const empGroup = highlight.group ?? "None";
  const visibleRoads = useMemo(() => data ? {
    ...data.roads,
    features: data.roads.features.filter(({ properties }) => isTerritoryVisible(properties.territoryVisibleFrom, properties.territoryVisibleUntil, year)),
  } : null, [data, year]);
  const finalTotals = useMemo(() => {
    if (!data) return null;
    const roadKm = data.roads.features.reduce((sum, { properties }) =>
      sum + (isTerritoryVisible(properties.territoryVisibleFrom, properties.territoryVisibleUntil, LAST_YEAR) ? properties.lengthKm : 0), 0);
    const areaKm2 = data.provinces.features.reduce((sum, { properties }) =>
      sum + (isTerritoryVisible(properties.cleanYear, properties.territoryVisibleUntil, LAST_YEAR) ? properties.areaKm2 : 0), 0);
    return { roadKm, areaKm2 };
  }, [data]);
  const yearStats = useMemo(() => {
    if (!data || !visibleRoads) return null;
    const conquestAreasKm2: Record<string, number> = {};
    const territoryKm2 = { Empire: 0, Republic: 0 };
    const territoryHatchKm2: HatchAreas = { attribution: 0, control: 0 };
    for (const { properties } of data.provinces.features) {
      const { cleanYear, territoryVisibleUntil, areaKm2, emperor, group } = properties;
      if (!isTerritoryVisible(cleanYear, territoryVisibleUntil, year)) continue;
      const displayGroup = territoryDisplayGroup(group);
      territoryKm2[displayGroup] += areaKm2;
      const hatch = territoryHatch(properties, year);
      if (displayGroup === "Republic" && hatch) territoryHatchKm2[hatch] += areaKm2;
      if (emperor) conquestAreasKm2[emperor] = (conquestAreasKm2[emperor] ?? 0) + areaKm2;
    }
    const roadKm = { "Major Road": 0, "Minor Road": 0 };
    for (const { properties } of visibleRoads.features) roadKm[properties.class] += properties.lengthKm;
    return { ...data.stats, conquestAreasKm2, territoryKm2, territoryHatchKm2, roadKm, roadKmTotal: roadKm["Major Road"] + roadKm["Minor Road"] };
  }, [data, year, visibleRoads]);

  const missingConquests = !!highlight.emperor && !(yearStats?.conquestAreasKm2[highlight.emperor] ?? 0);

  function toggleEmperor(name: string) {
    setHighlight((h) => ({
      ...h,
      emperor: h.emperor === name ? null : name,
      group: null,
      dynastyOrder: null,
    }));
  }

  if (error) return <div className="app-shell">{error}</div>;
  if (!data || !yearStats || !visibleRoads || !finalTotals) return <div className="app-shell">Loading…</div>;

  return (
    <div className="app-shell">
      <div className="dash-fit">
      <div className="dash">
        <img className="dash-bg" src={asset("images/frame-background.png")} alt="" />
        <div className="dash-inner">
          <div className="top-bar">
            <button type="button" className="icon-btn" aria-label="About this map" aria-haspopup="dialog" onClick={() => setPanel("info")}>
              <img src={asset("images/i-button.png")} alt="" />
            </button>
            <button type="button" className="icon-btn map-video-button" aria-label="Watch explanatory video" aria-haspopup="dialog" onClick={() => setPanel("video")}>
              <img src={asset("images/timeline/white-button.png")} alt="" />
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5 16 10 6 16.5z" /></svg>
            </button>
          </div>

          <div className="timeline-wrap">
            <Timeline
              year={year}
              arrowFocus={arrowFocus}
              emperors={data.emperors}
              timeline={data.timeline}
              mapEvents={data.events}
              mappedConquerors={mappedConquerors}
              stepperYears={stepperYears}
              highlight={highlight}
              onYear={chooseYear}
              onEmperor={toggleEmperor}
              onDynasty={(order) =>
                setHighlight((h) => ({ ...h, dynastyOrder: order }))
              }
            />
          </div>

          <div className="map-stage">
            <div className="year-block">
              <div className="year-row" role="group" aria-label="Timeline navigation">
                <button
                  type="button"
                  className="year-nav-arrow year-nav-prev"
                  aria-label="Previous year"
                  disabled={year === stepperYears[0]}
                  onClick={() => {
                    const i = stepperYears.indexOf(year);
                    if (i > 0) chooseYear(stepperYears[i - 1], true);
                  }}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
                </button>
                <div className="year-label" aria-live="polite" aria-atomic="true">{yearDisplay(year)}</div>
                <button
                  type="button"
                  className="year-nav-arrow year-nav-next"
                  aria-label="Next year"
                  disabled={year === stepperYears[stepperYears.length - 1]}
                  onClick={() => {
                    const i = stepperYears.indexOf(year);
                    if (i >= 0 && i < stepperYears.length - 1) chooseYear(stepperYears[i + 1], true);
                  }}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                </button>
              </div>
              <div className="event-title">{title}</div>
              {data.storyStatusNotes.filter((note) => isTerritoryVisible(note.from, note.until, year)).map((note) => (
                <div className="story-status-note" role="status" key={note.text}>{note.text}</div>
              ))}
              {missingConquests && (
                <div className="event-title" role="status">
                  {highlight.emperor}: no attributed area shown in this year.
                </div>
              )}
            </div>

            <CitySearch cities={data.cities} year={year} onSelect={city => setCitySearchSelection({ city })} />
            <EmpireMap
              provinces={data.provinces}
              lateGap={lateGap.extent}
              roads={visibleRoads}
              cities={data.cities}
              events={data.events}
              year={year}
              highlight={highlight}
              empGroup={empGroup}
              citySearchSelection={citySearchSelection}
              onDatedScene={setDatedScene}
              onAqueductYears={setAqueductYears}
              onHoverEvent={(ev, pt) => {
                if (!ev || !pt) { delayEventClose(); return; }
                cancelEventClose();
                const key = ev.map(e => e.id ?? e.event).join("|");
                if (key === eventAnchor.current) return;
                eventAnchor.current = key;
                setEventTipPos(pt);
                setHoverEvents(ev);
              }}
              onHoverCity={(city, pt) => {
                setHoverCity(city);
                if (pt) setTipPos(pt);
              }}
            />

            <EmperorsArea
              stats={yearStats}
              highlight={highlight}
              onEmperor={toggleEmperor}
            />

            <div className="pies">
              <RoadsPie
                stats={yearStats}
                finalTotal={finalTotals.roadKm}
                highlight={highlight}
                onClass={(cls) => {
                  setHighlight((h) => ({ ...h, roadClass: !h.allRoads && h.roadClass === cls ? null : cls, allRoads: false }));
                }}
                onAllRoads={() => setHighlight((h) => ({ ...h, allRoads: !h.allRoads }))}
              />
              <AreaPie
                area={yearStats.territoryKm2}
                hatchArea={yearStats.territoryHatchKm2}
                finalTotal={finalTotals.areaKm2}
                highlight={highlight}
                onGroup={(g) => {
                  setHighlight((h) => ({ ...h, group: h.group === g ? null : g, emperor: null }));
                }}
              />
            </div>

            <SizeLegend />
            <div className="attr">
              © <a href="https://openfreemap.org/">OpenFreeMap</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
              {lateGap.failed && <span role="status"> · AD 117 outline-only fill unavailable</span>}
            </div>

            {hoverEvents && (
              <VizTooltip x={eventTipPos.x} y={eventTipPos.y} interactive={{ label: "Map events", onEnter: cancelEventClose, onLeave: delayEventClose }}>
                <MapEventDetails key={hoverEvents.map(e => e.id ?? e.event).join("|")} events={hoverEvents} />
              </VizTooltip>
            )}
            {hoverCity && !hoverEvents && (
              <VizTooltip x={tipPos.x} y={tipPos.y}>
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
            <span className="footer-social">
              <a href="https://www.linkedin.com/in/%E2%80%ABnir-smilga%E2%80%AC%E2%80%8E-1a744631/" target="_blank" rel="noreferrer">
                <img src={asset("images/linkedin.png")} alt="LinkedIn" />
              </a>
              <a href="https://x.com/SmilgaNir" target="_blank" rel="noreferrer" aria-label="X">
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="https://ko-fi.com/nirsmilga" target="_blank" rel="noreferrer" aria-label="Support my work on Ko-fi">
                <img src={asset("images/ko-fi.png")} width="18" height="16" alt="" />
              </a>
              <a href="https://public.tableau.com/app/profile/nir.smilga" target="_blank" rel="noreferrer">
                <img src={asset("images/tableau.png")} alt="Tableau" />
              </a>
            </span>
          </div>
        </div>

        {panel && (
          <dialog ref={dialog} className={`about-map-dialog ${panel === "video" ? "map-video-dialog" : ""}`} aria-labelledby="map-dialog-title" onClose={() => setPanel(null)}>
            <header>
              <h2 id="map-dialog-title">{panel === "info" ? "About this map" : "Explanatory video"}</h2>
              <button type="button" className="icon-btn" aria-label="Close" onClick={() => dialog.current?.close()}>
                <img src={asset("images/x-button.png")} alt="" />
              </button>
            </header>
            {panel === "video" ? <>
              <iframe title="Explanatory video" src="https://www.youtube.com/embed/AY7hQaWZIUU?autoplay=1&showinfo=0&fs=0&modestbranding=1" allow="autoplay; encrypted-media" />
              <p><a href="https://www.youtube.com/watch?v=AY7hQaWZIUU" target="_blank" rel="noreferrer">Open the original video on YouTube</a></p>
            </> : <>
              <p>Follow Rome from the late Republic in 79 BC to the empire at Trajan’s death in AD 117. Choose a date on the timeline or use the year arrows. Select a ruler or a chart segment to highlight it, switch map layers on or off, and select places or event pins for details.</p>
              <h3>Event image credits</h3>
              <ul>
                {data.events.filter(event => event.imageAsset && event.imageUrl).map(event => (
                  <li key={event.id}>
                    <a href={event.imageUrl!}>{event.imageCaption}</a> · {event.imageAuthor} · {event.imageLicenseUrl
                      ? <a href={event.imageLicenseUrl}>{event.imageLicense}</a>
                      : event.imageLicense}. Resized and converted to WebP.
                  </li>
                ))}
              </ul>
              <h3>Borders and area</h3>
              <p>The colored shapes are approximate reconstructions, not surveyed ancient borders. The area ring sums the story polygons shown; ruler bars count only shapes attributed to that ruler. The teal Roman Republic category also contains some land without an assigned ruler. Wide hatching marks missing date or ruler attribution; close hatching marks uncertainty about direct administration.</p>
              <p>With Polygons off, light grey shows the same dated story footprint without ruler colors. The Ancient World Mapping Center (AWMC) outlines for about 60 BC and AD 117 are separate reference datasets. At AD 117, the additional comparison extent shown with Polygons on is excluded from area and road totals. A blank area does not prove Rome had no control there.</p>
              <p><a href={asset("data/story-border-method.html")}>Regional border notes and sources</a> · <a href="https://awmc.unc.edu/gis-data/">AWMC GIS data</a> · <a href={comparisonManifest.licenseUrl}>ODbL license</a> · <a href={asset("data/territory-snapshots.v1.json")}>Snapshot data and credits</a>{comparisonManifest.snapshots.map(snapshot => <span key={snapshot.id}> · <a href={asset(`data/${snapshot.outline}`)} download>{snapshot.label} outline data</a></span>)}</p>
              <h3>Roads and aqueducts</h3>
              <p>Roads are an undated composite clipped to the story borders for the chosen date, not the road network in that year. White on the rings shows the difference from the AD 117 total.</p>
              <p>Blue dots mark a selection of aqueducts. Dashed routes are approximate; select a route or dot for its date and sources. <a href={asset(AQUEDUCT_FILE)}>Aqueduct data and credits: AWMC / OSM · ODbL</a>.</p>
              <h3>Cities and terrain</h3>
              <p>City dot sizes use archaeological area estimates from the Oxford Roman Economy Project, not the size of the city in the selected year. Catalogue start dates are not necessarily founding dates. Terrain is modern. In the Ephesus and Lepcis Magna 3D views, mapped land cover is modern too: woodland, grass, farmland, wetland, bare ground and permanent ice where mapped, not Roman-era or seasonal conditions. Simulated blocks are not evidence of individual ancient buildings. Gold rims mark an editorial selection, not a measurement. The Ephesus and Lepcis Magna landmarks are schematic, based on mapped sites and published evidence. Pilot street lines trace present-day mapped archaeological alignments, not a surveyed dated road network. House layouts, colours, roofs and trees are illustrative. Lepcis shows the approximate site of the earlier west quay, not the later Severan harbour or lighthouse. <a href="https://inslib.kcl.ac.uk/irt2009/introductions/I3_lepcismagna.html">Local limestone</a> is the reference for its pale public monuments. One excavated early house had dressed-stone construction and mudbrick interior walls; the residential colours here are illustrative, not a survey. <a href="https://www.cambridge.org/core/journals/libyan-studies/article/abs/1996-excavations-at-lepcis-magna/67CA97D21EBBD3FDC6C073F06AEAA313">House excavation</a>. <a href="https://www.colosseum.how/3d-model">3D model: Colosseum.how</a> (the AD 80 reconstruction, simplified with the awning omitted). <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen terrain credits</a>.</p>
              <p>Landmark forms: <a href="https://www.oeaw.ac.at/en/news/weltkulturerbe-erhalten-oesterreichische-forscherinnen-starten-restaurierung-der-celsusbibliothek-in-ephesos-1">Austrian Academy of Sciences, Celsus Library</a> · <a href="https://www.ephesus.net/great-theatre/">Great Theatre of Ephesus</a> · <a href="https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.04.0006%3Aentry%3Dleptis-magna">Princeton Encyclopedia, Lepcis Magna</a>. Street references: <a href="https://www.ephesus.net/ephesus-map/">Ephesus site map</a> · <a href="https://www.livius.org/articles/place/lepcis-magna/photos/lepcis-magna-cardo">Lepcis street axes</a> · <a href="https://www.openstreetmap.org/copyright">OpenStreetMap (ODbL)</a>.</p>
            </>}
          </dialog>
        )}
      </div>
      </div>
    </div>
  );
}

function MapEventDetails({ events }: { events: MapEvent[] }) {
  const [selected, setSelected] = useState(events.length - 1);
  const event = events[selected];
  return (
    <>
      {events.length > 1 && (
        <label className="map-event-picker">
          <span>{events.length} events at this point</span>
          <select aria-label="Event shown" value={selected} onChange={e => setSelected(Number(e.target.value))}>
            {events.map((entry, index) => <option key={entry.id ?? entry.event} value={index}>{entry.yearLabel}: {entry.event}</option>)}
          </select>
        </label>
      )}
      <div className="map-event-entry">
        <div>{event.yearLabel}</div>
        <b>{event.event}</b>
        {event.locationNote && <div className="map-event-location">{event.locationNote}</div>}
        {event.imageAsset && event.imageUrl && (
          <figure className="map-event-figure" key={event.imageAsset}>
            <img src={asset(event.imageAsset)} alt={event.imageCaption ?? ""} />
            <figcaption>
              {event.imageCaption} · {event.imageAuthor}<br />
              Source: <a href={event.imageUrl} target="_blank" rel="noreferrer">Wikimedia Commons</a> · {event.imageLicenseUrl
                ? <a href={event.imageLicenseUrl} target="_blank" rel="noreferrer">{event.imageLicense}</a>
                : event.imageLicense}
            </figcaption>
          </figure>
        )}
      </div>
    </>
  );
}

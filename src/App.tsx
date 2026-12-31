import CityCatalogue, { cityCatalogueName } from "./CityCatalogue";
import { useEffect, useMemo, useRef, useState } from "react";
import EmpireMap from "./EmpireMap";
import CitySearch from "./CitySearch";
import Timeline from "./Timeline";
import { ATLAS_LOOK } from "./atlasLook";
import { territoryDisplayGroup } from "./constants";
import { AreaPie, EmperorsArea, RoadsPie, SizeLegend } from "./Charts";
import { asset, establishmentLabel, isTerritoryVisible, STORY_SPAN, yearDisplay, YEAR_VALUES } from "./constants";
import { loadData, type AppData } from "./loadData";
import type { City, Highlight, MapEvent } from "./types";
import comparisonManifest from "../public/data/territory-snapshots.v1.json";
import { VizTooltip } from "./VizTooltip";
import { useMapTip } from "./useMapTip";
import { AQUEDUCT_FILE } from "./empireAqueducts";
import { CITY_MONUMENT_YEARS } from "./cityMonuments";
import { territoryHatch, useLateGap, type HatchAreas } from "./territoryHatch";

const LAST_YEAR = YEAR_VALUES[YEAR_VALUES.length - 1];

/**
 * The laurel sprig that ends each engraved rule beside the subtitle: four leaves
 * and a tip on a thin stem, curving slightly up. Fills and shadows follow the
 * Figma frame (leaf #C8C6C0, carved with a dark inner shadow and a light one, a
 * soft white drop below). The right-hand sprig is the same drawing mirrored.
 */
function LaurelSprig({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="182.68 69.85 48.32 25" width="48" height="25" aria-hidden="true" focusable="false">
      <defs>
        <filter id="laurel-carve" x="-25%" y="-35%" width="150%" height="175%" colorInterpolationFilters="sRGB">
          <feOffset in="SourceAlpha" dx="1" dy="1.3" result="in1Offset" />
          <feGaussianBlur in="in1Offset" stdDeviation="1.3" result="in1Blur" />
          <feComposite in="SourceAlpha" in2="in1Blur" operator="out" result="in1Mask" />
          <feFlood floodColor="#2e2b26" floodOpacity="0.55" result="in1Color" />
          <feComposite in="in1Color" in2="in1Mask" operator="in" result="inner1" />
          <feOffset in="SourceAlpha" dx="-0.8" dy="-0.8" result="in2Offset" />
          <feGaussianBlur in="in2Offset" stdDeviation="0.8" result="in2Blur" />
          <feComposite in="SourceAlpha" in2="in2Blur" operator="out" result="in2Mask" />
          <feFlood floodColor="#ffffff" floodOpacity="0.5" result="in2Color" />
          <feComposite in="in2Color" in2="in2Mask" operator="in" result="inner2" />
          <feOffset in="SourceAlpha" dx="0.7" dy="0.9" result="dropOffset" />
          <feGaussianBlur in="dropOffset" stdDeviation="0.3" result="dropBlur" />
          <feFlood floodColor="#ffffff" floodOpacity="0.85" result="dropColor" />
          <feComposite in="dropColor" in2="dropBlur" operator="in" result="drop" />
          <feMerge>
            <feMergeNode in="drop" />
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="inner1" />
            <feMergeNode in="inner2" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#laurel-carve)">
        <path d="M231 86.5L229.33 86.93L227.67 87.29L226 87.57L224.33 87.78L222.67 87.92L221 87.99L219.33 87.98L217.67 87.9L216 87.75L214.33 87.52L212.67 87.22L211 86.85L209.33 86.41L207.67 85.89L206 85.3L204.33 84.63L202.67 83.9L201 83.09L199.33 82.21L197.67 81.25L196 80.22L194.33 79.12L192.67 77.95L191 76.7" fill="none" stroke="#B5B2AA" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M227.8 87.26C225.86 82.38 220.4 80.7 216.33 82.05C217.99 86 222.85 89.01 227.8 87.26ZM216.6 87.81C211.69 86.59 207.29 89.92 206.06 93.88C210.1 94.8 215.19 92.67 216.6 87.81ZM205.4 85.07C206.32 80.27 202.87 76.22 199.01 75.25C198.33 79.18 200.64 83.97 205.4 85.07ZM194.2 79.03C190.76 75.84 185.69 76.58 182.92 79.24C185.79 81.79 190.88 82.35 194.2 79.03ZM191 76.7C190.47 72.23 186.33 69.85 182.68 70.29C183.19 73.94 186.54 77.33 191 76.7Z" fill="#C8C6C0" fillRule="evenodd" />
      </g>
    </svg>
  );
}

export default function App() {
  const [data, setData] = useState<AppData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [year, setYear] = useState<number>(LAST_YEAR);
  const [arrowFocus, setArrowFocus] = useState<{ year: number } | null>(null);
  const [statsOpen, setStatsOpen] = useState(true);
  const [highlight, setHighlight] = useState<Highlight>({});
  const lateGap = useLateGap(year);
  const [citySearchSelection, setCitySearchSelection] = useState<{ city: City } | null>(null);
  const [datedScene, setDatedScene] = useState(false);
  const [cityView, setCityView] = useState(false);
  const [aqueductYears, setAqueductYears] = useState<number[]>([]);
  const stepperYears = useMemo(() => {
    if (!data) return [];
    if (!datedScene && !aqueductYears.length && data.stepperYears.includes(year)) return data.stepperYears;
    const milestones = datedScene ? CITY_MONUMENT_YEARS : [];
    // The arrows stop at the first year on the axis. Aqueducts and monuments
    // built before it are still drawn from that year on, they just do not get
    // a stepping stop of their own.
    const firstYear = data.stepperYears[0];
    return [...new Set([...data.stepperYears, ...milestones, ...aqueductYears, year])]
      .filter((value) => value >= firstYear)
      .sort((a, b) => a - b);
  }, [data, datedScene, aqueductYears, year]);
  const [panel, setPanel] = useState<"info" | "video" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const view = dialog.current;
    if (panel && view && !view.open) view.showModal();
  }, [panel]);
  const mapTip = useMapTip();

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
    mapTip.dismiss();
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
    const territoryHatchKm2: Record<"Empire" | "Republic", HatchAreas> = {
      Empire: { attribution: 0, control: 0 }, Republic: { attribution: 0, control: 0 },
    };
    for (const { properties } of data.provinces.features) {
      const { cleanYear, territoryVisibleUntil, areaKm2, emperor, group } = properties;
      if (!isTerritoryVisible(cleanYear, territoryVisibleUntil, year)) continue;
      const displayGroup = territoryDisplayGroup(group);
      territoryKm2[displayGroup] += areaKm2;
      const hatch = territoryHatch(properties, year);
      if (hatch) territoryHatchKm2[displayGroup][hatch] += areaKm2;
      if (emperor) conquestAreasKm2[emperor] = (conquestAreasKm2[emperor] ?? 0) + areaKm2;
    }
    const roadKm = { "Major Road": 0, "Minor Road": 0 };
    for (const { properties } of visibleRoads.features) roadKm[properties.class] += properties.lengthKm;
    return { ...data.stats, conquestAreasKm2, territoryKm2, territoryHatchKm2, roadKm, roadKmTotal: roadKm["Major Road"] + roadKm["Minor Road"] };
  }, [data, year, visibleRoads]);

  const missingConquests = !!highlight.emperor && !(yearStats?.conquestAreasKm2[highlight.emperor] ?? 0);

  // Clicking an emperor selects him and dims the rest; a second click on the same
  // emperor clears everything and shows everyone again.
  function toggleEmperor(name: string) {
    setHighlight((h) => h.emperor === name
      ? { ...h, emperor: null, dimEmperor: null, group: null, dynastyOrder: null }
      : { ...h, emperor: name, dimEmperor: name, group: null, dynastyOrder: null });
  }

  if (error) return <div className="app-shell">{error}</div>;
  if (!data || !yearStats || !visibleRoads || !finalTotals) return <div className="app-shell">Loading…</div>;

  const yearContext = <>
    <div className="event-title">{title}</div>
    {data.storyStatusNotes.filter((note) => isTerritoryVisible(note.from, note.until, year)).map((note) => (
      <div className="story-status-note" role="status" key={note.text}>{note.text}</div>
    ))}
    {missingConquests && (
      <div className="event-title" role="status">{highlight.emperor}: no attributed area shown in this year.</div>
    )}
  </>;

  return (
    <div className={cityView ? "app-shell city-view" : "app-shell"}>
      <div className="dash-fit">
      <div className="dash">
        <img className="dash-bg" src={asset("images/frame-background.png")} alt="" />
        <div className="dash-inner">
          <header className="site-header">
            <h1 className="site-title">Roman Empire</h1>
            {/* Desktop/tablet wordmark: live SVG text carved into the stone with
                a real filter (three inner shadows, two thin outer edges, light
                grain), so it stays text and scales with the viewport. The phone
                keeps the plain h1 above, exactly as approved. */}
            <svg className="site-title-svg" viewBox="0 0 1000 88" role="img" aria-label="Roman Empire" focusable="false">
              <defs>
                <linearGradient id="title-stone" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#c4c2bc" />
                  <stop offset="1" stopColor="#d6d4ce" />
                </linearGradient>
                <filter id="title-carved" x="-12%" y="-25%" width="124%" height="155%" colorInterpolationFilters="sRGB">
                  {/* thin outer edges: light lip below-right, dark hairline above-left */}
                  <feOffset in="SourceAlpha" dx="1" dy="1.5" result="outWhiteOffset" />
                  <feGaussianBlur in="outWhiteOffset" stdDeviation="0.5" result="outWhiteBlur" />
                  <feFlood floodColor="#ffffff" floodOpacity="0.9" result="outWhiteColor" />
                  <feComposite in="outWhiteColor" in2="outWhiteBlur" operator="in" result="outerWhite" />

                  <feOffset in="SourceAlpha" dx="-0.5" dy="-1" result="outDarkOffset" />
                  <feGaussianBlur in="outDarkOffset" stdDeviation="0.5" result="outDarkBlur" />
                  <feFlood floodColor="#3a372f" floodOpacity="0.25" result="outDarkColor" />
                  <feComposite in="outDarkColor" in2="outDarkBlur" operator="in" result="outerDark" />

                  {/* inner shadow 1: the deep carve along the top-left of every stroke */}
                  <feOffset in="SourceAlpha" dx="2" dy="2.5" result="in1Offset" />
                  <feGaussianBlur in="in1Offset" stdDeviation="2.5" result="in1Blur" />
                  <feComposite in="SourceAlpha" in2="in1Blur" operator="out" result="in1Mask" />
                  <feFlood floodColor="#2e2b26" floodOpacity="0.6" result="in1Color" />
                  <feComposite in="in1Color" in2="in1Mask" operator="in" result="inner1" />

                  {/* inner shadow 2: tight contact line under the top edge */}
                  <feOffset in="SourceAlpha" dx="0" dy="1" result="in2Offset" />
                  <feGaussianBlur in="in2Offset" stdDeviation="1" result="in2Blur" />
                  <feComposite in="SourceAlpha" in2="in2Blur" operator="out" result="in2Mask" />
                  <feFlood floodColor="#5a564e" floodOpacity="0.35" result="in2Color" />
                  <feComposite in="in2Color" in2="in2Mask" operator="in" result="inner2" />

                  {/* inner highlight: the lit wall on the bottom-right inside edge */}
                  <feOffset in="SourceAlpha" dx="-1.5" dy="-1.5" result="in3Offset" />
                  <feGaussianBlur in="in3Offset" stdDeviation="1.5" result="in3Blur" />
                  <feComposite in="SourceAlpha" in2="in3Blur" operator="out" result="in3Mask" />
                  <feFlood floodColor="#ffffff" floodOpacity="0.55" result="in3Color" />
                  <feComposite in="in3Color" in2="in3Mask" operator="in" result="inner3" />

                  {/* light grain, clipped to the letters */}
                  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
                  <feColorMatrix
                    in="noise"
                    type="matrix"
                    values="0 0 0 0 0.42  0 0 0 0 0.40  0 0 0 0 0.36  0 0 0 0.06 0"
                    result="grain"
                  />
                  <feComposite in="grain" in2="SourceAlpha" operator="in" result="grainClipped" />

                  <feMerge>
                    <feMergeNode in="outerWhite" />
                    <feMergeNode in="outerDark" />
                    <feMergeNode in="SourceGraphic" />
                    <feMergeNode in="grainClipped" />
                    <feMergeNode in="inner1" />
                    <feMergeNode in="inner2" />
                    <feMergeNode in="inner3" />
                  </feMerge>
                </filter>
              </defs>
              <text x="500" y="76" textAnchor="middle" className="site-title-text" filter="url(#title-carved)">
                ROMAN EMPIRE
              </text>
            </svg>
            {/* Header option B: engraved rules either side of the subtitle with a
                laurel sprig at each outer end. Desktop and tablet only; the phone
                keeps the plain subtitle it was approved with. */}
            <div className="site-subtitle-row">
              <LaurelSprig className="laurel-sprig laurel-sprig-left" />
              <span className="engraved-rule engraved-rule-left" aria-hidden="true" />
              <p className="site-subtitle">
                <span className="site-subtitle-lead">Establishment</span>{' '}
                <span className="site-subtitle-date">{establishmentLabel(STORY_SPAN.from, STORY_SPAN.to)}</span>
              </p>
              <span className="engraved-rule engraved-rule-right" aria-hidden="true" />
              <LaurelSprig className="laurel-sprig laurel-sprig-right" />
            </div>
          </header>
          <div className="top-bar">
            <button type="button" className="icon-btn" aria-label="About this map" aria-haspopup="dialog" onClick={() => setPanel("info")}>
              <img src={asset("images/i-button.png")} alt="" />
            </button>
            <button type="button" className="icon-btn map-video-button" aria-label="Watch explanatory video" aria-haspopup="dialog" onClick={() => setPanel("video")}>
              <img src={asset("images/timeline/white-button.png")} alt="" />
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5 16 10 6 16.5z" /></svg>
            </button>
            <a className="look-toggle" href={ATLAS_LOOK ? "./" : "?look=atlas"}>{ATLAS_LOOK ? "Modern look" : "Atlas look"}</a>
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
                setHighlight((h) => order === null
                  ? { ...h, dynastyOrder: null, emperor: null, dimEmperor: null }
                  : { ...h, dynastyOrder: order })
              }
            />
          </div>

          <div className="map-stage">
            <div className="map-viewport">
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
                <div className="year-context">{yearContext}</div>
              </div>

              <CitySearch cities={data.cities} year={year} onSelect={city => setCitySearchSelection({ city })}
                onPrefetch={city => { void import("./city3d").then(({ loadCityScene }) => loadCityScene(city.ancient)).catch(() => undefined); }} />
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
                onCityView={setCityView}
                onAqueductYears={setAqueductYears}
                onHoverEvent={mapTip.onHoverEvent}
                onHoverCity={mapTip.onHoverCity}
                onDismissMapTip={mapTip.dismiss}
              />
            </div>

            <section className="landscape-map-details" aria-label="Map background and selected year">
              <h2>Roman Empire</h2>
              {yearContext}
              <div className="landscape-map-details-actions">
                <button type="button" aria-haspopup="dialog" onClick={() => setPanel("info")}>About this map</button>
                <button type="button" aria-haspopup="dialog" onClick={() => setPanel("video")}>Watch explanatory video</button>
              </div>
            </section>

            <EmperorsArea
              stats={yearStats}
              highlight={highlight}
              onEmperor={toggleEmperor}
            />

            <div className="pies" data-collapsed={!statsOpen}>
              <button type="button" className="card-collapse pies-collapse" aria-expanded={statsOpen}
                aria-label={statsOpen ? "Collapse the roads and territory cards" : "Expand the roads and territory cards"}
                title={statsOpen ? "Collapse the roads and territory cards" : "Expand the roads and territory cards"}
                onClick={() => setStatsOpen(open => !open)}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d={statsOpen ? "m12 4-6 6 6 6" : "m8 4 6 6-6 6"} /></svg>
              </button>
              <div className="pies-cards" hidden={!statsOpen}>
              <RoadsPie
                stats={yearStats}
                finalTotal={finalTotals.roadKm}
                highlight={highlight}
                onClass={(cls) => {
                  setHighlight((h) => ({ ...h, roadClass: !h.allRoads && h.roadClass === cls ? null : cls, allRoads: false }));
                }}
                // The donut centre shows everyone: it clears a class selection as well
                // as the all-roads emphasis, so pressing it twice cannot bring the
                // filtered view back.
                onAllRoads={() => setHighlight((h) => ({ ...h, roadClass: null, allRoads: !h.allRoads }))}
              />
              <AreaPie
                area={yearStats.territoryKm2}
                hatchArea={yearStats.territoryHatchKm2}
                finalTotal={finalTotals.areaKm2}
                highlight={highlight}
                onGroup={(g) => {
                  setHighlight((h) => ({ ...h, group: h.group === g ? null : g, emperor: null, dimEmperor: null }));
                }}
              />
              </div>
            </div>

            <SizeLegend />
            <div className="attr">
              © <a href="https://openfreemap.org/">OpenFreeMap</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
              {lateGap.failed && <span role="status"> · AD 117 outline-only fill unavailable</span>}
            </div>

            {mapTip.tip && (
              <VizTooltip x={mapTip.tip.point.x} y={mapTip.tip.point.y}
                mapHover={mapTip.tip.kind === "event" ? { onEnter: mapTip.stay, onLeave: () => mapTip.leave() } : undefined}
                interactive={mapTip.tip.kind === "event" ? { label: "Map events", focusClose: mapTip.tip.mode === "keyboard" } : undefined}>
                {mapTip.tip.kind === "event" ? (
                  <MapEventDetails key={mapTip.tip.key} events={mapTip.tip.events} onClose={() => mapTip.dismiss(true)} />
                ) : <><b>{cityCatalogueName(mapTip.tip.city)}</b><CityCatalogue city={mapTip.tip.city} /></>}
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
              <p>Follow Rome from the late Republic in 105 BC to the empire at Trajan’s death in AD 117. Choose a date on the timeline or use the year arrows. Select a ruler or a chart segment to highlight it, switch map layers on or off, and select places or event pins for details.</p>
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
              <p>The colored shapes are approximate reconstructions, not surveyed ancient borders. The area ring sums the story polygons shown; ruler bars count only shapes attributed to that ruler. The teal Roman Republic category also contains some land without an assigned ruler. Wide hatching marks a province shown from its documented year but with an approximate date or inland limit; close hatching marks uncertainty about direct administration.</p>
              <p>With Polygons off, light grey shows the same dated story footprint without ruler colors. The Ancient World Mapping Center (AWMC) outlines for about 60 BC and AD 117 are separate reference datasets. At AD 117, the additional comparison extent shown with Polygons on is excluded from area and road totals; it carries the land whose acquisition date is not established. A blank area does not prove Rome had no control there.</p>
              <p><a href={asset("data/story-border-method.html")}>Regional border notes and sources</a> · <a href="https://awmc.unc.edu/gis-data/">AWMC GIS data</a> · <a href={comparisonManifest.licenseUrl}>ODbL license</a> · <a href={asset("data/territory-snapshots.v1.json")}>Snapshot data and credits</a>{comparisonManifest.snapshots.map(snapshot => <span key={snapshot.id}> · <a href={asset(`data/${snapshot.outline}`)} download>{snapshot.label} outline data</a></span>)}</p>
              <h3>Roads and aqueducts</h3>
              <p>Roads are an undated composite clipped to the story borders for the chosen date, not the road network in that year. White on the rings shows the difference from the AD 117 total.</p>
              <p>Blue dots mark a selection of aqueducts. Dashed routes are approximate; select a route or dot for its date and sources. <a href={asset(AQUEDUCT_FILE)}>Aqueduct data and credits: AWMC / OSM · ODbL</a>.</p>
              <h3>Cities and terrain</h3>
              <p>City dot sizes use archaeological area estimates from the Oxford Roman Economy Project, not the size of the city in the selected year. Catalogue start dates are not necessarily founding dates. The geographic background uses modern elevation, water and land cover, not a reconstruction of Roman-period shorelines or land use. Neutral ground indicates no displayed land-cover class; colors show only mapped classes such as woodland, grass, farmland, wetland, bare ground and ice. Simulated blocks are not evidence of individual ancient buildings; their density is thinned for readability and is illustrative only. Gold rims mark an editorial selection, not a measurement. The Ephesus and Lepcis Magna landmarks are schematic, based on mapped sites and published evidence. Pilot street lines trace present-day mapped archaeological alignments, not a surveyed dated road network. House layouts, colours, roofs and trees are illustrative. Lepcis shows the approximate site of the earlier west quay, not the later Severan harbour or lighthouse. <a href="https://inslib.kcl.ac.uk/irt2009/introductions/I3_lepcismagna.html">Local limestone</a> is the reference for its pale public monuments. One excavated early house had dressed-stone construction and mudbrick interior walls; the residential colours here are illustrative, not a survey. <a href="https://www.cambridge.org/core/journals/libyan-studies/article/abs/1996-excavations-at-lepcis-magna/67CA97D21EBBD3FDC6C073F06AEAA313">House excavation</a>. <a href="https://www.colosseum.how/3d-model">3D model: Colosseum.how</a> (the AD 80 reconstruction, simplified with the awning omitted). <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen terrain credits</a>.</p>
              <p>Landmark forms: <a href="https://www.oeaw.ac.at/en/news/weltkulturerbe-erhalten-oesterreichische-forscherinnen-starten-restaurierung-der-celsusbibliothek-in-ephesos-1">Austrian Academy of Sciences, Celsus Library</a> · <a href="https://www.ephesus.net/great-theatre/">Great Theatre of Ephesus</a> · <a href="https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.04.0006%3Aentry%3Dleptis-magna">Princeton Encyclopedia, Lepcis Magna</a>. Street references: <a href="https://www.ephesus.net/ephesus-map/">Ephesus site map</a> · <a href="https://www.livius.org/articles/place/lepcis-magna/photos/lepcis-magna-cardo">Lepcis street axes</a> · <a href="https://www.openstreetmap.org/copyright">OpenStreetMap (ODbL)</a>.</p>
            </>}
          </dialog>
        )}
      </div>
      </div>
    </div>
  );
}

function MapEventDetails({ events, onClose }: { events: MapEvent[]; onClose: () => void }) {
  const [selected, setSelected] = useState(events.length - 1);
  const event = events[selected];
  return (
    <>
      <div className="map-event-tip-header">
        <span>{events.length > 1 ? `${events.length} events at this point` : event.yearLabel}</span>
        <button type="button" className="map-event-tip-close" aria-label="Close map events" onClick={onClose}>
          <span aria-hidden="true">×</span>
        </button>
      </div>
      {events.length > 1 && (
        <div className="map-event-picker">
          <select aria-label="Event shown" value={selected} onChange={e => setSelected(Number(e.target.value))}>
            {events.map((entry, index) => <option key={entry.id ?? entry.event} value={index}>{entry.yearLabel}: {entry.event}</option>)}
          </select>
        </div>
      )}
      <div className="map-event-entry">
        {events.length > 1 && <div>{event.yearLabel}</div>}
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

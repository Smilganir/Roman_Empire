import { useEffect, useMemo, useRef, useState } from "react";
import EmpireMap from "../EmpireMap";
import CitySearch from "../CitySearch";
import CityCatalogue, { cityCatalogueName } from "../CityCatalogue";
import { VizTooltip } from "../VizTooltip";
import { useMapTip } from "../useMapTip";
import { applyCorrections } from "../applyCorrections";
import { asset, EMPEROR_COLORS, establishmentLabel, provinceLabel, yearDisplay } from "../constants";
import type { City, Highlight, ProvinceProps } from "../types";
import Timeline from "../Timeline";
import { FALL_EMPEROR_ROWS, FALL_MAP_EVENTS, FALL_TIMELINE_CONFIG, FALL_TIMELINE_ROWS } from "./fallTimeline";
import FallAreaPie from "./FallAreaPie";
import { SizeLegend } from "../Charts";
import "./fall.css";
import {
  FALL_EVENTS,
  FALL_FIRST_YEAR,
  FALL_LAST_YEAR,
  FALL_YEARS,
  fallChapterFor,
} from "./fallData";

const PROVINCE_FILE = "data/provinces.geojson";
const FATE_FILE = "data/rome-fall/province-fate.v1.json";

/** One province of the AD 117 extent, with the period in which it left. */
interface FateEntry {
  name: string;
  fate: string;
  lost: number | null;
  note: string;
  /** From this year the province's control is mixed, so it is hatched. */
  uncertainFrom?: number;
}

interface FatePeriod {
  id: string;
  roman: string;
  label: string;
  chapter: string | null;
}

interface FateFile {
  version: number;
  note: string;
  periods: FatePeriod[];
  provinces: FateEntry[];
}

const EMPTY_ROADS: GeoJSON.FeatureCollection = { type: "FeatureCollection", features: [] };
/** The fall story attributes no conquest polygons, so no ruler bar claims one. */
const FALL_NO_CONQUERORS: ReadonlySet<string> = new Set();

function areaText(km2: number, schematic: boolean): string {
  if (!schematic) return `${Math.round(km2).toLocaleString("en-US")} km²`;
  if (km2 >= 1_000_000) return `≈${(km2 / 1_000_000).toFixed(1)}M km²`;
  if (km2 >= 10_000) return `≈${Math.round(km2 / 1_000)}k km²`;
  return `≈${Math.round(km2 / 100) * 100} km²`;
}

export default function FallApp({ onExit }: { onExit: () => void }) {
  const [geo, setGeo] = useState<GeoJSON.FeatureCollection<GeoJSON.Geometry, { name: string; areaKm2: number }> | null>(null);
  const [fate, setFate] = useState<FateFile | null>(null);
  const [cities, setCities] = useState<City[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [year, setYear] = useState<number>(FALL_FIRST_YEAR);
  const [infoOpen, setInfoOpen] = useState(false);
  const [citySearchSelection, setCitySearchSelection] = useState<{ city: City } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const mapTip = useMapTip();
  const [highlight, setHighlight] = useState<Highlight>({});
  const [arrowFocus, setArrowFocus] = useState<{ year: number } | null>(null);

  useEffect(() => {
    if (infoOpen && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [infoOpen]);

  useEffect(() => {
    const apply = () => {
      const desktop = window.innerWidth > 900;
      const scale = desktop ? Math.min(1, Math.max(0.45, (window.innerWidth - 16) / 1400)) : 1;
      document.documentElement.style.setProperty("--dash-scale", String(scale));
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  useEffect(() => {
    const request = new AbortController();
    Promise.all([
      fetch(asset(PROVINCE_FILE), { signal: request.signal }).then((response) => {
        if (!response.ok) throw new Error("The province outlines could not load.");
        return response.json();
      }),
      fetch(asset(FATE_FILE), { signal: request.signal }).then((response) => {
        if (!response.ok) throw new Error("The province dates could not load.");
        return response.json();
      }),
      fetch(asset("data/cities.json"), { signal: request.signal }).then((response) => {
        if (!response.ok) throw new Error("The city catalogue could not load.");
        return response.json();
      }),
    ])
      .then(([provinceFile, fateFile, cityList]) => {
        if (request.signal.aborted) return;
        setGeo(provinceFile as GeoJSON.FeatureCollection<GeoJSON.Geometry, { name: string; areaKm2: number }>);
        setFate(fateFile as FateFile);
        const patched = applyCorrections({
          provinces: { type: "FeatureCollection", features: [] } as never,
          roads: EMPTY_ROADS as never,
          cities: cityList as City[],
          emperors: [],
          events: [],
          timeline: [],
          stats: { provinceAreasKm2: {}, conquestAreasKm2: {}, roadKm: {}, roadKmTotal: 0 },
          stepperYears: [],
          storyCheckpoints: {},
          storyStatusNotes: [],
        });
        setCities(patched.cities);
      })
      .catch((reason: Error) => {
        if (!request.signal.aborted) setError(reason.message);
      });
    return () => request.abort();
  }, []);

  /** Each province keeps the outline the rise story drew and takes its colour
   *  from the period in which it left; it leaves the map in that period's year. */
  const provinces = useMemo(() => {
    if (!geo || !fate) return null;
    const byName = new Map(fate.provinces.map((entry) => [entry.name, entry]));
    const periodLabel = new Map(fate.periods.map((period) => [period.id, period.label]));
    const features = geo.features.map((feature) => {
      const name = feature.properties.name;
      const entry = byName.get(name);
      const provinceProps: ProvinceProps = {
        name,
        established: null,
        cleanYear: FALL_FIRST_YEAR,
        emperor: entry ? periodLabel.get(entry.fate) ?? null : null,
        eventTitle: null,
        group: "Empire",
        areaKm2: feature.properties.areaKm2,
        displayLabel: provinceLabel(name),
        sourceScope: "rome-fall",
        territoryVisibleUntil: entry?.lost ?? undefined,
        controlUncertainFrom: entry?.uncertainFrom,
      };
      return { type: "Feature" as const, geometry: feature.geometry, properties: provinceProps };
    });
    return { type: "FeatureCollection" as const, features };
  }, [geo, fate]);

  const events = FALL_MAP_EVENTS;

  const chapter = fallChapterFor(year);

  /** The whole extent at 117, the donut's full ring. */
  const total117 = useMemo(
    () => (geo ? geo.features.reduce((sum, feature) => sum + feature.properties.areaKm2, 0) : 0),
    [geo],
  );

  /** What is still shown this year, and how much of it belongs to each period. */
  const visibleAreas = useMemo(() => {
    if (!provinces || !fate) {
      return { total: 0, uncertain: 0, rows: [] as { label: string; roman: string; color: string; areaKm2: number }[] };
    }
    const byPeriod = new Map<string, number>();
    let total = 0;
    let uncertain = 0;
    for (const feature of provinces.features) {
      const props = feature.properties;
      const until = props.territoryVisibleUntil;
      if (props.cleanYear == null || !(props.cleanYear <= year && (until === undefined || year < until))) continue;
      total += props.areaKm2;
      // Mixed control is its own line: it is shown, but kept out of the sure subtotal.
      if (props.controlUncertainFrom != null && year >= props.controlUncertainFrom) {
        uncertain += props.areaKm2;
        continue;
      }
      const label = props.emperor ?? "";
      byPeriod.set(label, (byPeriod.get(label) ?? 0) + props.areaKm2);
    }
    const rows = fate.periods
      .map((period) => ({
        label: period.label,
        roman: period.roman,
        color: EMPEROR_COLORS[period.label] ?? "#a0a18f",
        areaKm2: byPeriod.get(period.label) ?? 0,
      }))
      .filter((row) => row.areaKm2 > 0);
    return { total, uncertain, rows };
  }, [provinces, fate, year]);

  const eventTitle = useMemo(() => {
    const past = [...FALL_EVENTS].filter((event) => event.year <= year).sort((a, b) => b.year - a.year);
    if (!past.length) return "";
    const exact = past.filter((event) => event.year === year);
    const pick = exact.length ? exact : [past[0]];
    return pick.map((event) => `${event.label}: ${event.text}`).join(" ");
  }, [year]);

  const stepperYears = FALL_YEARS;

  function chooseYear(next: number, fromArrow = false) {
    if (fromArrow) setArrowFocus({ year: next });
    mapTip.dismiss();
    setYear(next);
  }

  // The rise story's interaction: a click selects an emperor and dims the rest,
  // a second click on the same one clears the selection.
  function toggleEmperor(name: string) {
    setHighlight((h) => h.emperor === name
      ? { ...h, emperor: null, dimEmperor: null, dynastyOrder: null }
      : { ...h, emperor: name, dimEmperor: name, dynastyOrder: null });
  }

  if (error) return <div className="app-shell">{error}</div>;
  if (!provinces || !cities) return <div className="app-shell">Loading the fall of Rome…</div>;

  return (
    <div className="app-shell">
      <div className="dash-fit">
        <div className="dash">
          <img className="dash-bg" src={asset("images/frame-background-fall.png")} alt="" />
          <div className="dash-inner">
            <header className="site-header">
              <h1 className="site-title">Roman Empire</h1>
              <p className="site-subtitle">The fall of Rome · {establishmentLabel(FALL_FIRST_YEAR, FALL_LAST_YEAR)}</p>
            </header>
            <div className="top-bar">
              <button type="button" className="icon-btn" aria-label="About this map" aria-haspopup="dialog" onClick={() => setInfoOpen(true)}>
                <img src={asset("images/i-button.png")} alt="" />
              </button>
              <button type="button" className="fall-story-switch fall-switch-top" onClick={onExit}>
                Rise, 79 BC – AD 117
              </button>
            </div>

            <div className="timeline-wrap">
              <Timeline
                config={FALL_TIMELINE_CONFIG}
                year={year}
                arrowFocus={arrowFocus}
                emperors={FALL_EMPEROR_ROWS}
                timeline={FALL_TIMELINE_ROWS}
                mapEvents={events}
                mappedConquerors={FALL_NO_CONQUERORS}
                stepperYears={stepperYears}
                highlight={highlight}
                onYear={chooseYear}
                onEmperor={toggleEmperor}
                onDynasty={(order) =>
                  setHighlight((h) => order === null
                    ? { ...h, dynastyOrder: null, emperor: null, dimEmperor: null }
                    : { ...h, dynastyOrder: order, emperor: null, dimEmperor: null })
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
                        const index = stepperYears.indexOf(year);
                        const previous = index > 0 ? stepperYears[index - 1] : stepperYears.filter((value) => value < year).pop();
                        if (previous != null) chooseYear(previous);
                      }}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
                    </button>
                    <div className="year-label" aria-live="polite" aria-atomic="true">{yearDisplay(year)}</div>
                    <button
                      type="button"
                      className="year-nav-arrow year-nav-next"
                      aria-label="Next year"
                      disabled={year >= FALL_LAST_YEAR}
                      onClick={() => {
                        const index = stepperYears.indexOf(year);
                        const next = index >= 0 && index < stepperYears.length - 1
                          ? stepperYears[index + 1]
                          : stepperYears.find((value) => value > year);
                        if (next != null) chooseYear(next);
                      }}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                    </button>
                  </div>
                  <div className="year-context">
                    <div className="fall-chapter-note" style={{ color: "#7c332c" }}>
                      {chapter.roman} {chapter.lines.join(" · ")}
                    </div>
                    <div className="event-title">{eventTitle}</div>
                  </div>
                </div>

                <CitySearch cities={cities} year={year} onSelect={(city) => setCitySearchSelection({ city })} />
                <EmpireMap
                  provinces={provinces}
                  lateGap={null}
                  roads={EMPTY_ROADS}
                  cities={cities}
                  events={events}
                  year={year}
                  highlight={highlight}
                  empGroup="None"
                  citySearchSelection={citySearchSelection}
                  onDatedScene={() => {}}
                  onAqueductYears={() => {}}
                  onHoverEvent={mapTip.onHoverEvent}
                  onHoverCity={mapTip.onHoverCity}
                  onDismissMapTip={mapTip.dismiss}
                />
              </div>

              <div className="fall-stage-card" data-road-filter>
                <h3>Held, by period lost</h3>
                <div className="fall-area">{areaText(visibleAreas.total, true)}</div>
                {visibleAreas.rows.map((row) => (
                  <button
                    type="button"
                    className="fall-region-row"
                    key={row.label}
                    aria-pressed={highlight.dimEmperor === row.label}
                    onClick={() => setHighlight((h) => ({ ...h, dimEmperor: h.dimEmperor === row.label ? null : row.label, emperor: null }))}
                  >
                    <span className="fall-swatch" style={{ background: row.color }} />
                    <span style={{ flex: 1 }}>{row.roman ? `${row.roman} ${row.label}` : row.label}</span>
                    <span>{areaText(row.areaKm2, true).replace(" km²", "")}</span>
                  </button>
                ))}
                {visibleAreas.uncertain > 0 && (
                  <div className="fall-region-row fall-region-uncertain">
                    <span className="fall-swatch fall-swatch-hatch" />
                    <span style={{ flex: 1 }}>+ Control uncertain (Belgica, from 461)</span>
                    <span>{areaText(visibleAreas.uncertain, true).replace(" km²", "")}</span>
                  </div>
                )}
                <div className="fall-note">
                  A province drops off the map in the year it left the empire. Nothing was lost in 284–376.
                  Dense hatching is mixed control: northern Gaul came loose from the central government in 461
                  and is counted apart. Outlines are approximate; the dates are the documented ones.
                </div>
              </div>

              <div className="pies fall-pies">
                <div className="pies-cards">
                  <FallAreaPie
                    rows={visibleAreas.rows}
                    uncertain={visibleAreas.uncertain}
                    total={visibleAreas.total}
                    finalTotal={total117}
                    selected={highlight.dimEmperor ?? null}
                    onRow={(label) => setHighlight((h) => ({ ...h, dimEmperor: label, emperor: null }))}
                  />
                </div>
              </div>

              <div className="fall-size-legend"><SizeLegend /></div>

              <div className="attr">
                © <a href="https://openfreemap.org/">OpenFreeMap</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
              </div>

              {mapTip.tip && (
                <VizTooltip x={mapTip.tip.point.x} y={mapTip.tip.point.y}
                  mapHover={mapTip.tip.kind === "event" ? { onEnter: mapTip.stay, onLeave: () => mapTip.leave() } : undefined}
                  interactive={mapTip.tip.kind === "event" ? { label: "Map events", focusClose: mapTip.tip.mode === "keyboard" } : undefined}>
                  {mapTip.tip.kind === "event" ? (
                    <div className="map-event-entry">
                      <div>{mapTip.tip.events[0]?.yearLabel}</div>
                      <b>{mapTip.tip.events[0]?.event}</b>
                      {mapTip.tip.events[0]?.locationNote && <div className="map-event-location">{mapTip.tip.events[0].locationNote}</div>}
                    </div>
                  ) : <><b>{cityCatalogueName(mapTip.tip.city)}</b><CityCatalogue city={mapTip.tip.city} /></>}
                </VizTooltip>
              )}
            </div>

            <div className="footer">
              <span>
                <b>Data:</b> Ancient World Mapping Center (ODbL), OpenStreetMap (ODbL), Oxford Roman Economy Project
              </span>
              <span className="footer-sep">|</span>
              <span>
                <b>Images:</b> Wikimedia Commons (<a href={asset("images/busts-fall/credits.html")} target="_blank" rel="noreferrer">portrait credits</a>)
              </span>
              <span className="footer-sep">|</span>
              <span>
                <b>Design:</b> Nir Smilga
              </span>
              <button type="button" className="fall-story-switch fall-switch-foot" onClick={onExit}>
                Rise, 79 BC – AD 117
              </button>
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

          {infoOpen && (
            <dialog ref={dialog} className="about-map-dialog" aria-labelledby="fall-dialog-title" onClose={() => setInfoOpen(false)}>
              <header>
                <h2 id="fall-dialog-title">Rome, AD 117–476</h2>
                <button type="button" className="icon-btn" aria-label="Close" onClick={() => dialog.current?.close()}>
                  <img src={asset("images/x-button.png")} alt="" />
                </button>
              </header>
              <p>
                The second story line: what happened to the empire after Trajan. Choose a year on the timeline or use
                the year arrows. Five chapters run from the High Empire to the end of the Western empire in 476; the
                Eastern empire is still standing at the end.
              </p>
              <h3>Borders, colour and area</h3>
              <p>
                The map draws the provinces of the AD 117 extent, built from the published Ancient World Mapping
                Center outlines and documented provincial boundaries. Each province is coloured by the period in
                which it was lost, and it drops off the map in the year it left the empire: Mesopotamia given up by
                Hadrian in 118, Dacia abandoned in 271, Britain in 410, the African provinces between 435 and 439,
                Spain by 472, Gaul between 406 and 475, Pannonia to the Huns in the 430s and 440s, and Italy with the
                Western empire in 476. Nothing was lost in 284-376: that chapter restores rather than loses. The
                outlines are a reconstruction, not a survey, so every area is printed as approximate.
              </p>
              <h3>Mixed control</h3>
              <p>
                One province is hatched rather than coloured: Belgica. Northern Gaul came loose from the central
                Roman government in 461, with the Salian Franks holding the north from Tournai while Aegidius and
                then Syagrius held a Roman enclave at Soissons until 486. The province is therefore neither surely
                Roman nor surely lost, so from 461 it is drawn with dense hatching and its area is counted apart
                from the sure subtotal in the card and the donut. The same hatching marks uncertain territory in
                the first story.
              </p>
              <h3>What is not shown</h3>
              <p>
                The successor kingdoms inside the Western provinces are not drawn as territory: the map shows what
                the empire still held, not who held it next. Where a province went piecemeal the year is the
                conventional end of Roman rule there, not a single treaty. The Agri Decumates east of the Rhine were
                gone about 260 but sit inside Germania Superior, which is shown until the Rhine frontier broke in 406.
                Northern Gaul stayed Roman under Syagrius until 486 and Dalmatia under Julius Nepos until 480, both
                after this story ends, so both are shown as still Roman in 476. Area totals are computed from the
                drawn outlines, so they are as approximate as the outlines.
              </p>
              <h3>Portraits</h3>
              <p>
                Each emperor on the timeline has a portrait: a photograph of a surviving bust where one exists, and
                where none does, the emperor's portrait from his own coins. A coin is a contemporary image but it is
                not a sculpture, and the timeline never presents one as a bust: the portrait credits list every file,
                its photographer and its licence, and mark which emperors are shown from coins.
                <a href={asset("images/busts-fall/credits.html")}>Portrait credits and licences</a>.
              </p>
              <h3>Reigns</h3>
              <p>
                Every emperor from Hadrian to Zeno is on the timeline with his reign years, coloured by period. After
                395 the Western emperors sit on the upper half of the reign track and the Eastern emperors below it.
                Co-emperors and short usurpations overlap; a one-year bar is a reign of months.
              </p>
              <p>
                <a href={asset("data/rome-fall/province-fate.v1.json")} download>Province dates</a> ·
                {" "}<a href={asset("data/provinces.geojson")} download>Province outlines</a> ·
                {" "}<a href="https://awmc.unc.edu/gis-data/">AWMC GIS data</a> ·
                {" "}<a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL license</a>
              </p>
            </dialog>
          )}
        </div>
      </div>
    </div>
  );
}

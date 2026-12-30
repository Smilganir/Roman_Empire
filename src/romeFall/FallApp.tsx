import { useEffect, useMemo, useRef, useState } from "react";
import EmpireMap from "../EmpireMap";
import CitySearch from "../CitySearch";
import CityCatalogue, { cityCatalogueName } from "../CityCatalogue";
import { VizTooltip } from "../VizTooltip";
import { useMapTip } from "../useMapTip";
import { applyCorrections } from "../applyCorrections";
import { asset, establishmentLabel, yearDisplay } from "../constants";
import type { City, Highlight, ProvinceProps } from "../types";
import Timeline from "../Timeline";
import { FALL_EMPEROR_ROWS, FALL_MAP_EVENTS, FALL_TIMELINE_CONFIG, FALL_TIMELINE_ROWS } from "./fallTimeline";
import FallAreaPie, { type FallRegion } from "./FallAreaPie";
import { SizeLegend } from "../Charts";
import "./fall.css";
import {
  FALL_EVENTS,
  FALL_FIRST_YEAR,
  FALL_LAST_YEAR,
  FALL_YEARS,
  fallChapterFor,
  fallStageFor,
} from "./fallData";

const STAGE_FILE = "data/rome-fall/fall-territory.v1.geojson";
const ERA_COLORS: Record<string, string> = {
  Empire: "#9a6a5c",
  West: "#a9766a",
  East: "#6f7f9a",
};

interface StageProps {
  stageYear: number;
  stageKey: string;
  region: "empire" | "west" | "east";
  name: string;
  kind: "sourced" | "schematic";
  note: string;
  areaKm2: number;
}

const EMPTY_ROADS: GeoJSON.FeatureCollection = { type: "FeatureCollection", features: [] };
/** The fall story attributes no conquest polygons, so no ruler bar claims one. */
const FALL_NO_CONQUERORS: ReadonlySet<string> = new Set();
/** The published AD 117 outline: the fall's reference area, as the rise uses AD 117. */
const FALL_117_KM2 = 4_881_193;

/** The stage's own key (empire/west/east) drives its era colour; the display
 *  region in the data file is capitalised, so the key is what we key on. */
function stageEmperor(stageKey: string): string {
  const key = stageKey.toLowerCase();
  return key === "west" ? "West" : key === "east" ? "East" : "Empire";
}

/** Each stage polygon stays on the map until its own successor begins. 395 has
 *  two parts with different successors, so the span is keyed by year and region
 *  rather than by position in the list. */
const STAGE_UNTIL: Record<string, number | undefined> = {
  "117:empire": 118,
  "118:empire": 165,
  "165:empire": 300,
  "300:empire": 395,
  "395:west": 410,
  "395:east": 476,
  "410:west": 439,
  "439:west": 476,
  "476:east": undefined,
};

/** A published outline is printed exactly; a schematic one is rounded, because
 *  the cut line is drawn by hand and the last digits mean nothing. */
function areaText(km2: number, schematic: boolean): string {
  if (!schematic) return `${Math.round(km2).toLocaleString("en-US")} km²`;
  if (km2 >= 1_000_000) return `≈${(km2 / 1_000_000).toFixed(1)}M km²`;
  if (km2 >= 10_000) return `≈${Math.round(km2 / 1_000)}k km²`;
  return `≈${Math.round(km2 / 100) * 100} km²`;
}

function stageUntil(year: number, region: string): number | undefined {
  return STAGE_UNTIL[`${year}:${region}`];
}

export default function FallApp({ onExit }: { onExit: () => void }) {
  const [stages, setStages] = useState<GeoJSON.FeatureCollection<GeoJSON.Geometry, StageProps> | null>(null);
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
      fetch(asset(STAGE_FILE), { signal: request.signal }).then((response) => {
        if (!response.ok) throw new Error("The territory stages could not load.");
        return response.json();
      }),
      fetch(asset("data/cities.json"), { signal: request.signal }).then((response) => {
        if (!response.ok) throw new Error("The city catalogue could not load.");
        return response.json();
      }),
    ])
      .then(([stageFile, cityList]) => {
        if (request.signal.aborted) return;
        setStages(stageFile as GeoJSON.FeatureCollection<GeoJSON.Geometry, StageProps>);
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

  const provinces = useMemo(() => {
    if (!stages) return null;
    const features = stages.features.map((feature) => {
      const props = feature.properties;
      const emperor = stageEmperor(props.stageKey);
      const provinceProps: ProvinceProps = {
        name: "",
        established: null,
        cleanYear: props.stageYear,
        emperor,
        eventTitle: null,
        group: "Empire",
        areaKm2: props.areaKm2,
        displayLabel: "",
        sourceScope: "rome-fall",
        territoryVisibleUntil: stageUntil(props.stageYear, props.stageKey),
      };
      return { type: "Feature" as const, geometry: feature.geometry, properties: provinceProps };
    });
    return { type: "FeatureCollection" as const, features };
  }, [stages]);

  const events = FALL_MAP_EVENTS;

  const stage = fallStageFor(year);
  const chapter = fallChapterFor(year);

  const visibleAreas = useMemo(() => {
    if (!stages) return { total: 0, regions: [] as { region: string; areaKm2: number }[] };
    const byRegion = new Map<string, number>();
    let total = 0;
    for (const feature of stages.features) {
      const props = feature.properties;
      const until = stageUntil(props.stageYear, props.stageKey);
      if (!(props.stageYear <= year && (until === undefined || year < until))) continue;
      total += props.areaKm2;
      const key = props.stageKey.toLowerCase();
      byRegion.set(key, (byRegion.get(key) ?? 0) + props.areaKm2);
    }
    const order = ["empire", "west", "east"];
    const regions = [...byRegion.entries()]
      .sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
      .map(([region, areaKm2]) => ({ region, areaKm2 }));
    return { total, regions };
  }, [stages, year]);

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
                <h3>{stage.label} · {stage.name}</h3>
                <div className="fall-area">{areaText(visibleAreas.total, stage.kind !== "sourced")}</div>
                {visibleAreas.regions.map((entry) => (
                  <div className="fall-region-row" key={entry.region}>
                    <span className="fall-swatch" style={{ background: ERA_COLORS[entry.region === "west" ? "West" : entry.region === "east" ? "East" : "Empire"] }} />
                    <span style={{ flex: 1, textTransform: "capitalize" }}>{entry.region === "empire" ? "empire" : entry.region}</span>
                    <span>{stage.kind === "sourced" ? Math.round(entry.areaKm2).toLocaleString("en-US") : areaText(entry.areaKm2, true).replace(" km²", "")}</span>
                  </div>
                ))}
                <div className="fall-note">
                  {stage.kind === "sourced" ? "Sourced outline" : "Schematic outline"} · {stage.note}
                </div>
              </div>

              <div className="pies fall-pies">
                <div className="pies-cards">
                  <FallAreaPie
                    regions={visibleAreas.regions}
                    total={visibleAreas.total}
                    finalTotal={FALL_117_KM2}
                    selected={(highlight.dimEmperor as FallRegion) ?? null}
                    onRegion={(region) => setHighlight((h) => ({ ...h, dimEmperor: region, emperor: null }))}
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
              <h3>Borders and area</h3>
              <p>
                The AD 117 and AD 200 outlines are the published Ancient World Mapping Center extents, the same data
                as the first story. One stage comes straight from them: 117, with the eastern provinces Trajan added.
                Everything after it is those outlines cut along documented boundaries - the Euphrates frontier Hadrian
                fell back to in 118, the Antonine frontier in Britain given up about 162, Dacia abandoned north of the
                Danube, the Agri Decumates, the 395 division between West and East, and the African provinces lost to
                the Vandals by 439. Those cuts are schematic and drawn by hand, not surveyed, so a schematic stage's
                area is printed as approximate; only 117 is a published outline and printed exactly. Each stage says
                which it is. Between the stages the empire lost
                territory piece by piece, and the events layer carries those dates.
              </p>
              <h3>What is not shown</h3>
              <p>
                The successor kingdoms inside the Western provinces are not drawn as territory: the map shows what
                the empire still held, not who held it next. Britain drops out at 410 and the African provinces at
                439, both by hand along the island and the Tripolitanian boundary. Area totals are computed from the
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
                <a href={asset("data/rome-fall/fall-territory.v1.geojson")} download>Territory stage data</a> ·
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

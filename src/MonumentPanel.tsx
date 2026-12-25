import { useState } from "react";
import type { CityScene } from "./city3d";
import { CITY_MONUMENTS, CITY_MONUMENT_NAMES, POMPEII_ERUPTION_YEAR, showMonumentAtYear } from "./cityMonuments";
import { yearDisplay } from "./constants";

const pompeiiEruption = "https://pompeiisites.org/wp-content/uploads/REGIO-V-EXCAVATIONS-ENG.pdf";

export default function MonumentPanel({ scene, year, onZoom }: { scene: CityScene; year: number; onZoom: (id: string) => void }) {
  const monuments = CITY_MONUMENTS[scene.name];
  const [selected, setSelected] = useState<string | null>(null);
  const detail = monuments.find(entry => entry.id === selected);
  const yearIsAfterEruption = scene.name === "Pompeii" && year >= POMPEII_ERUPTION_YEAR;
  const visibleCount = monuments.filter(entry => showMonumentAtYear(scene.name, entry.from, year)).length;
  const cityTitle = CITY_MONUMENT_NAMES[scene.name];
  return (
    <aside className="city3d-key monument-hud" aria-label={`${cityTitle}, 3D city and sources`} data-dated-city={scene.name}>
      <div className="city3d-key-heading">
        <strong>{cityTitle}</strong>
        <span className="monument-year">{yearDisplay(year)}</span>
      </div>
      <p className="monument-caption">
        {yearIsAfterEruption ? <>Buildings hidden from the <a href={pompeiiEruption} target="_blank" rel="noreferrer">AD 79 eruption</a>.</> :
          <>Illustrative massing · {visibleCount} of {monuments.length} shown</>}
      </p>
      <div className="monument-pills" aria-label="Monument dates">
        {monuments.map(entry => {
          const status = yearIsAfterEruption ? "after" : showMonumentAtYear(scene.name, entry.from, year) ? "shown" : "future";
          return <button type="button" key={entry.id} aria-expanded={detail === entry} aria-controls="monument-date-note"
            data-monument={entry.id} data-status={status} onClick={() => setSelected(detail === entry ? null : entry.id)}>
            <span>{entry.title}</span><small>{entry.dateLabel}</small>
            {status !== "shown" && <span className="sr-only">{status === "future" ? "Not yet shown" : "Hidden after the eruption"}</span>}
          </button>;
        })}
      </div>
      <div id="monument-date-note" hidden={!detail}>
        {detail && <div className="monument-date-note">
          <div className="monument-note-heading"><b>{detail.title} · {detail.dateLabel}</b><button type="button" onClick={() => setSelected(null)} aria-label="Close monument date note">×</button></div>
          {year < detail.from && <p><b>Not yet shown in {yearDisplay(year)}.</b></p>}
          <p>{detail.dateNote}</p>
          <div className="monument-note-assets">
            <p><a href={detail.source} target="_blank" rel="noreferrer">Date source</a>
              {detail.mass && <> · <a href={detail.mass.locationSource} target="_blank" rel="noreferrer">Location source</a></>}</p>
            {showMonumentAtYear(scene.name, detail.from, year) && <button type="button" onClick={() => { onZoom(detail.id); setSelected(null); }}>Zoom to monument</button>}
          </div>
        </div>}
      </div>
      <details>
        <summary>Map key, limits and credits</summary>
        <div className="monument-method">
          <p>Monuments appear at their listed openings, dedications or approximate building phases. If a source gives a range, its later end is used when possible. This is not a day-by-day reconstruction.</p>
          <p>Clay: dated monuments, some on mapped outlines, others on schematic site plans. Light tan: mapped but undated building outlines. Darker brown: simulated city blocks. Heights and most shapes are approximate. Unscheduled landmarks are omitted here; walls and the city edge are fixed context, not dated to the selected year.</p>
          {scene.name === "Roma" && <p>Rome's illustrative outline uses the later Aurelian circuit, not the boundary of the city in the selected year.</p>}
          {scene.name === "Pompeii" && <p>From AD 79 the standing-city massing is hidden. This follows the main map’s annual rule that a city is no longer shown in the year it ends. The 3D scene can still be opened from the city picker to inspect earlier dates.</p>}
          <p>Water, hill shading and greenery use the modern basemap. Nearby scenes, unless they have their own dated monuments, are illustrative fixed views.</p>
          <p className="city3d-credit">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors (ODbL)</a> · OpenFreeMap · OpenMapTiles · <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noreferrer">Mapzen relief sources</a></p>
        </div>
      </details>
    </aside>
  );
}

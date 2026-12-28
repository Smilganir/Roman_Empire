import { cityStartLabel } from "./constants";
import type { City } from "./types";

export function cityCatalogueName(city: City) {
  return city.displayName ?? city.ancient;
}

export function CityCatalogueMobile({ city }: { city: City }) {
  const modern = [city.modern, city.country].filter(Boolean).join(", ");
  return <div className="city-catalogue-mobile">
    <details>
      <summary>City details</summary>
      <CityCatalogue city={city} />
    </details>
    <div className="city-catalogue-teaser">
      {modern && <div>{modern}</div>}
      <div>{city.startDateLabel ?? "Oxford catalogue start"}: <b>{cityStartLabel(city.startDate) || "Not dated"}</b></div>
    </div>
  </div>;
}

export default function CityCatalogue({ city }: { city: City }) {
  return <div className="city-catalogue">
    <div><span className="muted">Catalogue region: </span><b>{city.province || "Not recorded"}</b></div>
    <div><span className="muted">Archaeological area estimate: </span><b>{city.area == null ? "Not recorded" : `${city.area.toFixed(2)} km²`}</b></div>
    <div><span className="muted">{city.startDateLabel ?? "Oxford catalogue start"}: </span><b>{cityStartLabel(city.startDate) || "Not dated"}</b></div>
    {city.endDate != null && <div><span className="muted">Oxford catalogue end: </span><b>{cityStartLabel(city.endDate)}</b></div>}
    {city.ruinFrom != null && <div><span className="muted">Ruins from: </span><b>{cityStartLabel(city.ruinFrom)}</b> <span className="muted">(destroyed; the site stays on the map as ruins)</span></div>}
    <div className="muted city-catalogue-caveat">{city.startDateLabel ? "The start date is the earliest documented origin from the cited source; area is not measured for the selected year." : "Catalogue dates are not necessarily founding dates; area is not measured for the selected year."}</div>
    {city.historyNote && <div className="city-history-note">{city.historyNote}</div>}
    <div><span className="muted">Modern Toponym: </span><b>{city.modern || "Not recorded"}</b></div>
    <div><span className="muted">Modern Country: </span><b>{city.country || "Not recorded"}</b></div>
  </div>;
}

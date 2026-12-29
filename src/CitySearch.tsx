import { useMemo, useRef, useState } from "react";
import { cityStartLabel, yearDisplay } from "./constants";
import { isMappedCity } from "./EmpireMap";
import type { City } from "./types";

function fold(s: string) {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("en")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function unavailable(city: City, year: number) {
  if (city.startDate != null && year < city.startDate) return `On this map from ${cityStartLabel(city.startDate)}`;
  if (city.endDate != null && year >= city.endDate) return `Not plotted from ${cityStartLabel(city.endDate)}`;
  return city.startDate == null ? "No map date recorded" : "No plotted location";
}

export default function CitySearch({ cities, year, onSelect, onPrefetch }: { cities: City[]; year: number; onSelect: (city: City) => void; onPrefetch?: (city: City) => void }) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const query = fold(value);
  const index = useMemo(() => cities.flatMap((city, i) => city.ancient ? [{ city, i,
    title: city.displayName || city.ancient,
    terms: [city.ancient, city.displayName, city.modern].filter((name): name is string => !!name).map(fold),
  }] : []), [cities]);
  const matches = useMemo(() => query ? index.flatMap(row => {
    const rank = row.terms.some(t => t === query) ? 0 : row.terms.some(t => t.startsWith(query)) ? 1 :
      row.terms.some(t => t.includes(query)) ? 2 : -1;
    return rank < 0 ? [] : [{ ...row, rank, active: isMappedCity(row.city, year) }];
  }).sort((a, b) => a.rank - b.rank || Number(b.active) - Number(a.active) || a.title.localeCompare(b.title)) : [], [index, query, year]);
  const showing = open && !!query;
  const pick = (city: City) => {
    if (!isMappedCity(city, year)) return;
    setValue("");
    setOpen(false);
    onSelect(city);
  };
  return <div className="city-search" role="search" aria-label="Cities on the map"
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        event.stopPropagation();
        input.current?.focus();
        setOpen(false);
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const items = [...(list.current?.querySelectorAll<HTMLButtonElement>("button:enabled") ?? [])];
      if (!items.length) return;
      const current = items.indexOf(document.activeElement as HTMLButtonElement);
      if (current < 0 && event.key === "ArrowUp") return;
      event.preventDefault();
      if (current === 0 && event.key === "ArrowUp") input.current?.focus();
      else items[Math.min(items.length - 1, current + (event.key === "ArrowDown" ? 1 : -1))]?.focus();
    }}>
    <div className="city-search-field">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.75"/><path d="m15 15 4.5 4.5"/></svg>
      <input ref={input} type="search" aria-label="Search cities" placeholder="Search cities" autoComplete="off"
        aria-controls={showing ? "city-search-results" : undefined} value={value}
        onChange={event => { setValue(event.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)} onKeyDown={event => {
          if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
          const active = matches.filter(row => row.active);
          if (active.length === 1) { event.preventDefault(); pick(active[0].city); }
          else if (active.length > 1) { event.preventDefault(); list.current?.querySelector<HTMLButtonElement>("button:enabled")?.focus(); }
        }} />
    </div>
    {showing && <div className="city-search-results" id="city-search-results">
      <p className="city-search-status" role="status">{matches.length ? `${matches.length} ${matches.length === 1 ? "match" : "matches"} · ${yearDisplay(year)}` : "No matching cities"}</p>
      {!!matches.length && <ul ref={list} aria-label="Matching cities">
        {matches.map(({ city, title, active, i }) => <li key={i}>
          <button type="button" disabled={!active} onPointerDown={() => onPrefetch?.(city)} onClick={() => pick(city)}>
            <span>{title}</span>
            {city.modern && fold(title) !== fold(city.modern) && <small>{city.modern}</small>}
            {!active && <small className="city-search-unavailable">{unavailable(city, year)}</small>}
          </button>
        </li>)}
      </ul>}
    </div>}
  </div>;
}

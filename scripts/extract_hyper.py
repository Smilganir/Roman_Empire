#!/usr/bin/env python3
"""Extract the Tableau Hyper extract into static JSON/GeoJSON for the React app.

Reads Data/Extracts/federated_1r793t00yvgvnk11ep33u0.hyper from the unpacked
.twbx (or a path passed as argv[1]) and writes files under public/data/.
Does not correct or reinterpret the source data.
"""

from __future__ import annotations

import json
import math
import sys
from pathlib import Path

from shapely import wkt
from shapely.geometry import mapping
from shapely import transform as shapely_transform
from tableauhyperapi import Connection, HyperProcess, Telemetry

try:
    from pyproj import Geod
except ImportError:  # pragma: no cover
    Geod = None

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_HYPER = Path(
    "/tmp/roman_empire_twbx/Data/Extracts/federated_1r793t00yvgvnk11ep33u0.hyper"
)
OUT = ROOT / "public" / "data"

GEO_TABLE = '"Extract"."roman-empire_826.geojson_81494200744445319616CB212CF5E138"'
ATTR_TABLE = '"Extract"."a table of roman provinces and _8A24267D94DA41CB95FD31396731270E"'

EMPIRE = {
    "Augustus",
    "Caligula",
    "Claudius",
    "Domitian",
    "Julius Caesar",
    "Nero",
    "Nerva",
    "Tiberius",
    "Titus",
    "Trajan",
    "Vespasian",
}
REPUBLIC = {"Pompey the Great", "Rome"}


def dump(path: Path, obj) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"wrote {path.relative_to(ROOT)} ({path.stat().st_size} bytes)")


def geom_from_wkt(text: str | None):
    if not text:
        return None
    try:
        g = wkt.loads(text)
    except Exception:
        return None
    if g.is_empty:
        return None
    return g


def area_km2(geom) -> float:
    if geom is None:
        return 0.0
    if Geod is not None:
        geod = Geod(ellps="WGS84")
        area, _ = geod.geometry_area_perimeter(geom)
        return abs(area) / 1_000_000.0
    # fallback: equirectangular
    lat = geom.centroid.y
    return abs(geom.area) * (111.32**2) * math.cos(math.radians(lat))


def length_km(geom) -> float:
    if geom is None:
        return 0.0
    if Geod is not None:
        geod = Geod(ellps="WGS84")
        return geod.geometry_length(geom) / 1000.0
    lat = geom.centroid.y
    return geom.length * 111.32 * math.cos(math.radians(lat))


def round_coords(geom, ndigits=5):
    def _r(coords):
        return coords.round(ndigits)

    return shapely_transform(geom, _r)


def main() -> None:
    hyper = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_HYPER
    if not hyper.exists():
        raise SystemExit(f"Hyper extract not found: {hyper}")

    OUT.mkdir(parents=True, exist_ok=True)

    with HyperProcess(telemetry=Telemetry.DO_NOT_SEND_USAGE_DATA_TO_TABLEAU) as hp:
        with Connection(endpoint=hp.endpoint, database=str(hyper)) as conn:
            provinces_attr = conn.execute_list_query(
                f"""
                SELECT DISTINCT
                  "Province1",
                  "Approximate Date of Establishment",
                  "clean year",
                  "Emperor1",
                  "Event Title"
                FROM {ATTR_TABLE}
                WHERE "Province1" IS NOT NULL
                """
            )
            timeline_rows = conn.execute_list_query(
                f"""
                SELECT DISTINCT
                  "clean year",
                  "Approximate Date of Establishment",
                  "Emperor1",
                  "Event Title",
                  "Province1"
                FROM {ATTR_TABLE}
                WHERE "clean year" IS NOT NULL
                ORDER BY "clean year"
                """
            )
            emperors = conn.execute_list_query(
                f"""
                SELECT DISTINCT
                  "Emperor",
                  "Rule Start",
                  "Rule End",
                  "Ruling years Label",
                  "Short summary",
                  "Emperor Short  summary",
                  "Dynesti",
                  "Dynesty order",
                  "Dynety Period",
                  "Dynesty Start",
                  "Dynesty End",
                  "Dynesty Description",
                  "Dynesty Label"
                FROM {ATTR_TABLE}
                WHERE "Emperor" IS NOT NULL
                ORDER BY "Rule Start"
                """
            )
            cities = conn.execute_list_query(
                f"""
                SELECT DISTINCT
                  "Ancient Toponym",
                  "Modern Toponym",
                  "Province",
                  "Country",
                  "Start Date",
                  "Longitude (X)",
                  "Latitude (Y)",
                  "Area"
                FROM {ATTR_TABLE}
                WHERE "Ancient Toponym" IS NOT NULL
                """
            )
            province_geoms = conn.execute_list_query(
                f"""
                SELECT name, CAST("Geometry1" AS TEXT)
                FROM {GEO_TABLE}
                WHERE name IS NOT NULL AND "Geometry1" IS NOT NULL
                """
            )
            roads = conn.execute_list_query(
                f"""
                SELECT
                  name,
                  "OBJECTID",
                  "CLASS",
                  CAST("Geometry" AS TEXT)
                FROM {GEO_TABLE}
                WHERE "OBJECTID" IS NOT NULL AND "Geometry" IS NOT NULL
                """
            )
            events = conn.execute_list_query(
                f"""
                SELECT DISTINCT
                  "Event",
                  "Year",
                  "Event Year",
                  "Latitude",
                  "Longitude",
                  "Image url"
                FROM {GEO_TABLE}
                WHERE "Event" IS NOT NULL
                """
            )

    attr_by_name = {}
    for name, established, clean_year, emperor, event_title in provinces_attr:
        attr_by_name[name] = {
            "name": name,
            "established": established,
            "cleanYear": None if clean_year is None else float(clean_year),
            "emperor": emperor,
            "eventTitle": event_title,
            "group": (
                "Empire"
                if emperor in EMPIRE
                else "Republic"
                if emperor in REPUBLIC
                else None
            ),
        }

    seen_geom = {}
    for name, wkt_text in province_geoms:
        if name in seen_geom:
            continue
        g = geom_from_wkt(wkt_text)
        if g is None:
            continue
        seen_geom[name] = g

    features = []
    areas = {}
    for name, g in seen_geom.items():
        meta = attr_by_name.get(name, {"name": name})
        km2 = area_km2(g)
        areas[name] = km2
        props = dict(meta)
        props["areaKm2"] = round(km2, 3)
        features.append(
            {
                "type": "Feature",
                "properties": props,
                "geometry": mapping(round_coords(g)),
            }
        )

    dump(
        OUT / "provinces.geojson",
        {"type": "FeatureCollection", "features": features},
    )

    # Unique geometries for drawing.
    road_features = []
    seen_roads = set()
    oid_lengths: dict[int, list[float]] = {}
    name_class_oids: dict[tuple, set] = {}
    for name, oid, cls, wkt_text in roads:
        g = geom_from_wkt(wkt_text)
        if g is None:
            continue
        km = length_km(g)
        oid_i = int(oid)
        oid_lengths.setdefault(oid_i, []).append(km)
        name_class_oids.setdefault((name, cls), set()).add(oid_i)
        if oid_i in seen_roads:
            continue
        seen_roads.add(oid_i)
        road_features.append(
            {
                "type": "Feature",
                "properties": {
                    "objectId": oid_i,
                    "class": cls,
                    "lengthKm": round(km, 4),
                },
                "geometry": mapping(round_coords(g, 5)),
            }
        )
    dump(OUT / "roads.geojson", {"type": "FeatureCollection", "features": road_features})

    # Tableau Roads Pie uses:
    # { FIXED [name],[CLASS]: sum({ FIXED [OBJECTID]: avg(LENGTH(...)) }) }
    # A road joined to more than one province name is counted once per name.
    def oid_avg(oid: int) -> float:
        xs = oid_lengths[oid]
        return sum(xs) / len(xs)

    road_km = {"Major Road": 0.0, "Minor Road": 0.0}
    for (_name, cls), oids in name_class_oids.items():
        if cls in road_km:
            road_km[cls] += sum(oid_avg(o) for o in oids)

    city_rows = []
    seen_cities = set()
    for ancient, modern, province, country, start, lon, lat, area in cities:
        key = (ancient, lon, lat)
        if key in seen_cities:
            continue
        seen_cities.add(key)
        city_rows.append(
            {
                "ancient": ancient,
                "modern": modern,
                "province": province,
                "country": country,
                "startDate": None if start is None else int(start),
                "lon": None if lon is None else float(lon),
                "lat": None if lat is None else float(lat),
                "area": None if area is None else int(area),
            }
        )
    dump(OUT / "cities.json", city_rows)

    emperor_rows = []
    for row in emperors:
        (
            name,
            rule_start,
            rule_end,
            ruling_label,
            short_summary,
            short2,
            dynesti,
            order,
            period,
            dstart,
            dend,
            ddesc,
            dlabel,
        ) = row
        emperor_rows.append(
            {
                "name": name,
                "alias": "Rome Republic" if name == "Rome" else name,
                "ruleStart": None if rule_start is None else int(rule_start),
                "ruleEnd": None if rule_end is None else int(rule_end),
                "rulingYearsLabel": ruling_label,
                "shortSummary": short_summary,
                "emperorShortSummary": short2,
                "dynasty": dynesti,
                "dynastyOrder": order,
                "dynastyPeriod": period,
                "dynastyStart": None if dstart is None else int(dstart),
                "dynastyEnd": None if dend is None else int(dend),
                "dynastyDescription": ddesc,
                "dynastyLabel": dlabel,
                "group": "Empire" if name in EMPIRE else "Republic" if name in REPUBLIC else None,
            }
        )
    dump(OUT / "emperors.json", emperor_rows)

    event_rows = []
    seen_events = set()
    for event, year, event_year, lat, lon, image in events:
        if event in seen_events:
            continue
        seen_events.add(event)
        image_url = image
        cloudinary = None
        if image:
            cloudinary = (
                "https://res.cloudinary.com/dpol0pyoo/image/fetch/w_300,h_300,c_limit/"
                + image
            )
        event_rows.append(
            {
                "event": event,
                "yearLabel": year,
                "eventYear": None if event_year is None else int(event_year),
                "lat": None if lat is None else float(lat),
                "lon": None if lon is None else float(lon),
                "imageUrl": image_url,
                "cloudinaryUrl": cloudinary,
            }
        )
    dump(OUT / "events.json", event_rows)

    timeline = []
    seen_years = set()
    for clean_year, established, emperor, event_title, province in timeline_rows:
        y = float(clean_year)
        key = (y, event_title, province)
        if key in seen_years:
            continue
        seen_years.add(key)
        timeline.append(
            {
                "cleanYear": y,
                "established": established,
                "emperor": emperor,
                "eventTitle": event_title,
                "province": province,
            }
        )
    dump(OUT / "timeline.json", timeline)

    # Pre-aggregate conquest areas by emperor using province geometry areas.
    by_emperor = {}
    for name, meta in attr_by_name.items():
        emp = meta.get("emperor")
        if not emp:
            continue
        by_emperor.setdefault(emp, 0.0)
        by_emperor[emp] += areas.get(name, 0.0)

    dump(
        OUT / "stats.json",
        {
            "provinceAreasKm2": {k: round(v, 3) for k, v in areas.items()},
            "conquestAreasKm2": {k: round(v, 3) for k, v in by_emperor.items()},
            "roadKm": {k: round(v, 3) for k, v in road_km.items()},
            "roadKmTotal": round(sum(road_km.values()), 3),
        },
    )

    print("provinces", len(features), "roads", len(road_features), "cities", len(city_rows))
    print("conquest areas", {k: round(v / 1e6, 2) for k, v in by_emperor.items()})
    print("roads km", {k: round(v, 1) for k, v in road_km.items()})


if __name__ == "__main__":
    main()

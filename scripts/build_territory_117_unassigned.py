#!/usr/bin/env python3
"""Build the display-only AD 117 residual from the pinned AWMC outline.

Run with Shapely 2.1 and pyproj 3.7. Use --check for reproducibility.
No story, ruler, road or aggregate data are changed by this file.
"""
import argparse
import json
from pathlib import Path

from pyproj import Transformer
from shapely import make_valid, union_all
from shapely.geometry import Point, mapping, shape
from shapely.ops import transform

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public/data"
YEAR = 117
PROJECT = Transformer.from_crs(4326, 6933, always_xy=True).transform


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def parts(geometry):
    if geometry.geom_type == "Polygon" and not geometry.is_empty:
        yield geometry
    elif geometry.geom_type in ("GeometryCollection", "MultiPolygon"):
        for child in geometry.geoms:
            yield from parts(child)


def polygonal(geometry):
    return union_all(list(parts(make_valid(geometry))))


def km2(geometry):
    return transform(PROJECT, geometry).area / 1e6


def active_story_polygons():
    # Match loadData -> applyCorrections -> isTerritoryVisible at the late anchor.
    patch = load(DATA / "story-border-patch.v1.json")
    names = set(patch["replace"])
    base = load(DATA / "provinces.geojson")["features"]
    kept = [f for f in base if f["properties"]["name"] not in names]
    assert len(base) - len(kept) == len(names)
    features = [*kept, *patch["features"]]
    for edit in load(ROOT / "src/data/corrections.json")["corrections"]:
        if edit["dataset"] != "provinces":
            continue
        for feature in features:
            p = feature["properties"]
            if all(key in p and p[key] == val for key, val in edit["match"].items()):
                p[edit["field"]] = edit["newValue"]
    return [polygonal(shape(f["geometry"])) for f in features
            if (p := f["properties"])["cleanYear"] is not None and p["cleanYear"] <= YEAR
            and ("territoryVisibleUntil" not in p or YEAR < p["territoryVisibleUntil"])]


def build():
    source = load(DATA / "territory-snapshot-117-ad.geojson")["features"][0]
    assert source["properties"]["sourceYear"] == YEAR
    outline = polygonal(shape(source["geometry"]))
    story = union_all(active_story_polygons())
    gap = polygonal(outline.difference(story))
    island_point = Point(-4.54, 54.23)
    isle = [g for g in parts(gap) if g.covers(island_point)]
    assert len(isle) == 1 and 550 < km2(isle[0]) < 620
    rest = polygonal(gap.difference(isle[0]))
    assert not gap.covers(Point(12.49, 41.9)), "Never overwrite mapped Rome"
    assert rest.disjoint(island_point)
    assert km2(gap.difference(outline)) < 0.001
    assert km2(gap.intersection(story)) < 0.001
    assert km2(gap.symmetric_difference(union_all([rest, isle[0]]))) < 0.001
    features = []
    for kind, name, geom in [
        ("outline", "AWMC outline only", rest),
        ("control", "Isle of Man", isle[0]),
    ]:
        features.append({"type": "Feature", "geometry": mapping(geom), "properties": {
            "sourceYear": YEAR, "kind": kind, "name": name, "areaKm2": round(km2(geom), 5),
        }})
    return {"type": "FeatureCollection", "features": features}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    result = build()
    path = DATA / "territory-117-unassigned.v1.geojson"
    encoded = json.dumps(result, ensure_ascii=False, separators=(",", ":")) + "\n"
    if args.check:
        if path.read_text(encoding="utf-8") != encoded:
            raise SystemExit(f"{path} differs from the named source geometry")
    else:
        path.write_text(encoded, encoding="utf-8")
    print({f["properties"]["name"]: f["properties"]["areaKm2"] for f in result["features"]})


if __name__ == "__main__":
    main()

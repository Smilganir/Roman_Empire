#!/usr/bin/env python3
"""Build a territory mask for the undated road composite, not a road chronology.

From the repository root, run: python scripts/clip_road_composite.py
Requires Shapely 2.1 and pyproj 3.7. Regenerate after editing raw road geometry,
province polygons, or province-year corrections. Pass --check for a slower
independent mask check at every boundary year and to test reproducibility.
"""

import argparse
from collections import defaultdict
import json
from pathlib import Path

from pyproj import Geod
from shapely import make_valid, union_all
from shapely.geometry import mapping, shape
from shapely.strtree import STRtree

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public" / "data"
OUT = DATA / "roads-by-territory.geojson"
CORRECTIONS = ROOT / "src" / "data" / "corrections.json"
GEOD = Geod(ellps="WGS84")


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def parts(geom, kind):
    if geom.is_empty:
        return
    if geom.geom_type == kind:
        yield geom
    elif hasattr(geom, "geoms"):
        for child in geom.geoms:
            yield from parts(child, kind)


def visible_masks():
    provinces = load(DATA / "provinces.geojson")["features"]
    patch_path = DATA / "story-border-patch.v1.json"
    if patch_path.is_file():
        patch = load(patch_path)
        keep = [f for f in provinces if f["properties"]["name"] not in patch["replace"]]
        if patch["version"] != 1 or len(provinces) - len(keep) != len(patch["replace"]):
            raise ValueError("Story border patch does not match the base data")
        provinces = keep + patch["features"]
    edits = [c for c in load(CORRECTIONS)["corrections"] if c["dataset"] == "provinces"]
    by_year = defaultdict(list)
    for feature in provinces:
        properties = feature["properties"].copy()
        # Apply exactly the runtime order and field matching, without editing inputs.
        for edit in edits:
            if all(key in properties and properties[key] == value for key, value in edit["match"].items()):
                properties[edit["field"]] = edit["newValue"]
        year = properties.get("cleanYear")
        if year is None:
            continue
        if not isinstance(year, (int, float)) or int(year) != year:
            raise ValueError(f"Invalid territory year: {year} for {properties['name']}")
        by_year[int(year)].extend(parts(make_valid(shape(feature["geometry"])), "Polygon"))
    return [(year, union_all(by_year[year])) for year in sorted(by_year)]


def build(roads, masks):
    mask_index = STRtree([poly for _, poly in masks])
    features = []
    for feature in roads:
        road = shape(feature["geometry"])
        if road.geom_type != "LineString" or not road.is_valid:
            raise ValueError(f"Unexpected road geometry: {feature['properties']['objectId']}")
        props = feature["properties"]
        if props["class"] not in ("Major Road", "Minor Road"):
            raise ValueError(f"Unexpected road class: {props['class']}")
        candidates = sorted(mask_index.query(road, predicate="intersects"))
        remaining = road
        for i in candidates:
            year, mask = masks[i]
            inside = remaining.intersection(mask)
            for line in parts(inside, "LineString"):
                km = GEOD.geometry_length(line) / 1000
                if km <= 0:
                    continue
                # This is a polygon-visibility year, never construction or first use.
                features.append({
                    "type": "Feature",
                    "properties": {"objectId": props["objectId"], "class": props["class"],
                                   "lengthKm": round(km, 7), "territoryVisibleFrom": year},
                    "geometry": mapping(line),
                })
            remaining = remaining.difference(mask)
            if remaining.is_empty:
                break
    return {"type": "FeatureCollection", "features": features}


def verify(roads, masks, output):
    # Check topology independently against each cumulative polygon union: after clipping,
    # all visible linework is covered and omitted linework contributes no length inside.
    raw = [shape(f["geometry"]) for f in roads]
    source_index = STRtree(raw)
    rendered = [(f["properties"]["territoryVisibleFrom"], shape(f["geometry"])) for f in output["features"]]
    polygon = None
    for year, add in masks:
        polygon = add if polygon is None else polygon.union(add)
        inside = sum(line.intersection(polygon).length for i in source_index.query(polygon, predicate="intersects")
                     if (line := raw[i]) is not None)
        visible = [line for since, line in rendered if since <= year]
        assigned = sum(line.length for line in visible)
        # Float precision at clipped endpoints. The tolerance is in degrees, about 10 cm in latitude.
        covered = polygon.buffer(1e-9)
        if abs(inside - assigned) > 1e-6 or any(not covered.covers(line) for line in visible):
            raise ValueError(f"Territory clip did not match the boundary at {year}: {inside} vs {assigned}")
    print(f"Verified {len(masks)} cumulative boundaries with independent intersection checks")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="validate masks and check that the checked-in result is current")
    args = parser.parse_args()
    roads = load(DATA / "roads.geojson")["features"]
    masks = visible_masks()
    output = build(roads, masks)
    encoded = json.dumps(output, ensure_ascii=False, separators=(",", ":")) + "\n"
    if args.check:
        if OUT.read_text(encoding="utf-8") != encoded:
            raise ValueError(f"{OUT} is stale; rebuild before publishing")
        verify(roads, masks, output)
    else:
        OUT.write_text(encoded, encoding="utf-8")
    print(f"{len(roads)} undated input lines, {len(output['features'])} inside-territory spans")
    for year in (-79, 43, 117):
        by_class = defaultdict(float)
        for f in output["features"]:
            p = f["properties"]
            if p["territoryVisibleFrom"] <= year:
                by_class[p["class"]] += p["lengthKm"]
        print(year, dict(by_class), "total", sum(by_class.values()))


if __name__ == "__main__":
    main()

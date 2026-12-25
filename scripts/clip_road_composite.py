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
        until = properties.get("territoryVisibleUntil")
        if until is not None and (not isinstance(until, int) or until <= year):
            raise ValueError(f"Invalid end year: {until} for {properties['name']}")
        by_year[(int(year), until)].extend(parts(make_valid(shape(feature["geometry"])), "Polygon"))
    return [(start, until, union_all(by_year[start, until])) for start, until in
            sorted(by_year, key=lambda p: (p[0], p[1] if p[1] is not None else float("inf")))]


def merge_coverage(intervals):
    """Coalesce consecutive or overlapping coverage, never spanning a gap."""
    joined = []
    for start, end in intervals:
        if not joined or (joined[-1][1] is not None and start > joined[-1][1]):
            joined.append((start, end))
        else:
            prev, prev_end = joined[-1]
            joined[-1] = (prev, None if prev_end is None or end is None else max(prev_end, end))
    return joined


def build(roads, masks):
    mask_index = STRtree([poly for _, _, poly in masks])
    features = []
    for feature in roads:
        road = shape(feature["geometry"])
        if road.geom_type != "LineString" or not road.is_valid:
            raise ValueError(f"Unexpected road geometry: {feature['properties']['objectId']}")
        props = feature["properties"]
        if props["class"] not in ("Major Road", "Minor Road"):
            raise ValueError(f"Unexpected road class: {props['class']}")
        candidates = sorted(mask_index.query(road, predicate="intersects"))
        # Split linework at each boundary, recording the union of visible time
        # intervals for each section. Once a section is covered indefinitely,
        # groups starting later cannot add another distinct interval to it.
        pending = [(road, [])]
        covered = []
        for i in candidates:
            if not pending:
                break
            start, until, mask = masks[i]
            new_pending = []
            for section, intervals in pending:
                if not section.intersects(mask):
                    new_pending.append((section, intervals))
                    continue
                inside = section.intersection(mask)
                clips = list(parts(inside, "LineString"))
                if not clips:
                    new_pending.append((section, intervals))
                    continue
                with_mask = intervals + [(start, until)]
                (covered if until is None else new_pending).extend((line, with_mask) for line in clips)
                new_pending.extend((line, intervals) for line in parts(section.difference(mask), "LineString"))
            pending = new_pending
        covered.extend((line, intervals) for line, intervals in pending if intervals)
        for line, intervals in covered:
            km = GEOD.geometry_length(line) / 1000
            if km <= 0:
                continue
            # These are map visibility intervals, never dates of construction.
            for start, until in merge_coverage(intervals):
                features.append({
                    "type": "Feature",
                    "properties": {"objectId": props["objectId"], "class": props["class"],
                                   "lengthKm": round(km, 7), "territoryVisibleFrom": start,
                                   **({"territoryVisibleUntil": until} if until is not None else {})},
                    "geometry": mapping(line),
                })
    return {"type": "FeatureCollection", "features": features}


def verify(roads, masks, output):
    # Independently recompute the union of active polygons at every checkpoint,
    # including years when areas disappear. Check that all clipped spans are
    # covered, and compare lengths to the original roads to detect omissions.
    raw = [shape(f["geometry"]) for f in roads]
    source_index = STRtree(raw)
    rendered = [(f["properties"]["territoryVisibleFrom"], f["properties"].get("territoryVisibleUntil"),
                 shape(f["geometry"])) for f in output["features"]]
    boundaries = sorted({year for start, until, _ in masks for year in (start, until) if year is not None})
    for year in boundaries:
        # Independently union the active masks on a sub-millimetre grid.
        # Floating-point seams from independently clipped polygons can make a
        # valid-looking GEOS union miss complete interior road spans. This
        # snaps only the verification union, not the map or generated roads.
        polygon = union_all([mask for start, until, mask in masks if start <= year and (until is None or year < until)],
                            grid_size=1e-9)
        inside = sum(raw[i].intersection(polygon).length for i in source_index.query(polygon, predicate="intersects"))
        visible = [line for start, until, line in rendered if start <= year and (until is None or year < until)]
        assigned = sum(line.length for line in visible)
        covered = polygon.buffer(1e-9)
        if abs(inside - assigned) > 1e-6 or any(not covered.covers(line) for line in visible):
            raise ValueError(f"Territory clip did not match the boundary at {year}: {inside} vs {assigned}")
    print(f"Verified {len(boundaries)} territory boundaries with independent active-mask checks")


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
            if p["territoryVisibleFrom"] <= year and year < p.get("territoryVisibleUntil", float("inf")):
                by_class[p["class"]] += p["lengthKm"]
        print(year, dict(by_class), "total", sum(by_class.values()))


if __name__ == "__main__":
    main()

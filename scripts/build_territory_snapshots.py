#!/usr/bin/env python3
"""Rebuild the two licensed AWMC source outlines and their undated road clips.

Run from any directory: python scripts/build_territory_snapshots.py [--check]
Requires Shapely 2.1 and pyproj 3.7. The two pinned source files are fetched from
UNC AWMC's geodata repository. No shapefile-only data is used.
"""
import argparse
import hashlib
import json
from pathlib import Path
from urllib.request import urlopen

from pyproj import Geod, Transformer
from shapely import STRtree, make_valid, union_all
from shapely.geometry import Point, mapping, shape
from shapely.ops import transform
from clip_road_composite import parts

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public/data"
REV = "7ecf8bccea2efe1e1e9df2daf6001942de73fb87"
AWMC = "https://github.com/AWMC/geodata"
LICENSE = "https://opendatacommons.org/licenses/odbl/1-0/"
CREDIT = "Ancient World Mapping Center, University of North Carolina at Chapel Hill"
SHADING = "Cultural-Data/political_shading"
GEOD = Geod(ellps="WGS84")
TO_AREA = Transformer.from_crs("EPSG:4326", "EPSG:6933", always_xy=True).transform
ANCHORS = [
    (-60, "60-bc", "roman_empire_bce_60", "c. 60 BC", "Late Republic", "circa"),
    (117, "117-ad", "roman_empire_ce_117_extent", "AD 117", "Trajanic extent", "year"),
]
SENTINELS = {
    "Rome": (12.49, 41.90), "London": (-0.12, 51.51),
    "Alexandria": (29.92, 31.2), "Edessa": (38.79, 37.16),
}


def fc(features):
    return {"type": "FeatureCollection", "features": features}


def feature(geom, props):
    return {"type": "Feature", "geometry": mapping(geom), "properties": props}


def write(name, obj, check=False):
    path = DATA / name
    encoded = json.dumps(obj, ensure_ascii=False, separators=(",", ":")) + "\n"
    if check:
        if path.read_text(encoding="utf-8") != encoded:
            raise SystemExit(f"{path} differs from the reproducible result")
    else:
        path.write_text(encoded, encoding="utf-8")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--check", action="store_true")
    p.add_argument("--source-dir", type=Path, help="Use locally cached copies of the two pinned inputs")
    args = p.parse_args()
    roads = json.loads((DATA / "roads.geojson").read_text(encoding="utf-8"))["features"]
    road_geometry = [shape(f["geometry"]) for f in roads]
    index = STRtree(road_geometry)
    catalog = {"version": 1, "credit": CREDIT, "license": "ODbL-1.0", "licenseUrl": LICENSE,
               "method": "Repair invalid shapes, dissolve the published footprint without simplification; WGS84 display geometry and area in the WGS84 / NSIDC EASE-Grid 2.0 Global equal-area projection (EPSG:6933). Roads are clipped independently for each footprint; lengths are WGS84 ellipsoidal. An outline is a historical reconstruction with approximate borders, not a measured boundary.",
               "roadMethod": "Road input: the existing undated composite (roads.geojson). Clipping dates are source snapshot dates, not road construction dates. Files containing the clips are offered as source data alongside the displayed preview.",
               "snapshots": []}
    for year, key, folder, label, name, precision in ANCHORS:
        path = f"{SHADING}/{folder}/{folder}.geojson"
        link = f"https://raw.githubusercontent.com/AWMC/geodata/{REV}/{path}"
        if args.source_dir:
            content = (args.source_dir / f"{folder}.geojson").read_bytes()
        else:
            with urlopen(link, timeout=30) as res:
                content = res.read()
        src = json.loads(content)
        shape_parts = [piece for f in src["features"] for piece in parts(make_valid(shape(f["geometry"])), "Polygon")]
        boundary = union_all(shape_parts)
        assert boundary.is_valid and boundary.geom_type in ("MultiPolygon", "Polygon")
        included = {place: boundary.covers(Point(*point)) for place, point in SENTINELS.items()}
        assert included == ({"Rome": True, "London": False, "Alexandria": False, "Edessa": False} if year < 0 else
                            {"Rome": True, "London": True, "Alexandria": True, "Edessa": True})
        area_km2 = round(transform(TO_AREA, boundary).area / 1e6, 5)
        outline_path = f"territory-snapshot-{key}.geojson"
        roads_path = f"territory-snapshot-{key}-roads.geojson"
        write(outline_path, fc([feature(boundary, {"snapshotId": key, "sourceYear": year, "areaKm2": area_km2})]), args.check)
        road_slices = []
        expected = 0.0
        classes = {"Major Road": 0.0, "Minor Road": 0.0}
        tile_tolerance = boundary.buffer(1e-9)
        for i in sorted(index.query(boundary, predicate="intersects")):
            road = road_geometry[i].intersection(boundary)
            props = roads[i]["properties"]
            expected += road.length
            for line in parts(road, "LineString"):
                km = round(GEOD.geometry_length(line) / 1000, 7)
                if km <= 0:
                    continue
                assert tile_tolerance.covers(line)
                classes[props["class"]] += km
                road_slices.append(feature(line, {"objectId": props["objectId"], "class": props["class"], "lengthKm": km, "snapshotId": key}))
        assert abs(expected - sum(shape(f["geometry"]).length for f in road_slices)) < 1e-7
        write(roads_path, fc(road_slices), args.check)
        catalog["snapshots"].append({"id": key, "year": year, "label": label, "name": name, "datePrecision": precision,
                                     "outline": outline_path, "roads": roads_path, "sourceUrl": f"{AWMC}/blob/{REV}/{path}",
                                     "sourceRevision": REV, "inputSha256": hashlib.sha256(content).hexdigest(),
                                     "scope": "Published AWMC outline; no independent client-kingdom classification."})
        print(label, f"{len(src['features'])} source features, {area_km2:,.1f} km², {len(road_slices)} road spans, {sum(classes.values()):,.1f} km", included)
    write("territory-snapshots.v1.json", catalog, args.check)


if __name__ == "__main__":
    main()

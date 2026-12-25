#!/usr/bin/env python3
"""Rebuild the two licensed AWMC source outlines.

Run from any directory: python scripts/build_territory_snapshots.py [--check]
Requires Shapely 2.1 and pyproj 3.7. The two pinned source files are fetched from
UNC AWMC's geodata repository. No shapefile-only data is used.
"""
import argparse
import hashlib
import json
from pathlib import Path
from urllib.request import urlopen

from pyproj import Transformer
from shapely import make_valid, union_all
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
    catalog = {"version": 1, "credit": CREDIT, "license": "ODbL-1.0", "licenseUrl": LICENSE,
               "method": "Published AWMC extent repaired and dissolved into one WGS84 outline, without simplification. Approximate historical reconstruction, not a surveyed boundary or attribution by ruler.",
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
        write(outline_path, fc([feature(boundary, {"snapshotId": key, "sourceYear": year, "areaKm2": area_km2})]), args.check)
        catalog["snapshots"].append({"id": key, "year": year, "label": label, "name": name, "datePrecision": precision,
                                     "outline": outline_path, "sourceUrl": f"{AWMC}/blob/{REV}/{path}",
                                     "sourceRevision": REV, "inputSha256": hashlib.sha256(content).hexdigest(),
                                     "scope": "Published AWMC outline; no independent client-kingdom classification."})
        print(label, f"{len(src['features'])} source features, {area_km2:,.1f} km²", included)
    write("territory-snapshots.v1.json", catalog, args.check)


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Build landmark GeoJSON for cities beyond Rome and Pompeii."""

from __future__ import annotations

import json
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from shapely.geometry import Point, box
from shapely.ops import unary_union
from shapely import affinity

from build_common import dump, fc, feature, largest, polys, projector
from geom import OSM

OUT = os.environ.get("CITY3D_OUT", "/tmp/city3d/out")

# name, kind, id, height, base, group, later, note
CITIES = {
    "ostia": {
        "lat": 41.755,
        "seed": 41,
        "landmarks": [
            ("Capitolium", "w", "143735478", 16, 2, "landmark", False, "Temple on the forum."),
            ("Theatre", "w", "157918854", 14, 0, "landmark", False, "Roman theatre."),
            ("Baths of Neptune", "w", "143828572", 12, 0, "landmark", False, ""),
            ("Forum", "r", "14709009", 0.6, 0, "open", False, "Shown flat."),
            ("Temple of Rome and Augustus", "w", "1105020975", 14, 2, "landmark", False, ""),
            ("Grandi Horrea", "w", "701785400", 8, 0, "landmark", False, "Warehouse."),
            ("Temple of Hercules", "w", "538110970", 10, 1, "landmark", False, ""),
        ],
    },
    "ephesus": {
        "lat": 37.94,
        "seed": 27,
        "landmarks": [
            ("Library of Celsus", "w", "15782868", 16, 0, "landmark", False, "Completed about 117 AD."),
            ("Great Theatre", "r", "19318482", 20, 0, "landmark", False, ""),
            ("Odeon", "w", "506466127", 12, 0, "landmark", False, ""),
            ("Temple of Domitian", "w", "244582407", 14, 2, "landmark", False, ""),
            ("Harbour Baths", "w", "303403887", 12, 0, "landmark", False, ""),
            ("Commercial Agora", "w", "183304725", 0.6, 0, "open", False, "Shown flat."),
            ("Temple of Hadrian", "w", "15784366", 12, 2, "landmark", True, "Built after 117."),
            ("Gate of Hadrian", "w", "1411857008", 8, 0, "landmark", True, "Built after 117."),
        ],
    },
    "athenae": {
        "lat": 37.97,
        "seed": 23,
        "landmarks": [
            ("Parthenon", "w", "910010406", 14, 0, "landmark", False, ""),
            ("Erechtheion", "w", "910010334", 10, 0, "landmark", False, ""),
            ("Propylaea", "r", "12352555", 12, 0, "landmark", False, ""),
            ("Temple of Athena Nike", "r", "12352554", 8, 0, "landmark", False, ""),
            ("Theatre of Dionysus", "w", "10973697", 8, 0, "landmark", False, ""),
            ("Temple of Hephaestus", "w", "27917370", 10, 0, "landmark", False, ""),
            ("Stoa of Attalos", "w", "975219800", 11, 0, "landmark", False, ""),
            ("Tower of the Winds", "r", "11199493", 12, 0, "landmark", False, ""),
            ("Odeon of Agrippa", "w", "383426705", 12, 0, "landmark", False, ""),
            ("Temple of Olympian Zeus", "w", "63765671", 17, 0, "landmark", True, "Completed by Hadrian after 117."),
            ("Library of Hadrian", "w", "729674865", 10, 0, "landmark", True, "Built after 117."),
            ("Arch of Hadrian", "w", "175107932", 18, 0, "landmark", True, "Built after 117."),
            ("Odeon of Herodes Atticus", "r", "13249184", 16, 0, "landmark", True, "Built after 117."),
        ],
    },
    "lepcis": {
        "lat": 32.638,
        "seed": 14,
        "landmarks": [
            ("Theatre", "w", "THEATRE", 16, 0, "landmark", False, ""),
            ("Old Forum", "w", "1117661851", 0.6, 0, "open", False, "Shown flat."),
            ("Temple of Roma and Augustus", "w", "1117661847", 12, 2, "landmark", False, ""),
            ("Old Basilica", "w", "893019310", 12, 0, "landmark", False, ""),
            ("Temple of Hercules", "w", "407998004", 10, 1, "landmark", False, ""),
            ("Hadrian's Baths", "w", "94730239", 14, 0, "landmark", True, "Built after 117."),
            ("Arch of Septimius Severus", "w", "893077486", 15, 0, "landmark", True, "Built after 117."),
        ],
    },
    "jerusalem": {
        "lat": 31.778,
        "seed": 35,
        "landmarks": [
            ("Western Wall", "w", "817206833", 18, 0, "landmark", False, "Herodian retaining wall."),
            ("Temple Mount platform", "r", "TEMPLE", 4, 0, "landmark", False, "Herodian platform."),
            ("Dome of the Rock", "w", "4709536", 20, 0, "landmark", True, "Built after 117."),
            ("Tower of David", "r", "136164", 20, 0, "landmark", True, "The standing citadel is later than 117."),
        ],
    },
    "carthage": {
        "lat": 36.853,
        "seed": 10,
        "landmarks": [
            ("Amphitheatre", "w", "26336599", 16, 0, "landmark", False, ""),
            ("Byrsa hill", "w", "28974393", 2, 0, "open", False, "Shown flat."),
            ("Antonine Baths", "w", "26335647", 16, 0, "landmark", True, "Built after 117."),
        ],
    },
}


def geom_of(osm: OSM, kind: str, fid: str):
    g = osm.feature_geom(kind, fid)
    if g is None or g.is_empty:
        return None
    return g


def resolve_special(osm: OSM, prefix: str, fid: str):
    if fid == "THEATRE":
        for wid, (_nds, tags) in osm.ways.items():
            if tags.get("name") and "مسرح" in tags.get("name"):
                return "w", wid
        for rid, (_ms, tags) in osm.rels.items():
            if tags.get("name") and "مسرح" in tags.get("name"):
                return "r", rid
    if fid == "TEMPLE":
        for rid, (_ms, tags) in osm.rels.items():
            name = " ".join(filter(None, [tags.get("name"), tags.get("name:en"), tags.get("name:ar")]))
            if "Temple Mount" in name or "الحرم القدسي" in name or "הר הבית" in name:
                return "r", rid
        for wid, (_nds, tags) in osm.ways.items():
            name = " ".join(filter(None, [tags.get("name"), tags.get("name:en"), tags.get("name:ar")]))
            if "Temple Mount" in name or "الحرم القدسي" in name or "הר הבית" in name:
                return "w", wid
    return None


def build(prefix: str) -> None:
    spec = CITIES[prefix]
    osm = OSM(prefix)
    to_m, to_ll = projector(spec["lat"])
    landmarks = []
    missing = []
    for name, kind, fid, height, base, group, later, note in spec["landmarks"]:
        if fid in ("THEATRE", "TEMPLE"):
            found = resolve_special(osm, prefix, fid)
            if not found:
                missing.append(name)
                continue
            kind, fid = found
        try:
            g = geom_of(osm, kind, fid)
        except Exception:
            g = None
        if g is None or g.is_empty:
            missing.append(name)
            continue
        gm_raw = to_m(g)
        if gm_raw.geom_type in ("LineString", "MultiLineString"):
            gm_raw = gm_raw.buffer(4)
        gm = largest(gm_raw.buffer(0))
        if gm is None or gm.area < 20:
            missing.append(name)
            continue
        landmarks.append(
            dict(name=name, geom=gm, height=height, base=base, group=group, later=later, note=note, osm=f"{kind}{fid}")
        )
    if len([lm for lm in landmarks if not lm["later"]]) < 2:
        print(prefix, "too few landmarks", missing)
        return

    hull = unary_union([lm["geom"] for lm in landmarks]).convex_hull.buffer(160)
    rng = random.Random(spec["seed"])
    buildings = []
    minx, miny, maxx, maxy = hull.bounds
    step = 28
    y = miny
    while y < maxy:
        x = minx
        while x < maxx:
            if int((x - minx) / step) % 4 == 0 or int((y - miny) / step) % 5 == 0:
                x += step
                continue
            cx = x + step / 2 + rng.uniform(-2, 2)
            cy = y + step / 2 + rng.uniform(-2, 2)
            ang = rng.uniform(-8, 8)
            rect = affinity.rotate(box(cx - 7, cy - 5, cx + 7, cy + 5), ang, origin=(cx, cy))
            x += step
            if not hull.contains(rect.centroid):
                continue
            if any(rect.intersects(lm["geom"].buffer(4)) for lm in landmarks):
                continue
            if rng.random() > 0.55:
                continue
            buildings.append(dict(geom=rect, height=round(rng.uniform(6, 15), 1)))
        y += step

    feats, labels = [], []
    for lm in landmarks:
        feats.append(
            feature(
                to_ll(lm["geom"]),
                dict(
                    name=lm["name"],
                    height=lm["height"],
                    base=lm["base"],
                    kind=lm["group"],
                    source="OSM footprint",
                    osm=lm["osm"],
                    note=lm["note"],
                    later=lm["later"],
                ),
            )
        )
        labels.append(feature(to_ll(lm["geom"].representative_point()), dict(name=lm["name"], later=lm["later"], kind=lm["group"], h=lm["height"])))

    os.makedirs(OUT, exist_ok=True)
    dump(os.path.join(OUT, f"{prefix}_landmarks.geojson"), fc(feats))
    dump(os.path.join(OUT, f"{prefix}_labels.geojson"), fc(labels))
    dump(
        os.path.join(OUT, f"{prefix}_buildings.geojson"),
        fc([feature(to_ll(b["geom"]), dict(height=b["height"], kind="simulated", name="Simulated buildings (illustrative)")) for b in buildings]),
    )
    dump(os.path.join(OUT, f"{prefix}_walls.geojson"), fc([]))
    dump(os.path.join(OUT, f"{prefix}_boundary.geojson"), fc([feature(to_ll(hull), dict(name="Approximate extent around the mapped monuments"))]))
    print(json.dumps({"city": prefix, "landmarks": len(landmarks), "missing": missing, "buildings": len(buildings)}))


if __name__ == "__main__":
    names = sys.argv[1:] or list(CITIES)
    for name in names:
        build(name)

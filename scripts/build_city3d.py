#!/usr/bin/env python3
"""Build one small 3D-city file per dashboard city.

Landmark cities use OpenStreetMap outlines fetched by scripts/city3d/fetch_osm.py.
Every other city gets a reproducible scatter of simulated buildings inside a
boundary sized from the dashboard area. Output: public/data/cities3d/.
"""

from __future__ import annotations

import hashlib
import json
import math
import os
import random
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts", "city3d"))

OUT = os.path.join(ROOT, "public", "data", "cities3d")
SCRATCH = os.environ.get("CITY3D_OUT", "/tmp/city3d/out")

LANDMARK_CITIES = {
    "Roma": "rome",
    "Pompeii": "pompeii",
    "Ostia": "ostia",
    "Ephesus": "ephesus",
    "Athenae": "athenae",
    "Lepcis Magna": "lepcis",
    "Hierosolyma": "jerusalem",
    "Alexandria (Aegyptus)": "alexandria",
    "Carthago": "carthage",
}


# Cities the dashboard labels differently from the source workbook. The file slug
# stays on the source name so existing scene files keep resolving.
RENAMED_CITIES = {
    "Apamea (Syria) (2)": "Apamea (Euphrates)",
}


def label(name: str) -> str:
    return RENAMED_CITIES.get(name, name)


def slug(name: str) -> str:
    keep = []
    for ch in name.lower():
        keep.append(ch if ch.isalnum() else "-")
    text = "".join(keep).strip("-")
    while "--" in text:
        text = text.replace("--", "-")
    return text


def load_cities() -> list[dict]:
    cities = json.load(open(os.path.join(ROOT, "public", "data", "cities.json")))
    corrections = json.load(open(os.path.join(ROOT, "src", "data", "corrections.json")))["corrections"]
    removed = set()
    for item in corrections:
        if item.get("dataset") != "cities":
            continue
        match = item.get("match") or {}
        for city in cities:
            if all(city.get(k) == v for k, v in match.items()):
                if item.get("field") == "remove":
                    removed.add(id(city))
                else:
                    city[item["field"]] = item["newValue"]
    return [c for c in cities if id(c) not in removed and c.get("lon") is not None]


def projector(lat0: float):
    kx = 111320 * math.cos(math.radians(lat0))
    ky = 110540.0

    def to_ll(x: float, y: float) -> list[float]:
        return [round(x / kx, 6), round(y / ky, 6)]

    return kx, ky, to_ll


def ring(coords: list[list[float]]) -> list[list[float]]:
    if coords[0] != coords[-1]:
        coords = coords + [coords[0]]
    return coords


def feature(geom: dict, props: dict) -> dict:
    return {"type": "Feature", "geometry": geom, "properties": props}


def fc(features: list[dict]) -> dict:
    return {"type": "FeatureCollection", "features": features}


def simulated_city(city: dict) -> dict:
    """Organic boundary from the dashboard area, sparse blocks on a fixed grid."""
    seed = int(hashlib.md5(city["ancient"].encode()).hexdigest()[:8], 16)
    rng = random.Random(seed)
    area = float(city.get("area") or 40)
    lon, lat = float(city["lon"]), float(city["lat"])
    kx, ky, to_ll = projector(lat)
    cx, cy = lon * kx, lat * ky
    radius = math.sqrt(area * 1_000_000 / math.pi)
    # Keep the scatter readable: larger cities get a wider spacing, not a solid carpet.
    target = min(2200, max(70, int(area * 8)))
    spacing = max(36.0, radius / math.sqrt(target) * 1.15)
    angle = rng.uniform(0, 180)
    rad = math.radians(angle)

    # Organic outline: low-frequency radius wobble, then rescale to the dashboard area.
    verts = []
    phases = [rng.uniform(0, math.tau) for _ in range(3)]
    amps = [rng.uniform(0.04, 0.10) for _ in range(3)]
    for i in range(48):
        a = i / 48 * math.tau
        wobble = 1.0
        for amp, phase, harmonic in zip(amps, phases, (2, 3, 5)):
            wobble += amp * math.sin(harmonic * a + phase)
        verts.append((a, radius * wobble))
    # shoelace in metres, then scale radius so the polygon area matches
    raw = [(cx + r * math.cos(a), cy + r * math.sin(a)) for a, r in verts]
    area_m = 0.0
    for i in range(len(raw)):
        x1, y1 = raw[i]
        x2, y2 = raw[(i + 1) % len(raw)]
        area_m += x1 * y2 - x2 * y1
    area_m = abs(area_m) / 2
    scale = math.sqrt((area * 1_000_000) / area_m) if area_m else 1
    boundary_m = [(cx + (x - cx) * scale, cy + (y - cy) * scale) for x, y in raw]
    max_r = max(math.hypot(x - cx, y - cy) for x, y in boundary_m)

    def inside(x: float, y: float) -> bool:
        # ray cast
        odd = False
        j = len(boundary_m) - 1
        for i in range(len(boundary_m)):
            xi, yi = boundary_m[i]
            xj, yj = boundary_m[j]
            if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi + 1e-12) + xi:
                odd = not odd
            j = i
        return odd

    buildings = []
    # Walk a rotated grid. Skip streets, and thin the edges so the centre is denser.
    extent = int(max_r / spacing) + 2
    cos_a, sin_a = math.cos(rad), math.sin(rad)
    for iy in range(-extent, extent + 1):
        for ix in range(-extent, extent + 1):
            if ix % 4 == 0 or iy % 5 == 0:
                continue  # street
            lx = ix * spacing + rng.uniform(-3, 3)
            ly = iy * spacing + rng.uniform(-3, 3)
            x = cx + lx * cos_a - ly * sin_a
            y = cy + lx * sin_a + ly * cos_a
            dist = math.hypot(x - cx, y - cy) / max_r
            if dist > 0.96:
                continue
            keep = 0.22 + 0.72 * (1 - dist) ** 1.35
            if rng.random() > keep:
                continue
            if not inside(x, y):
                continue
            length = rng.uniform(10, 18)
            width = rng.uniform(8, 14)
            height = round(rng.uniform(6, 15), 1)
            corners = []
            for dx, dy in ((-length / 2, -width / 2), (length / 2, -width / 2), (length / 2, width / 2), (-length / 2, width / 2)):
                corners.append(to_ll(x + dx * cos_a - dy * sin_a, y + dx * sin_a + dy * cos_a))
            buildings.append(
                feature(
                    {"type": "Polygon", "coordinates": [ring(corners)]},
                    {"height": height, "kind": "simulated", "name": "Simulated buildings (illustrative)"},
                )
            )

    boundary = [to_ll(x, y) for x, y in boundary_m]
    return {
        "name": city["ancient"],
        "title": city["ancient"],
        "kind": "generic",
        "center": [lon, lat],
        "zoom": 13.4 if radius > 2500 else 14.2,
        "pitch": 60,
        "bearing": round(angle - 20, 1),
        "areaKm2": area,
        "seed": seed,
        "note": "Simulated buildings (illustrative). The outline is sized from the dashboard area; the blocks are not real ancient buildings.",
        "landmarks": fc([]),
        "buildings": fc(buildings),
        "osmBuildings": fc([]),
        "labels": fc([]),
        "walls": fc([]),
        "boundary": fc([feature({"type": "Polygon", "coordinates": [ring(boundary)]}, {"name": "Approximate city extent from the dashboard area"})]),
        "hasLater": False,
        "hasOsmBuildings": False,
    }


def simplify_fc(collection: dict, ndigits: int = 5) -> dict:
    def rnd(coords):
        if isinstance(coords[0], (int, float)):
            return [round(coords[0], ndigits), round(coords[1], ndigits)]
        return [rnd(c) for c in coords]

    for feat in collection.get("features", []):
        geom = feat.get("geometry")
        if geom and "coordinates" in geom:
            geom["coordinates"] = rnd(geom["coordinates"])
    return collection


def pack_landmark(city: dict, prefix: str, title: str, center: list[float], zoom: float, note: str) -> dict | None:
    paths = {
        "landmarks": os.path.join(SCRATCH, f"{prefix}_landmarks.geojson"),
        "labels": os.path.join(SCRATCH, f"{prefix}_labels.geojson"),
        "buildings": os.path.join(SCRATCH, f"{prefix}_buildings.geojson"),
        "walls": os.path.join(SCRATCH, f"{prefix}_walls.geojson"),
        "boundary": os.path.join(SCRATCH, f"{prefix}_boundary.geojson"),
    }
    if not all(os.path.exists(p) for p in paths.values()):
        return None
    data = {k: simplify_fc(json.load(open(p))) for k, p in paths.items()}
    osm_path = os.path.join(SCRATCH, f"{prefix}_osm_buildings.geojson")
    osm = simplify_fc(json.load(open(osm_path))) if os.path.exists(osm_path) else fc([])
    later = any(f.get("properties", {}).get("later") for f in data["landmarks"]["features"])
    return {
        "name": city["ancient"],
        "title": title,
        "kind": "landmarks",
        "center": center,
        "zoom": zoom,
        "pitch": 60,
        "bearing": -20,
        "areaKm2": city.get("area"),
        "note": note,
        "landmarks": data["landmarks"],
        "buildings": data["buildings"],
        "osmBuildings": osm,
        "labels": data["labels"],
        "walls": data["walls"],
        "boundary": data["boundary"],
        "hasLater": later,
        "hasOsmBuildings": bool(osm["features"]),
    }


def write_city(payload: dict) -> int:
    path = os.path.join(OUT, slug(payload["name"]) + ".json")
    with open(path, "w") as f:
        json.dump(payload, f, separators=(",", ":"), ensure_ascii=False)
    return os.path.getsize(path)


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    cities = load_cities()
    index = {}
    sizes = []
    landmark_notes = {
        "Roma": (
            "Rome",
            [12.4855, 41.8905],
            14.15,
            "Landmarks use OpenStreetMap outlines. Simulated buildings fill the later Aurelian circuit, used here as a rough stand-in for the 117 AD city. Later monuments are gray.",
        ),
        "Pompeii": (
            "Pompeii",
            [14.4890, 40.7508],
            16.0,
            "Landmarks and excavated buildings use OpenStreetMap outlines. Where no outline is mapped, rectangles are simulated.",
        ),
    }
    for city in cities:
        packed = None
        prefix = LANDMARK_CITIES.get(city["ancient"])
        if prefix in ("rome", "pompeii"):
            title, center, zoom, note = landmark_notes[city["ancient"]]
            packed = pack_landmark(city, prefix, title, center, zoom, note)
        elif prefix:
            packed = pack_landmark(
                city,
                prefix,
                city["ancient"],
                [city["lon"], city["lat"]],
                15.1,
                "Landmarks use OpenStreetMap outlines. Simulated buildings around them are illustrative. Monuments built after 117 are gray.",
            )
        if packed is None:
            packed = simulated_city(city)
        size = write_city(packed)
        sizes.append((size, packed["name"], packed["kind"], len(packed["buildings"]["features"]), len(packed["landmarks"]["features"])))
        index[label(city["ancient"])] = {
            "file": slug(city["ancient"]) + ".json",
            "kind": packed["kind"],
            "title": packed["title"],
        }
    with open(os.path.join(OUT, "index.json"), "w") as f:
        json.dump(index, f, separators=(",", ":"), ensure_ascii=False)
    sizes.sort(reverse=True)
    print(f"wrote {len(index)} cities")
    for size, name, kind, nb, nl in sizes[:8]:
        print(f"{size/1024:8.1f} KB  {kind:10}  buildings {nb:5}  landmarks {nl:3}  {name}")
    over = [s for s in sizes if s[0] > 1_500_000]
    if over:
        print("OVER 1.5 MB", over)


if __name__ == "__main__":
    main()

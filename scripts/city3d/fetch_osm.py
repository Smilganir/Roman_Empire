#!/usr/bin/env python3
"""Download OpenStreetMap extracts for the landmark cities.

Tries Overpass first. If that endpoint is unreachable, falls back to the
OSM map API and splits a bbox whenever the API says there are too many nodes.
Raw extracts stay out of git; the build script reads them from CITY3D_RAW.
"""

from __future__ import annotations

import os
import sys
import time
import urllib.error
import urllib.request

RAW = os.environ.get("CITY3D_RAW", "/tmp/city3d/raw")
UA = {"User-Agent": "roman-empire-city3d/1.0 (dashboard data prep; OSM ODbL)"}

# west, south, east, north
CITIES = {
    "rome": (12.455, 41.872, 12.525, 41.912),
    "pompeii": (14.478, 40.743, 14.500, 40.758),
    "ostia": (12.278, 41.748, 12.302, 41.762),
    "ephesus": (27.332, 37.932, 27.352, 37.950),
    "athenae": (23.718, 37.966, 23.738, 37.978),
    "lepcis": (14.285, 32.628, 14.302, 32.642),
    "jerusalem": (35.226, 31.772, 35.240, 31.782),
    "alexandria": (29.880, 31.190, 29.925, 31.215),
    "carthage": (10.310, 36.845, 10.345, 36.870),
}


def overpass_ok() -> bool:
    try:
        req = urllib.request.Request("https://overpass-api.de/api/status", headers=UA)
        with urllib.request.urlopen(req, timeout=12) as r:
            return r.status == 200
    except Exception as exc:
        print("overpass unreachable:", exc, flush=True)
        return False


def fetch_map(name: str, w: float, s: float, e: float, n: float, depth: int = 0) -> None:
    fn = os.path.join(RAW, f"{name}_{w:.5f}_{s:.5f}_{e:.5f}_{n:.5f}.osm")
    if os.path.exists(fn) and os.path.getsize(fn) > 400:
        return
    url = f"https://api.openstreetmap.org/api/0.6/map?bbox={w},{s},{e},{n}"
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
            data = r.read()
        with open(fn, "wb") as f:
            f.write(data)
        print("ok", os.path.basename(fn), len(data), flush=True)
        time.sleep(1.0)
    except urllib.error.HTTPError as ex:
        msg = ex.read().decode(errors="ignore")
        if ex.code == 400 and "too many nodes" in msg and depth < 7:
            if (e - w) >= (n - s):
                m = (w + e) / 2
                fetch_map(name, w, s, m, n, depth + 1)
                fetch_map(name, m, s, e, n, depth + 1)
            else:
                m = (s + n) / 2
                fetch_map(name, w, s, e, m, depth + 1)
                fetch_map(name, w, m, e, n, depth + 1)
        elif ex.code in (429, 504, 509) and depth < 4:
            print("retry", ex.code, name, flush=True)
            time.sleep(8)
            fetch_map(name, w, s, e, n, depth + 1)
        else:
            print("ERR", ex.code, msg[:180], url, flush=True)
            time.sleep(3)


def main() -> None:
    os.makedirs(RAW, exist_ok=True)
    print("overpass", "available" if overpass_ok() else "fallback to OSM map API", flush=True)
    names = sys.argv[1:] or list(CITIES)
    for name in names:
        w, s, e, n = CITIES[name]
        fetch_map(name, w, s, e, n)
    print("done", flush=True)


if __name__ == "__main__":
    main()

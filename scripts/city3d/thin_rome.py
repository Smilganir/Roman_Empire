#!/usr/bin/env python3
"""Keep Rome's simulated blocks under the per-city size budget."""

import json
import os

SRC = os.environ.get("CITY3D_OUT", "/tmp/city3d/out")
path = os.path.join(SRC, "rome_buildings.geojson")
data = json.load(open(path))
feats = data["features"]

def round_coords(coords):
    if isinstance(coords[0], (int, float)):
        return [round(coords[0], 5), round(coords[1], 5)]
    return [round_coords(c) for c in coords]

for feat in feats:
    feat["geometry"]["coordinates"] = round_coords(feat["geometry"]["coordinates"])

# Drop every third block if the file is still large, keeping a fixed pattern.
raw = json.dumps({"type": "FeatureCollection", "features": feats}, separators=(",", ":"))
if len(raw) > 1_150_000:
    feats = [f for i, f in enumerate(feats) if i % 3 != 0]
data["features"] = feats
with open(path, "w") as f:
    json.dump(data, f, separators=(",", ":"))
print("rome buildings", len(feats), os.path.getsize(path))

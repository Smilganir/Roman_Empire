#!/usr/bin/env python3
"""Build the regional story-border patch without rewriting the legacy polygons.

Regenerate: python scripts/build_story_borders.py && python scripts/clip_road_composite.py
Requires Shapely 2.1, pyproj 3.7, and NumPy. See scripts/STORY-BORDERS.md.
"""
import argparse
import json
from pathlib import Path

import numpy as np
from pyproj import Transformer
from shapely import make_valid, union_all
from shapely.geometry import Point, Polygon, mapping, shape
from shapely.ops import transform

from clip_road_composite import parts
from iberian_story_geometry import REPLACED as IBERIAN_REPLACED, build_iberia
from north_africa_story_geometry import REPLACED as AFRICAN_REPLACED, build_north_africa

from frontier_story_geometry import REPLACED as FRONTIER_REPLACED, build_frontiers
from central_story_geometry import REPLACED as CENTRAL_REPLACED, build_central
from inland_anatolia_story_geometry import REPLACED as INLAND_REPLACED, build_inland_anatolia

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public/data"
OUTPUT = DATA / "story-border-patch.v1.json"
TO_AREA = Transformer.from_crs(4326, 6933, always_xy=True).transform
TOLERANCE_DEG2 = 1e-10
LEGACY_OVERRIDES = {
    "Germania Superior · schematic extent": {"cleanYear": -11, "emperor": "Augustus",
                                             "eventTitle": "Augustus holds the Rhine frontier"},
    "Britannia · southern and eastern core": {"cleanYear": 43},
    "Armenia and Mesopotamia · temporary eastern extent": {"cleanYear": 114},
}
# Story remainders shown from their region's documented acquisition, not from the
# AD 117 anchor. They stay hatched: the year or the inland limit is approximate.
APPROXIMATE_DATES = {
    "Cyrenaica · later extent", "Aegyptus · southern extent", "Hispania · later extent",
    "Southern Gaul · later extent", "Britannia · later extent", "Syria · later extent",
    "Judaea · later extent", "Inland Anatolia · remainder",
}


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def polygonal(geom):
    return union_all(list(parts(make_valid(geom), "Polygon")))


def area(geom):
    return transform(TO_AREA, geom).area / 1_000_000


def snapshot(name):
    return polygonal(shape(read(DATA / f"territory-snapshot-{name}.geojson")["features"][0]["geometry"]))


def fossa_mask():
    # Reproduce the trace from locatable control points; an educational map at
    # this scale is not a surveyed line. The residual is reported, not hidden.
    src = read(DATA / "story-africa-vetus-fossa.v1.json")
    proj = Transformer.from_crs(4326, 32632, always_xy=True)
    unproject = Transformer.from_crs(32632, 4326, always_xy=True)
    pixels = np.asarray([[x, y, 1] for _, x, y, _, _ in src["gcps"]])
    meters = np.asarray([proj.transform(lon, lat) for _, _, _, lon, lat in src["gcps"]])
    affine, *_ = np.linalg.lstsq(pixels, meters, rcond=None)
    residual = np.sqrt(np.square(pixels @ affine - meters).sum() / len(pixels)) / 1000
    assert round(float(residual), 3) == src["rmsKm"]
    shell = src["routePixels"] + [[1000, 710], [1000, -100], [209, -100]]
    return Polygon([tuple(round(c, 8) for c in unproject.transform(*(np.asarray([x, y, 1]) @ affine))) for x, y in shell])


def feature(name, by, attribution, group, geometry, scope, display_label=None):
    assert not geometry.is_empty and geometry.is_valid
    return {"type": "Feature", "geometry": mapping(geometry), "properties": {
        "name": name, "established": None, "cleanYear": by, "emperor": attribution, "eventTitle": None,
        "group": group, "areaKm2": round(area(geometry), 5), "sourceScope": scope,
        **({"displayLabel": display_label} if display_label is not None else {}),
    }}


def build():
    original = read(DATA / "provinces.geojson")["features"]
    replace = ["Africa Proconsularis", "Numidia"]
    source = {f["properties"]["name"]: polygonal(shape(f["geometry"])) for f in original
              if f["properties"]["name"] in replace}
    assert len(source) == len(replace)
    early, late = snapshot("60-bc"), snapshot("117-ad")
    tunis = [part for part in parts(early, "Polygon") if part.covers(Point(10.038, 37.0358))]
    assert len(tunis) == 1
    reconcile = polygonal(union_all(list(source.values())).intersection(late))
    # Include the land supported by the coastal reconstruction and the eastern
    # side of the alternative Fossa lines. Keep the land unreconciled by that
    # evidence in the comparison outline only, not in the early story fill.
    vetus = polygonal(tunis[0].intersection(fossa_mask()).intersection(reconcile))
    nova = polygonal(source["Numidia"].intersection(reconcile).difference(vetus))
    later = polygonal(reconcile.difference(union_all([vetus, nova])))
    assert vetus.covers(Point(10.038, 37.0358)), "Utica should be in the early coastal core"
    assert vetus.covers(Point(10.637607, 35.824984)), "Hadrumetum should be in the early coastal core"
    assert not vetus.covers(Point(10.09633, 35.67810)), "Don't fill disputed inland areas from the broad AWMC outline"
    assert nova.covers(Point(6.614, 36.366)), "Cirta should be in the schematic Numidian zone"
    assert vetus.difference(early).area < TOLERANCE_DEG2
    assert union_all([vetus, nova, later]).symmetric_difference(reconcile).area < TOLERANCE_DEG2
    assert all(a.intersection(b).area < TOLERANCE_DEG2 for a, b in [(vetus, nova), (vetus, later), (nova, later)])
    # These dates drive visibility only, and every one is a documented
    # acquisition: no story polygon enters the map at the AD 117 anchor.
    # The unreconciled interior (later) has no defensible acquisition year: the
    # steppe came under military control from the Trajanic-Hadrianic advance and
    # the pre-Saharan band was never occupied. It is left to the AD 117
    # comparison fill (build_territory_117_unassigned.py) instead of entering the
    # story layer at the last anchor.
    africa = [
        feature("Africa Vetus", -146, "Rome", "Republic", vetus, "Schematic coastal core east of alternative Fossa Regia alignments; does not map every early holding."),
        feature("Africa Nova (schematic)", -46, "Julius Caesar", "Empire", nova, "Caesar's 46 BC annexation is documented. Internal geometry is the schematic eastern Numidian story shape, clipped to AWMC's AD 117 footprint and kept outside the older coastal core.", "Africa Nova"),
    ]
    iberia = build_iberia(read(DATA / "story-iberia-ign.v1.json"), original, early, late, polygonal, parts, area, feature)
    africa_wide = build_north_africa(original, early, late, polygonal, parts, area, feature)
    frontiers = build_frontiers(original, early, late, africa + iberia + africa_wide,
                                replace + IBERIAN_REPLACED + AFRICAN_REPLACED, polygonal, parts, area, feature)
    central = build_central(original, early, late, polygonal, area, feature)
    inland = build_inland_anatolia(original, late, polygonal, parts, area, feature)
    checkpoints = {
        -79: "Hispania: earlier Republican holdings are already on the map",
        -60: "Hispania: extent in the c. 60 BC AWMC reconstruction",
        -51: "Gaul: schematic extent after Caesar’s campaigns",
        -46: "Caesar annexes Numidian territory; Africa Nova enters the map",
        -38: "Cyrenaica: coastal extent shown before the disputed interval",
        -30: "Hispania: western extent in the c. 30 BC atlas reconstruction",
        -27: "Augustus restores the province; the Cyrenaican coast reappears",
        -25: "Galatia: a conservative core around Ancyra, Gordion and Pessinus",
        -19: "Hispania: northern extent shown after the Cantabrian Wars",
        6: "Judaea, Samaria and Idumaea come under direct Roman administration",
        17: "Cappadocia: a conservative core around Tyana, Mazaca and Melitene",
        41: "Claudius campaigns in Mauretania; Judaea returns to client rule under Agrippa I",
        43: "Lycia annexed under Claudius; earlier Pamphylian core already shown",
        42: "Mauretania: two Roman provinces shown by about AD 42",
        44: "Direct Roman administration resumes in Judaea after Agrippa I’s death",
        47: "Britain: early Roman control in the south and east",
    }
    # The shipped data dates the British core to AD 43 (LEGACY_OVERRIDES), so its
    # caption names Britain at 43 and there is no separate 47 caption.
    checkpoints[43] = "Britain: early Roman control in the south and east"
    checkpoints.pop(47, None)
    features = africa + iberia + africa_wide + frontiers + central + inland
    # The committed patch carries three values the geometry modules do not
    # reproduce: an Augustan date and Rhine event title on Germania Superior, an
    # AD 43 start for the British core, and AD 114 for the combined eastern
    # shape. Preserve them here so a rebuild changes only what this revision
    # intends, and so --check stays honest about the shipped file.
    for name, values in LEGACY_OVERRIDES.items():
        match = [f for f in features if f["properties"]["name"] == name]
        assert len(match) == 1, name
        match[0]["properties"].update(values)
    # A dated remainder keeps its province's ruler and year, hatched because the
    # exact date or inland limit is approximate. Hatching no longer means
    # "unattributed at the last anchor".
    found = {f["properties"]["name"] for f in features} & APPROXIMATE_DATES
    assert found == APPROXIMATE_DATES, APPROXIMATE_DATES - found
    for f in features:
        if f["properties"]["name"] in APPROXIMATE_DATES:
            f["properties"]["dateApproximate"] = True
    return {"version": 1, "region": "Iberia, North Africa, Gaul, Britain, Dacia, eastern frontier and selected central provinces",
            "replace": replace + IBERIAN_REPLACED + AFRICAN_REPLACED + FRONTIER_REPLACED + CENTRAL_REPLACED + INLAND_REPLACED,
            "selectableYears": [*checkpoints, 47, -37, -28], "checkpoints": checkpoints,
            "captionOverrides": {41: "Claudius Conquers Mauretania Caesariensis", 42: "Claudius Conquers Mauretania Tingitana",
                                 44: "Claudius Conquers Lycia et Pamphylia"},
            "statusNotes": [{"from": -37, "until": -27, "text": "Cyrenaica: control is disputed in 37–28 BC. The footprint is not mapped or counted in this interval."},
                            {"from": 41, "until": 44, "text": "Judaea is shown without province fill under Agrippa I, a client king of Rome, until direct rule resumes in AD 44."}],
            "features": features}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    patch = build()
    encoded = json.dumps(patch, ensure_ascii=False, separators=(",", ":")) + "\n"
    if args.check:
        if OUTPUT.read_text(encoding="utf-8") != encoded:
            raise SystemExit("Story border patch is stale")
    else:
        OUTPUT.write_text(encoded, encoding="utf-8")
    for f in patch["features"]:
        p = f["properties"]
        print(p["cleanYear"], p["name"], p["areaKm2"])


if __name__ == "__main__":
    main()

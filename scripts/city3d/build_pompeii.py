import os
# Builds Pompeii (79 AD) GeoJSON layers from OpenStreetMap extracts (ODbL).
import math, random, json
import shapely
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import affinity
from shapely.prepared import prep
from shapely.strtree import STRtree
from geom import OSM
from build_common import *

SEED = 79
P = OSM("pompeii")
to_m, to_ll = projector(40.75)
rng = random.Random(SEED)

wall_ll = P.feature_geom("w", "395792282")
wall = to_m(wall_ll)

# name, kind, id, height, base, group, note
LM = [
 ("Amphitheatre", "r", "57304", 0, 0, "landmark", "Built c. 70 BC; shown with an open arena."),
 ("Forum", "w", "395802069", 0.5, 0, "open", "Main public square, shown flat."),
 ("Temple of Apollo", "w", "240573968", 13, 3, "landmark", ""),
 ("Basilica", "w", "240573966", 14, 0, "landmark", ""),
 ("Temple of Jupiter", "w", "240715566", 17, 4, "landmark", "Capitolium, north end of the Forum."),
 ("Large Theatre", "r", "14673806", 12, 0, "landmark", ""),
 ("Small Theatre (Odeon)", "r", "18714331", 10, 0, "landmark", ""),
 ("Stabian Baths", "w", "240639210", 11, 0, "landmark", ""),
 ("Forum Baths", "w", "182553083", 11, 0, "landmark", ""),
 ("Central Baths", "w", "356867685", 8, 0, "landmark", "Still under construction in 79 AD."),
 ("Republican Baths", "w", "1026423507", 8, 0, "landmark", ""),
 ("Temple of Isis", "w", "1101753181", 10, 2, "landmark", ""),
 ("Building of Eumachia", "w", "240715550", 9, 0, "landmark", ""),
 ("Macellum (market)", "w", "240715560", 8, 0, "landmark", ""),
 ("Temple of Vespasian", "w", "240715565", 9, 2, "landmark", ""),
 ("Temple of Fortuna Augusta", "w", "355834242", 10, 3, "landmark", ""),
 ("Triangular Forum", "w", "1363332206", 0.5, 0, "open", "Shown flat."),
 ("Doric Temple (Triangular Forum)", "w", "1026234548", 8, 2, "landmark", ""),
 ("Palaestra (Great Palaestra)", "w", "28929970", 0.5, 0, "open", "Open exercise ground, shown flat."),
 ("Samnite Palaestra", "w", "240639249", 0.5, 0, "open", "Shown flat."),
]
landmarks = []
for name, kind, fid, h, base, group, note in LM:
    g = largest(to_m(P.feature_geom(kind, fid)).buffer(0))
    landmarks.append(dict(name=name, geom=g, height=h, base=base, group=group, note=note,
                          source="OSM footprint", osm=f"{'relation' if kind=='r' else 'way'} {fid}"))
for lm in landmarks:
    if lm["name"] == "Amphitheatre":
        inner = lm["geom"].buffer(-20)
        lm["arena"] = inner
        lm["geom"] = lm["geom"].difference(inner)
        lm["height"] = 14
        lm["source"] = "OSM footprint (seating ring approximated as the outer 20 m)"
lm_union = unary_union([lm["geom"].buffer(1.5) for lm in landmarks] + [lm["arena"] for lm in landmarks if "arena" in lm])
lm_ids = {fid for _, _, fid, *_ in LM}

# ---------------- excavated outlines from OSM ----------------
open_ids = set()
gardens = []
wall_zone = wall  # only outlines whose centroid lies inside the city walls
cands = []
for wid, (nds, t) in P.ways.items():
    if len(nds) < 4 or nds[0] != nds[-1] or wid in lm_ids:
        continue
    g = Polygon([P.nodes[n] for n in nds if n in P.nodes])
    if not g.is_valid: g = g.buffer(0)
    if g.is_empty: continue
    gm = to_m(g)
    if not wall_zone.contains(gm.centroid): continue
    if t.get("leisure") == "garden" or t.get("landuse") in ("vineyard", "orchard"):
        gardens.append(gm); continue
    if t.get("archaeological_site") in ("regiones", "city") or t.get("historic") in ("citywalls", "cemetery", "tomb"):
        continue
    if t.get("building") in ("roof", "museum", "office", "service") or t.get("historic") == "city_gate":
        continue
    ok = ("building" in t or t.get("historic") in ("archaeological_site", "ruins", "yes", "building")
          or "archaeological_site" in t or t.get("ruins") in ("building", "house", "yes")
          or (t.get("name", "").startswith("Regio") and "Insula" in t.get("name", "")))
    if not ok or t.get("natural") or t.get("landuse") in ("grass", "construction"):
        continue
    cands.append(("w" + wid, gm, t))
for rid, (ms, t) in P.rels.items():
    if t.get("type") != "multipolygon" or rid in lm_ids or rid == "13602232":
        continue
    if t.get("historic") == "tomb": continue
    if not ("building" in t or t.get("historic") in ("archaeological_site", "ruins")): continue
    g = to_m(P.feature_geom("r", rid))
    for p in polys(g):
        if wall_zone.contains(p.centroid):
            cands.append(("r" + rid, p, t))

real = []
for cid, g, t in cands:
    a = g.area
    if a < 25 or a > 6000:   # drop tiny fragments and huge non-building areas
        continue
    if g.intersection(lm_union).area > 0.3 * a:
        continue
    real.append((cid, g, t))
# drop polygons that are mostly covered by another (duplicates / nested outlines): keep larger
real.sort(key=lambda x: -x[1].area)
kept = []
tree_geoms = []
for cid, g, t in real:
    dup = False
    for kg in tree_geoms:
        if g.intersection(kg).area > 0.5 * g.area:
            dup = True; break
    if not dup:
        kept.append((cid, g, t)); tree_geoms.append(g)
real = kept

osm_buildings = []
for cid, g, t in real:
    r = rng.random()
    if g.area > 1500:
        h = rng.uniform(6.5, 8.5)
    else:
        h = rng.uniform(5.5, 9.5) if r < 0.8 else rng.uniform(8, 10)
    gg = g.difference(lm_union)
    for p in polys(gg):
        if p.area >= 25:
            osm_buildings.append(dict(geom=p.simplify(0.3), height=round(h, 1), name=t.get("name", ""), osm=cid))
real_union = unary_union([b["geom"] for b in osm_buildings])

# excavated area estimate: mapped ruin walls buffered, plus outlines
wl = []
for wid, (nds, t) in P.ways.items():
    if t.get("barrier") == "wall":
        cs = [P.nodes[n] for n in nds if n in P.nodes]
        if len(cs) >= 2: wl.append(to_m(LineString(cs)))
excavated = unary_union([unary_union(wl).buffer(8), real_union.buffer(6)]).intersection(wall)

# ---------------- simulated rectangles for areas without mapped outlines ----------------
garden_u = unary_union(gardens).buffer(1) if gardens else Polygon()
occupied = unary_union([real_union.buffer(2.5), lm_union.buffer(3), garden_u])
sim_area = wall.buffer(-6).difference(occupied)
streets = []
for wid, (nds, t) in P.ways.items():
    if t.get("highway") in ("pedestrian", "footway"):
        cs = [P.nodes[n] for n in nds if n in P.nodes]
        if len(cs) >= 2: streets.append(to_m(LineString(cs)))
street_u = unary_union(streets).buffer(2.0)
sim_area = sim_area.difference(street_u)
sim_p = prep(sim_area)

sim = []
placed = []
minx, miny, maxx, maxy = wall.bounds
step = 17
y = miny
while y < maxy:
    x = minx
    while x < maxx:
        ang = rng.choice([0, 0, 0, 90]) + rng.uniform(-12, 12)
        # local street orientation: align roughly with the city's grid (about -25 deg / 65 deg)
        ang = rng.choice([-27, 63]) + rng.uniform(-6, 6)
        L = rng.uniform(9, 15); W = rng.uniform(7, 12)
        cx = x + step / 2 + rng.uniform(-2, 2); cy = y + step / 2 + rng.uniform(-2, 2)
        rect = affinity.rotate(box(cx - L / 2, cy - W / 2, cx + L / 2, cy + W / 2), ang, origin=(cx, cy))
        x += step
        if sim_p.contains(rect) and not any(rect.intersects(q) for q in placed[-40:]):
            placed.append(rect)
            h = rng.uniform(5.5, 9.5)
            sim.append(dict(geom=rect, height=round(h, 1), excavated=excavated.contains(rect.centroid)))
    y += step

# ---------------- output ----------------
feats, labels = [], []
for lm in landmarks:
    feats.append(feature(to_ll(lm["geom"]), dict(name=lm["name"], height=lm["height"], base=lm["base"], kind=lm["group"],
                                                 source=lm["source"], osm=lm["osm"], note=lm["note"], later=False)))
    if "arena" in lm:
        feats.append(feature(to_ll(lm["arena"]), dict(name="Amphitheatre (arena)", height=0.4, base=0, kind="arena", source="OSM footprint", osm=lm["osm"], note="", later=False)))
    labels.append(feature(to_ll(lm["geom"].representative_point()), dict(name=lm["name"], later=False, kind=lm["group"], h=lm["height"])))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/pompeii_landmarks.geojson", fc(feats))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/pompeii_labels.geojson", fc(labels))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/pompeii_osm_buildings.geojson", fc([feature(to_ll(b["geom"]), dict(height=b["height"], kind="osm", name=b["name"], osm=b["osm"])) for b in osm_buildings]))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/pompeii_buildings.geojson", fc([feature(to_ll(b["geom"]), dict(height=b["height"], kind="simulated", excavated=b["excavated"])) for b in sim]))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/pompeii_walls.geojson", fc([feature(to_ll(wall.exterior), dict(name="Walls of Pompeii", kind="wall"))]))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/pompeii_boundary.geojson", fc([feature(to_ll(wall), dict(name="Pompeii within its walls"))]))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/pompeii_water.geojson", fc([]))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/pompeii_excavated.geojson", fc([feature(to_ll(p), dict(name="approx. excavated area")) for p in polys(excavated)]))

stats = dict(seed=SEED, wall_ha=round(wall.area / 1e4, 1), osm_outline_buildings=len(osm_buildings),
             osm_outline_ha=round(real_union.area / 1e4, 1), simulated=len(sim),
             simulated_in_excavated=sum(b["excavated"] for b in sim), landmarks=len(landmarks),
             candidates=len(cands))
print(json.dumps(stats))
for b in osm_buildings:
    pass

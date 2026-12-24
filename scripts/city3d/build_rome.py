import os
# Builds Rome (c. 117 AD) GeoJSON layers from OpenStreetMap extracts (ODbL).
import math, random, json
import numpy as np
import shapely
from shapely.geometry import Polygon, LineString, Point, MultiPoint, box
from shapely.ops import unary_union
from shapely import affinity
from shapely.prepared import prep
from geom import OSM
from rome_boundary import walls
from build_common import *

SEED = 117
R = OSM("rome")
to_m, to_ll = projector(41.9)
kx = math.cos(math.radians(41.9))

def ang_rect(cx, cy, L, W, ang):
    return affinity.rotate(box(cx - L / 2, cy - W / 2, cx + L / 2, cy + W / 2), ang, origin=(cx, cy))

def mrr_angle(g):
    r = g.minimum_rotated_rectangle
    c = list(r.exterior.coords)
    dx, dy = c[1][0] - c[0][0], c[1][1] - c[0][1]
    return math.degrees(math.atan2(dy, dx))

# ---------------- boundary (approx. Aurelian circuit, later than 117) ----------------
lines = walls()
pts = np.array([c for l in lines for c in l.coords])
C = np.array([12.4935 * 111320 * kx, 41.8915 * 110540])
def angular_boundary(nbins=180):
    v = pts - C
    ang = (np.arctan2(v[:, 1], v[:, 0]) + 2 * np.pi) % (2 * np.pi)
    rad = np.hypot(v[:, 0], v[:, 1])
    bins = np.floor(ang / (2 * np.pi) * nbins).astype(int)
    out = [np.percentile(rad[bins == b], 97) if (bins == b).any() else None for b in range(nbins)]
    for b in range(nbins):
        if out[b] is None:
            k = 1
            while out[(b - k) % nbins] is None: k += 1
            j = 1
            while out[(b + j) % nbins] is None: j += 1
            a, c = out[(b - k) % nbins], out[(b + j) % nbins]
            out[b] = a + (c - a) * k / (k + j)
    sm = [np.median([out[(b + d) % nbins] for d in (-1, 0, 1)]) for b in range(nbins)]
    return Polygon([(C[0] + sm[b] * math.cos((b + .5) / nbins * 2 * math.pi),
                     C[1] + sm[b] * math.sin((b + .5) / nbins * 2 * math.pi)) for b in range(nbins)])
boundary = angular_boundary().simplify(5)

# ---------------- Tiber ----------------
tiber = to_m(R.feature_geom("r", "5071"))

# ---------------- landmarks ----------------
# (name, kind, id, geometry mode, height m, base m, group, note)
LM = [
 ("Colosseum", "r", "1834818", "footprint", 48, 0, "landmark", "Flavian Amphitheatre, opened 80 AD. Height c. 48 m."),
 ("Pantheon", "r", "3374342", "footprint", 43, 0, "landmark", "The standing building is Hadrian's rebuild (c. 118-128 AD), replacing Agrippa's temple."),
 ("Theatre of Marcellus", "w", "123530465", "footprint", 32, 0, "landmark", "Dedicated 13/11 BC."),
 ("Circus Maximus", "r", "11384819", "footprint", 0, 0, "open", "Chariot-racing circus; shown as an open arena with seating banks."),
 ("Temple of Saturn", "r", "1849835", "hull", 24, 4, "landmark", "Roman Forum."),
 ("Temple of Concord", "r", "1767601", "hull", 22, 4, "landmark", "Roman Forum."),
 ("Temple of Vespasian and Titus", "r", "1767603", "hull", 20, 4, "landmark", "Roman Forum."),
 ("Temple of Castor and Pollux", None, None, "rect", 22, 5, "landmark", "Roman Forum. OSM has no outline here, so a rectangle of about 32 x 50 m is placed at the temple's position."),
 ("Temple of Divus Julius", "w", "131451819", "footprint", 12, 4, "landmark", "Roman Forum."),
 ("Temple of Vesta", "r", "1842062", "hull", 14, 2, "landmark", "Roman Forum; round temple."),
 ("House of the Vestals", "r", "1842058", "footprint", 10, 0, "landmark", "Roman Forum."),
 ("Temple of Antoninus and Faustina", "r", "1841090", "hull", 20, 5, "landmark", "Dedicated 141 AD, after 117. Shown for orientation."),
 ("Basilica Julia", "w", "131451564", "footprint", 20, 0, "landmark", "Roman Forum."),
 ("Basilica Aemilia", "r", "1766532", "hull", 20, 0, "landmark", "Roman Forum."),
 ("Curia Julia (Senate House)", "r", "1841079", "hull", 21, 0, "landmark", "Roman Forum."),
 ("Temple of Venus and Roma", "r", "1841091", "hull", 31, 0, "landmark", "Begun by Hadrian in 121 AD, after 117. Shown for orientation."),
 ("Baths of Trajan", "multi", None, "hull", 22, 0, "landmark", "Dedicated 109 AD. OSM maps only surviving fragments, so the footprint is the convex hull of those fragments."),
 ("Trajan's Forum", "r", "1754380", "footprint", 1.2, 0, "open", "Forum square, shown flat."),
 ("Basilica Ulpia", "r", "2051623", "hull", 25, 0, "landmark", "Trajan's Forum."),
 ("Trajan's Column", "r", "3376015", "footprint", 38, 0, "landmark", "Dedicated 113 AD; about 38 m including base and statue."),
 ("Trajan's Markets", "r", "13353039", "hull", 30, 0, "landmark", ""),
 ("Forum of Augustus", "r", "1899638", "footprint", 1.2, 0, "open", "Forum square, shown flat."),
 ("Temple of Mars Ultor", "r", "13353050", "hull", 30, 5, "landmark", "Forum of Augustus."),
 ("Forum of Caesar", "r", "1841081", "footprint", 1.2, 0, "open", "Forum square, shown flat."),
 ("Temple of Venus Genetrix", "r", "1809171", "hull", 24, 5, "landmark", "Forum of Caesar."),
 ("Forum of Nerva", "r", "1899639", "hull", 1.2, 0, "open", "Forum square, shown flat."),
 ("Temple of Peace", "r", "1841167", "hull", 1.2, 0, "open", "Vespasian's forum/precinct, shown flat."),
 ("Domus Tiberiana", "r", "1860920", "footprint", 20, 0, "landmark", "Imperial palace, Palatine."),
 ("Domus Flavia", "r", "1857984", "footprint", 20, 0, "landmark", "Imperial palace, Palatine."),
 ("Domus Augustana", "r", "1805347", "footprint", 20, 0, "landmark", "Imperial palace, Palatine."),
 ("Stadium of Domitian (Palatine)", "r", "1805355", "footprint", 1.0, 0, "open", "Sunken garden/stadium, shown flat."),
 ("Ludus Magnus", "r", "1894844", "footprint", 12, 0, "landmark", "Gladiator barracks and training arena."),
 ("Mausoleum of Augustus", "r", "2709954", "footprint", 42, 0, "landmark", "Campus Martius."),
 ("Ara Pacis", "w", "201291264", "footprint", 7, 0, "landmark", "Campus Martius."),
 ("Theatre of Pompey (site)", None, None, "pompey", 25, 0, "landmark", "Site of the theatre (55 BC); approximated by a semicircle of radius c. 75 m. Not an OSM outline."),
 ("Porticus Octaviae", "w", "123530471", "footprint", 12, 0, "landmark", "Only the surviving propylon is mapped in OSM."),
 ("Temple of Apollo Sosianus", "w", "182282759", "footprint", 18, 3, "landmark", ""),
 ("Temple of Hercules Victor", "w", "251342364", "footprint", 14, 2, "landmark", "Forum Boarium; round temple."),
 ("Temple of Portunus", "w", "251331418", "footprint", 12, 2, "landmark", "Forum Boarium."),
 ("Temple of Hadrian", "w", "130920782", "footprint", 20, 4, "landmark", "Built 145 AD, after 117. Shown for orientation."),
 ("Hadrian's Mausoleum (Castel Sant'Angelo)", "r", "2720817", "footprint", 40, 0, "landmark", "Built 134-139 AD, after 117. Shown for orientation; the OSM outline is the ancient drum."),
]
CASTELLUM_RECT = (12.48547, 41.89243)  # Temple of Castor and Pollux, approx. centre
POMPEY = (12.47475, 41.89535)          # Theatre of Pompey, approx. centre of the cavea

landmarks = []   # dicts with geom in metres
report = []
trajan_frags = []
for wid, (nds, t) in R.ways.items():
    if t.get("name") == "Thermae Traianae":
        trajan_frags.append(("w", wid))
for rid, (ms, t) in R.rels.items():
    if t.get("name") == "Thermae Traianae":
        trajan_frags.append(("r", rid))

for name, kind, fid, mode, h, base, group, note in LM:
    src = "OSM footprint"
    if mode == "footprint":
        g = R.feature_geom(kind, fid)
    elif mode == "hull" and kind != "multi":
        g = R.feature_geom(kind, fid).convex_hull if kind == "w" else R.hull(kind, fid); src = "OSM outline (convex hull of mapped parts)"
    elif mode == "rect":
        cx, cy = CASTELLUM_RECT
        p = to_m(Point(cx, cy))
        g = to_ll(ang_rect(p.x, p.y, 32, 50, 30))
        src = "approximation (rectangle placed at the real position)"
    elif mode == "pompey":
        cx, cy = POMPEY
        p = to_m(Point(cx, cy))
        circ = p.buffer(75, quad_segs=24)
        half = box(p.x - 80, p.y - 80, p.x + 80, p.y)
        g = to_ll(affinity.rotate(circ.intersection(half), 35, origin=(p.x, p.y)).union(
            affinity.rotate(box(p.x - 75, p.y, p.x + 75, p.y + 12), 35, origin=(p.x, p.y))))
        src = "approximation (semicircle at the real position)"
    if kind == "multi":
        gs = [R.feature_geom(k, i) for k, i in trajan_frags]
        g = unary_union(gs).convex_hull
        src = "approximation (convex hull of OSM fragments)"
    gm = to_m(g)
    gm = largest(gm.buffer(0))
    landmarks.append(dict(name=name, geom=gm, height=h, base=base, group=group, note=note, source=src,
                          osm=(f"{'relation' if kind=='r' else 'way'} {fid}" if fid else ("ways/relations named Thermae Traianae" if kind == "multi" else "none"))))
    report.append((name, src, round(gm.area), h))

# Circus Maximus: split into seating ring and arena
for lm in landmarks:
    if lm["name"] == "Circus Maximus":
        g = lm["geom"]
        inner = g.buffer(-22)
        lm["geom"] = g.difference(inner)
        lm["height"] = 20
        lm["arena"] = inner
        lm["source"] = "OSM footprint (seating ring approximated as the outer 22 m)"
for lm in landmarks:
    if lm["name"] == "Colosseum":
        g = lm["geom"]
        inner = g.buffer(-48)
        lm["arena"] = inner
        lm["geom"] = g.difference(inner)
        lm["source"] = "OSM outline (outer fence line; arena shown open, ring approximated)"

# ---------------- exclusion zones for simulated buildings ----------------
excl = [tiber.buffer(18)]
for lm in landmarks:
    excl.append(lm["geom"].buffer(7))
    if "arena" in lm:
        excl.append(lm["arena"])
excl_u = unary_union(excl)
allowed = boundary.buffer(-12).difference(excl_u)
allowed_p = prep(allowed)

# ---------------- procedural insulae ----------------
rng = random.Random(SEED)
blocks = []
buildings = []
minx, miny, maxx, maxy = boundary.bounds
step = 64
bid = 0
y = miny
while y < maxy:
    x = minx
    while x < maxx:
        bid += 1
        ang = rng.uniform(-35, 35)
        jx, jy = rng.uniform(-6, 6), rng.uniform(-6, 6)
        cx, cy = x + step / 2 + jx, y + step / 2 + jy
        bw = step - rng.uniform(9, 15)
        bh = step - rng.uniform(9, 15)
        blk = ang_rect(cx, cy, bw, bh, ang)
        x += step
        if not allowed.intersects(blk):
            continue
        # split block into 1..4 lots
        horiz = rng.random() < 0.5
        nx = 2 if rng.random() < 0.65 else 1
        ny = 2 if rng.random() < 0.55 else 1
        gap = 2.0
        lots = []
        lw, lh = bw / nx, bh / ny
        for i in range(nx):
            for j in range(ny):
                lx = cx - bw / 2 + lw * (i + .5)
                ly = cy - bh / 2 + lh * (j + .5)
                lots.append(ang_rect(lx, ly, lw - gap, lh - gap, ang))
        for lot in lots:
            if lot.area < 120:
                continue
            if allowed_p.contains(lot):
                g = lot
            elif allowed.intersects(lot):
                g = largest(lot.intersection(allowed))
                if g is None or g.area < 90:
                    continue
                g = g.simplify(0.8)
            else:
                continue
            storeys = rng.choices([3, 4, 5, 6], weights=[3, 4, 3, 1.5])[0]
            h = round(storeys * 3.3 + rng.uniform(0, 1.2), 1)
            buildings.append(dict(geom=g, height=h, storeys=storeys))
    y += step

# ---------------- output ----------------
feats = []
labels = []
for lm in landmarks:
    later = "after 117" in lm["note"]
    props = dict(name=lm["name"], height=lm["height"], base=lm["base"], kind=lm["group"],
                 source=lm["source"], osm=lm["osm"], note=lm["note"], later=later)
    feats.append(feature(to_ll(lm["geom"]), props))
    if "arena" in lm:
        feats.append(feature(to_ll(lm["arena"]), dict(name=lm["name"] + " (arena)", height=0.6, base=0, kind="arena",
                                                       source="OSM footprint", osm=lm["osm"], note="", later=False)))
    c = lm["geom"].representative_point()
    labels.append(feature(to_ll(c), dict(name=lm["name"], later=later, kind=lm["group"], h=lm["height"])))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/rome_landmarks.geojson", fc(feats))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/rome_labels.geojson", fc(labels))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/rome_buildings.geojson", fc([feature(to_ll(b["geom"]), dict(height=b["height"], storeys=b["storeys"], kind="simulated")) for b in buildings]))

wall_feats = []
for l in lines:
    wall_feats.append(feature(to_ll(l), dict(name="Aurelian Walls (built 271-275 AD, after 117)", kind="wall")))
serv = []
for wid, (nds, t) in R.ways.items():
    if t.get("name") and "ervian" in t.get("name"):
        cs = R.way_coords(wid)
        if len(cs) >= 2:
            serv.append(feature(LineString([tuple(c) for c in cs]), dict(name="Servian Wall (surviving fragment)", kind="servian")))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/rome_walls.geojson", fc(wall_feats + serv))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/rome_boundary.geojson", fc([feature(to_ll(boundary), dict(name="Approximate city extent: later Aurelian Wall circuit (c. 271 AD)"))]))
dump(os.environ.get("CITY3D_OUT", "/tmp/city3d/out") + "/rome_water.geojson", fc([feature(to_ll(p), dict(name="Tiber")) for p in polys(tiber)]))

stats = dict(seed=SEED, boundary_km2=round(boundary.area / 1e6, 2), simulated_buildings=len(buildings),
             landmarks=len(landmarks),
             height_min=min(b["height"] for b in buildings), height_max=max(b["height"] for b in buildings))
print(json.dumps(stats))
for r in report:
    print(r)

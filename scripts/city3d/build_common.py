import math, json, shapely
from shapely.geometry import Polygon, MultiPolygon, LineString, mapping
from shapely.ops import unary_union

def projector(lat0):
    kx = 111320 * math.cos(math.radians(lat0))
    ky = 110540.0
    to_m = lambda g: shapely.transform(g, lambda c: c * [kx, ky])
    to_ll = lambda g: shapely.transform(g, lambda c: c / [kx, ky])
    return to_m, to_ll

def polys(g):
    if g is None or g.is_empty:
        return []
    if g.geom_type == "Polygon":
        return [g]
    if g.geom_type in ("MultiPolygon", "GeometryCollection"):
        out = []
        for p in g.geoms:
            out += polys(p)
        return out
    return []

def rnd(coords, n=6):
    if isinstance(coords[0], (int, float)):
        return [round(coords[0], n), round(coords[1], n)]
    return [rnd(c, n) for c in coords]

def feature(geom_ll, props):
    m = mapping(geom_ll)
    m["coordinates"] = rnd(m["coordinates"])
    return {"type": "Feature", "geometry": m, "properties": props}

def fc(features):
    return {"type": "FeatureCollection", "features": features}

def largest(g):
    ps = polys(g)
    return max(ps, key=lambda p: p.area) if ps else None

def dump(path, obj):
    with open(path, "w") as f:
        json.dump(obj, f, separators=(",", ":"), ensure_ascii=False)

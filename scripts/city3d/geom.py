from shapely.geometry import Polygon, MultiPolygon, LineString
from shapely.ops import polygonize, unary_union, linemerge
from osmload import load

class OSM:
    def __init__(self, prefix):
        self.nodes, self.ways, self.rels = load(prefix)

    def way_coords(self, wid):
        nds = self.ways[wid][0]
        return [self.nodes[n] for n in nds if n in self.nodes]

    def rel_polys(self, rid):
        ms = self.rels[rid][0]
        outers, inners = [], []
        for typ, ref, role in ms:
            if typ != "way" or ref not in self.ways:
                continue
            c = self.way_coords(ref)
            if len(c) < 2:
                continue
            (inners if role == "inner" else outers).append(LineString(c))
        op = list(polygonize(unary_union(outers))) if outers else []
        ip = list(polygonize(unary_union(inners))) if inners else []
        g = unary_union(op)
        if ip:
            g = g.difference(unary_union(ip))
        return g, len(op), len(outers)

    def feature_geom(self, kind, fid):
        if kind == "w":
            c = self.way_coords(fid)
            if len(c) >= 4 and c[0] == c[-1]:
                return Polygon(c).buffer(0)
            return LineString(c)
        g, _, _ = self.rel_polys(fid)
        return g

    def hull(self, kind, fid):
        """Convex hull of all member geometry (for ruin fragments)."""
        if kind == "w":
            return self.feature_geom(kind, fid).convex_hull
        pts = []
        for typ, ref, role in self.rels[fid][0]:
            if typ == "way" and ref in self.ways:
                pts += self.way_coords(ref)
        return MultiPolygon([Polygon(pts).convex_hull]).geoms[0] if len(pts) >= 3 else None

import glob
import os
import pickle
import xml.etree.ElementTree as ET

RAW = os.environ.get("CITY3D_RAW", "/tmp/city3d/raw")


def load(prefix, cache=None):
    cache = cache or os.path.join(RAW, f"{prefix}.pkl")
    if os.path.exists(cache):
        return pickle.load(open(cache, "rb"))
    nodes, ways, rels = {}, {}, {}
    files = sorted(glob.glob(os.path.join(RAW, f"{prefix}_*.osm")))
    if not files:
        raise FileNotFoundError(f"no OSM extracts for {prefix} in {RAW}")
    for fn in files:
        for _ev, el in ET.iterparse(fn):
            if el.tag == "node":
                nodes[el.get("id")] = (float(el.get("lon")), float(el.get("lat")))
            elif el.tag == "way":
                ways[el.get("id")] = (
                    [n.get("ref") for n in el.findall("nd")],
                    {t.get("k"): t.get("v") for t in el.findall("tag")},
                )
            elif el.tag == "relation":
                rels[el.get("id")] = (
                    [(m.get("type"), m.get("ref"), m.get("role")) for m in el.findall("member")],
                    {t.get("k"): t.get("v") for t in el.findall("tag")},
                )
            if el.tag in ("node", "way", "relation"):
                el.clear()
    data = (nodes, ways, rels)
    pickle.dump(data, open(cache, "wb"))
    return data

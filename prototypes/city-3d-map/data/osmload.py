import xml.etree.ElementTree as ET, glob, pickle, os
def load(prefix, cache=None):
    cache = cache or f"{prefix}.pkl"
    if os.path.exists(cache):
        return pickle.load(open(cache, "rb"))
    nodes, ways, rels = {}, {}, {}
    for fn in sorted(glob.glob(f"raw/{prefix}_*.osm")):
        for ev, el in ET.iterparse(fn):
            if el.tag == "node":
                nodes[el.get("id")] = (float(el.get("lon")), float(el.get("lat")))
            elif el.tag == "way":
                ways[el.get("id")] = ([n.get("ref") for n in el.findall("nd")], {t.get("k"): t.get("v") for t in el.findall("tag")})
            elif el.tag == "relation":
                rels[el.get("id")] = ([(m.get("type"), m.get("ref"), m.get("role")) for m in el.findall("member")], {t.get("k"): t.get("v") for t in el.findall("tag")})
            if el.tag in ("node", "way", "relation"):
                el.clear()
    d = (nodes, ways, rels)
    pickle.dump(d, open(cache, "wb"))
    return d

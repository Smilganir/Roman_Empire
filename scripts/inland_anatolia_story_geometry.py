"""Separate two dated annexations inside the inherited Anatolian footprint."""
from shapely import union_all
from shapely.geometry import Point, Polygon, shape

REPLACED = ['Galatia et Cappadocia', 'Pannonia Superior', 'Moesia Inferior']


def build_inland_anatolia(original, late, polygonal, parts, area, feature):
    raw = {f['properties']['name']: polygonal(shape(f['geometry'])) for f in original}
    final = polygonal(raw[REPLACED[0]].intersection(late))
    # Conservative display masks informed by the distinct territories on
    # Coşkun's synthesis and their known centres; not a trace of his map.
    # Keep Tavium and the eastern Trokmoi sector outside the 25 BC core.
    galatian = Polygon([(31.43, 38.65), (32.22, 38.62), (33.28, 38.66),
                        (33.60, 39.25), (33.36, 39.67), (33.52, 40.04),
                        (32.70, 40.27), (31.63, 40.02), (31.25, 39.48)])
    # Core Cappadocia follows the attested Tyana–Mazaca–Melitene axis. Do
    # not treat the northern Pontic changes as part of the 17 AD annexation.
    cappadocian = Polygon([(34.22, 37.82), (34.75, 37.40), (35.45, 37.59),
                           (36.37, 37.76), (37.58, 37.92), (38.53, 38.18),
                           (38.63, 38.65), (37.66, 39.03), (36.57, 39.19),
                           (35.87, 39.38), (35.00, 39.36), (34.42, 38.92)])
    g = polygonal(final.intersection(galatian))
    c = polygonal(final.intersection(cappadocian).difference(g))
    unknown = polygonal(final.difference(union_all([g, c])))
    for n, loc, region in [('Ancyra', (32.86, 39.94), g), ('Gordion', (31.99, 39.65), g),
                           ('Pessinus', (31.58, 39.33), g), ('Caesarea Mazaca', (35.49, 38.73), c),
                           ('Tyana', (34.56, 37.84), c), ('Melitene', (38.35, 38.35), c)]:
        assert region.covers(Point(*loc)), n
    assert unknown.covers(Point(35.05, 39.87)), 'Keep the Tavium sector out of both dated cores'
    assert area(g) > 18_000 and area(c) > 28_000 and area(unknown) > 50_000
    assert all(a.intersection(b).area < 1e-10 for a, b in ((g, c), (g, unknown), (c, unknown)))
    assert union_all([g, c, unknown]).symmetric_difference(final).area < 1e-9
    out = [feature('Galatia · Augustan core', -25, 'Augustus', 'Empire', g,
                   'Conservative core around Ancyra, Gordion and Pessinus. Augustus annexed Amyntas’s kingdom in 25 BC; the full province and its subsequent changes are not reconstructed.', 'Galatia'),
           feature('Cappadocia · Tiberian core', 17, 'Tiberius', 'Empire', c,
                   'Core around Tyana, Mazaca and Melitene. Rome annexed the kingdom in AD 17; this mask does not include later changes in the Pontic districts.', 'Cappadocia'),
           feature('Inland Anatolia · remainder', -6, 'Augustus', 'Empire', unknown,
                   'The Anatolian interior around the Augustan Galatian and Tiberian Cappadocian cores. Paphlagonia was attached to Galatia in 6 BC and the inland Pontic districts follow by AD 64; the date shown is the earliest defensible one for most of this shape. A schematic display mask inside the inherited story area and the AWMC outline, not a surveyed boundary.', '')]
    for f in out[:2]:
        p = max(parts(shape(f['geometry']), 'Polygon'), key=area).representative_point()
        f['properties']['labelPoint'] = [p.x, p.y]
    # Continue prior trim along the Danube without treating the modern river
    # centreline as an ancient province line or adding northern bridgeheads.
    for name, year, label in [('Pannonia Superior', 9, 'Pannonia Superior'),
                              ('Moesia Inferior', 6, 'Moesia Inferior')]:
        geom = polygonal(raw[name].intersection(late))
        assert 400 < area(raw[name].difference(geom)) < 1300
        out.append(feature(name + ' · Danube extent', year, 'Augustus', 'Empire', geom,
                           'Legacy story timing and approximate inner seam. Where the inherited shape exceeded the AWMC AD 117 outer line it is trimmed, without inferring site-by-site dates or bridgehead areas.', label))
    return out

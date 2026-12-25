"""Schematic Pamphylian plain and AD 117 central frontier trims."""
from shapely import union_all
from shapely.geometry import Point, Polygon, shape

REPLACED = ['Lycia et Pamphylia', 'Germania Superior', 'Raetia', 'Noricum', 'Pannonia Inferior']


def build_central(original, early, late, polygonal, area, feature):
    raw = {f['properties']['name']: polygonal(shape(f['geometry'])) for f in original}
    # Oxford describes the secure core as the coastal plain between Antalya
    # and Side. Approximate only the coastal belt around those sites, omit the
    # uplands, and use AWMC for the coast. This is a display mask, not a survey.
    plain = Polygon([(30.69, 36.77), (30.69, 36.94), (30.88, 37.02),
                     (31.15, 37.02), (31.32, 36.97), (31.44, 36.92),
                     (31.44, 36.69), (30.69, 36.69)])
    old = raw['Lycia et Pamphylia']
    coast = polygonal(old.intersection(plain).intersection(early).intersection(late)
                      .difference(union_all([raw['Asia'], raw['Cilicia'], raw['Galatia et Cappadocia']])))
    assert coast.covers(Point(31 + 10/60 + 24.41/3600, 36 + 56/60 + 17.83/3600))  # Aspendos
    assert coast.covers(Point(30.85, 36.96))  # Perge area
    assert not coast.covers(Point(29.32, 36.36))  # Lycian Xanthos
    assert not coast.covers(Point(31.18, 37.2))  # highlands
    assert 500 < area(coast) < 3500
    rest = polygonal(old.intersection(late).difference(coast))
    assert coast.intersection(rest).area < 1e-10
    out = [
        feature('Pamphylia · Republican coastal plain', -79, 'Rome', 'Republic', coast,
                'Conservative Antalya–Aspendos plain within the AWMC anchors and existing story seams. Already Roman before the dashboard starts; 79 BC is a visibility limit, not a conquest date.', 'Pamphylia'),
        feature('Lycia et Pamphylia · provincial remainder', 43, 'Claudius', 'Empire', rest,
                'Lycia was annexed under Claudius in AD 43. The later schematic footprint stays inside AWMC and excludes the earlier Pamphylian core; internal divisions and acquisition dates are approximate.', 'Lycia'),
    ]
    # Keep source-derived AD 117 outer limits, never borrow the later finished
    # German limes. Preserve old internal lines and existing story attribution.
    for n, y, ruler in [('Germania Superior', 90, 'Domitian'), ('Raetia', -15, 'Augustus'),
                         ('Noricum', -15, 'Augustus'), ('Pannonia Inferior', 9, 'Augustus')]:
        g = polygonal(raw[n].intersection(late))
        assert 400 < area(raw[n].difference(g)) < 3000
        out.append(feature(n + ' · schematic extent', y, ruler, 'Empire', g,
                           'Legacy internal division and timeline, constrained to the AWMC AD 117 outer outline. This is not a reconstruction of the year-by-year frontier or of later fortifications.', n))
    return out

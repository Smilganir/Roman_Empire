"""Coastal Cyrenaica and Claudian Mauretania in the regional story patch."""
from shapely import union_all
from shapely.geometry import Point, shape


REPLACED = ['Creta et Cyrene', 'Aegyptus', 'Mauretania Caesariensis', 'Mauretania Tingitana']


def build_north_africa(original, early, late, polygonal, parts, area, feature):
    src = {f['properties']['name']: polygonal(shape(f['geometry'])) for f in original
           if f['properties']['name'] in REPLACED}
    cyrene = Point(21.858, 32.824)
    old_combined = list(parts(src['Creta et Cyrene'], 'Polygon'))
    old_libya = next(p for p in old_combined if p.covers(cyrene))
    old_crete = next(p for p in old_combined if p.covers(Point(24.95, 35.29)))
    coastal_anchor = next(p for p in parts(early, 'Polygon') if p.covers(cyrene))
    coastal = polygonal(coastal_anchor.intersection(late))
    egypt = polygonal(src['Aegyptus'].difference(coastal))
    late_cyrene = polygonal(old_libya.intersection(late).difference(coastal))
    maur = [polygonal(src[name].intersection(late)) for name in REPLACED[2:]]
    assert abs(area(coastal) - area(coastal_anchor)) < 1e-4
    assert coastal.covers(Point(20.068, 32.1)), 'The Cyrenaican coast includes Berenice inland of the coastline'
    assert not coastal.covers(Point(23.978, 32.06)), 'Do not pull the Egyptian-side land into the coastal Cyrene component'
    assert egypt.covers(Point(29.91, 31.18)), 'Egypt away from the Cyrene seam must be kept'
    assert area(egypt.intersection(coastal)) < 1e-6
    assert area(egypt.intersection(late_cyrene)) < 1e-6
    assert area(old_libya.intersection(late).difference(union_all([coastal, late_cyrene]))) < 1e-4
    assert all(area(g.intersection(early)) < 1e-5 for g in maur), 'No Mauretanian province at the c. 60 BC anchor'
    assert maur[0].covers(Point(2.19, 36.58)) and maur[1].covers(Point(-5.55, 34.07))
    assert all(area(g.difference(late)) < 1e-5 for g in [coastal, late_cyrene, *maur])
    first = feature('Cyrenaica · Republican coast', -67, 'Rome', 'Republic', coastal,
                    'Roman administration attested by 67 BC; coastal footprint from c. 60 BC AWMC. The 96 BC bequest is not the same as provincial occupation. The shape stops before the disputed transfer period, without inferring a territorial loss.', 'Cyrenaica')
    first['properties']['territoryVisibleUntil'] = -37
    result = [
        first,
        feature('Cyrenaica · Augustan restoration', -27, 'Augustus', 'Empire', coastal,
                'The coastal shape returns when Augustus restored the combined province in 27 BC. Earlier AWMC coastal footprint retained as a conservative core; no exact 27 BC line claimed.', 'Cyrenaica'),
        feature('Cyrenaica · extent by AD 117', 117, None, None, late_cyrene,
                'Later footprint within AWMC and the former Cyrenaica story region, without an assigned acquisition date or ruler.'),
        feature('Crete', -67, 'Rome', 'Republic', old_crete,
                'Legacy Crete geometry and date are preserved as the island portion of the old combined feature. The transfer note and exclusions in this pass apply only to Cyrenaica.'),
        feature('Aegyptus', -30, 'Augustus', 'Empire', egypt,
                'Existing Egypt geometry, ruler and date retained. The only cut is the coastal Cyrenaican component that AWMC keeps separate at c. 60 BC.'),
    ]
    for name, geometry in zip(REPLACED[2:], maur):
        result.append(feature(name, 42, 'Claudius', 'Empire', geometry,
                              'Displayed by about AD 42, after the Claudian campaigns and provincial organization. Legacy internal division clipped to the AWMC AD 117 footprint. Earlier client rule and isolated Roman colonies are not treated as province-wide annexation.'))
    return result

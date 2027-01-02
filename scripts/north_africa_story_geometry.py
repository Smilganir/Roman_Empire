"""Coastal Cyrenaica and Claudian Mauretania in the regional story patch."""
from shapely import union_all
from shapely.geometry import Point, box, shape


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
    # The later outline caps the existing Aegyptus extent. Near Syene, the
    # first cataract is an approximate north/south reference, not a surveyed
    # frontier line. Keep the contested sector out of the annexation fill.
    egypt_total = polygonal(src['Aegyptus'].difference(coastal).intersection(late))
    egypt = polygonal(egypt_total.intersection(box(22, 24.03, 35, 33)))
    egypt_south = polygonal(egypt_total.difference(egypt))
    late_cyrene = polygonal(old_libya.intersection(late).difference(coastal))
    maur = [polygonal(src[name].intersection(late)) for name in REPLACED[2:]]
    assert abs(area(coastal) - area(coastal_anchor)) < 1e-4
    assert coastal.covers(Point(20.068, 32.1)), 'The Cyrenaican coast includes Berenice inland of the coastline'
    assert not coastal.covers(Point(23.978, 32.06)), 'Do not pull the Egyptian-side land into the coastal Cyrene component'
    assert egypt.covers(Point(29.91, 31.18)), 'Egypt away from the Cyrene seam must be kept'
    assert egypt.covers(Point(32.8998, 24.0926)), 'Keep the Syene vicinity in the early core'
    assert egypt_south.covers(Point(32.888, 23.629)), 'Do not backdate the territory south of the cataract'
    assert egypt.union(egypt_south).symmetric_difference(egypt_total).area < 1e-9
    assert area(egypt_total.difference(late)) < 1e-6
    assert area(egypt.intersection(coastal)) < 1e-6
    assert area(egypt.intersection(late_cyrene)) < 1e-6
    assert area(old_libya.intersection(late).difference(union_all([coastal, late_cyrene]))) < 1e-4
    assert all(area(g.intersection(early)) < 1e-5 for g in maur), 'No Mauretanian province at the c. 60 BC anchor'
    assert maur[0].covers(Point(2.19, 36.58)) and maur[1].covers(Point(-5.55, 34.07))
    assert all(area(g.difference(late)) < 1e-5 for g in [coastal, late_cyrene, *maur])
    first = feature('Cyrenaica · Republican coast', -67, 'Rome', 'Republic', coastal,
                    'Roman administration attested by 67 BC; coastal footprint from c. 60 BC AWMC. The 96 BC bequest is not the same as provincial occupation. The shape stops before the disputed transfer period, without inferring a territorial loss.', 'Cyrenaica')
    first['properties']['territoryVisibleUntil'] = -37
    # The interior and desert follow the province's documented dates, not the
    # AD 117 anchor. It shares the coastal core's gap in the disputed 37-28 BC
    # interval, so it is split the same way.
    late_note = 'The plateau interior and southern desert inside the AWMC outline. Cyrenaica was annexed in 74 BC and joined with Crete in the province of 67 BC; the desert was administered from the coast rather than occupied. Hatched because the inland limit is not attested as a line.'
    late_first = feature('Cyrenaica · later extent', -67, 'Rome', 'Republic', late_cyrene, late_note, '')
    late_first['properties']['territoryVisibleUntil'] = -37
    result = [
        first,
        late_first,
        feature('Cyrenaica · later extent · Augustan restoration', -27, 'Augustus', 'Empire', late_cyrene,
                'The same interior and desert footprint returns with the coastal core when Augustus restored the combined province in 27 BC. No exact 27 BC inland line is claimed.', ''),
        feature('Cyrenaica · Augustan restoration', -27, 'Augustus', 'Empire', coastal,
                'The coastal shape returns when Augustus restored the combined province in 27 BC. Earlier AWMC coastal footprint retained as a conservative core; no exact 27 BC line claimed.', 'Cyrenaica'),
        feature('Crete', -67, 'Rome', 'Republic', old_crete,
                'Legacy Crete geometry and date are preserved as the island portion of the old combined feature. The transfer note and exclusions in this pass apply only to Cyrenaica.'),
        feature('Aegyptus', -30, 'Augustus', 'Empire', egypt,
                'Egypt is annexed in 30 BC. The conservative main province is clipped to the AWMC AD 117 footprint, excluding Cyrenaica and the disputed southern sector below the First Cataract.'),
        feature('Aegyptus · southern extent', -22, 'Augustus', 'Empire', egypt_south,
                'The Dodekaschoinos, from the First Cataract to Hiera Sykaminos (Maharraqa). Held after Petronius’s campaign of 25–22 BC and kept until AD 298; Egypt itself is dated from the 30 BC annexation. Hatched because the exact frontier line is not attested.', ''),
    ]
    for name, geometry in zip(REPLACED[2:], maur):
        result.append(feature(name, 42, 'Claudius', 'Empire', geometry,
                              'Displayed by about AD 42, after the Claudian campaigns and provincial organization. Legacy internal division clipped to the AWMC AD 117 footprint. Earlier client rule and isolated Roman colonies are not treated as province-wide annexation.'))
    return result

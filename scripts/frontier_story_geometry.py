"""Conservative additions for Gaul, Britain, Dacia and the eastern frontier.

Workbook seams are schematic, and AWMC's outlines date only the two
snapshots. A campaign or a named settlement alone does not supply a border.
"""
from shapely import union_all
from shapely.geometry import Point, Polygon, box, shape

GAUL = ['Narbonensis', 'Aquitania', 'Lugdunensis', 'Belgica']
REPLACED = GAUL + ['Britannia', 'Dacia', 'Syria', 'Iudaea', 'Arabia', 'Armenia Mesopotamia']


def build_frontiers(original, early, late, revised, already_replaced, polygonal, parts, area, feature):
    src = {f['properties']['name']: polygonal(shape(f['geometry'])) for f in original}
    stable = union_all([g for k, g in src.items() if k not in REPLACED + already_replaced] +
                       [shape(f['geometry']) for f in revised])
    # Assign genuine overlaps to previously approved and unchanged neighbors.
    # Do not silently edit those neighbors to absorb the corrections.
    stable_late = polygonal(stable.intersection(late))
    out = []

    def add(name, by, leader, group, geom, note, label=None, until=None):
        f = feature(name, by, leader, group, polygonal(geom), note, label)
        if until is not None:
            f['properties']['territoryVisibleUntil'] = until
        g = shape(f['geometry'])
        if label and leader:
            anchor = max(parts(g, 'Polygon'), key=area).representative_point()
            f['properties']['labelPoint'] = [round(anchor.x, 7), round(anchor.y, 7)]
            assert g.covers(Point(f['properties']['labelPoint']))
        out.append(f)
        return g

    def late_within(name):
        return polygonal(src[name].intersection(late).difference(stable_late))

    def covers(g, sites):
        assert all(g.covers(Point(*xy)) for xy in sites), [xy for xy in sites if not g.covers(Point(*xy))]

    gaul_domain = polygonal(union_all([late_within(n) for n in GAUL]))
    gaul_early = add('Narbonensis · Republican province', -121, 'Rome', 'Republic', gaul_domain.intersection(early),
                     'Southern provincial core uses the AWMC c. 60 BC reconstruction in the legacy Gaul zone. Roman campaigns date to the 120s BC; the display does not reconstruct the front in 121 BC.', 'Narbonensis')
    covers(gaul_early, [(3.0,43.18),(1.44,43.59),(4.87,45.52)])
    assigned = gaul_early
    for old in ['Aquitania', 'Lugdunensis', 'Belgica']:
        g = add(f'{old} · after the Gallic Wars', -51, 'Julius Caesar', 'Empire', late_within(old).difference(assigned),
                'Caesar brought much of Gaul under direct Roman control in 58–51 BC. This uses schematic later story divisions, not exact frontiers, conquest years by province, or a claim the named provinces were constituted in 51 BC.', old)
        assigned = union_all([assigned, g])
    gaul_residue = add('Southern Gaul · later extent', -14, 'Augustus', 'Empire', gaul_domain.difference(assigned),
                       'Alpine and Massif districts outside the c. 60 BC core and the schematic Gallic Wars zones. Narbonensis dates from 121 BC and Caesar’s campaigns end in 51 BC; the Alpine districts were organised in 14–13 BC, the latest date inside this shape. Hatched because the internal line is schematic.', '')
    assert gaul_domain.symmetric_difference(union_all([assigned, gaul_residue])).area < 1e-9
    assert gaul_early.difference(early).area < 1e-9

    brit_main = next(g for g in parts(late, 'Polygon') if g.covers(Point(-0.09, 51.51)))
    # Only the mainland component plus small English coastal islands close
    # enough to be associated with it. Isle of Man is not inferred as occupied.
    brit_final = polygonal(union_all([brit_main, *[g for g in parts(late, 'Polygon')
        if area(g) < 500 and g.distance(brit_main) < 0.12]])
        .difference(stable_late))
    # An illustrative southern core behind the broad Exeter–Humber front
    # described by English Heritage, with only the safer side colored.
    # These coordinates are a display mask, not a course of the Fosse Way.
    british_early_mask = Polygon([(-3.55,48), (4,48), (4,53.55), (-0.45,53.55), (-3.55,50.82)])
    british_early = add('Britannia · southern and eastern core', 47, 'Claudius', 'Empire',
                        brit_final.intersection(british_early_mask),
                        'An illustrative south/east occupation core by AD 47, behind the broad Exeter–Humber frontier described by English Heritage. The invasion starts in AD 43; this is not a landing map, an exact line, or a claim that Britain was conquered at once.', 'Britannia')
    covers(british_early, [(0.89,51.89),(-0.09,51.51),(1.33,51.30)])
    assert not any(british_early.covers(Point(*xy)) for xy in [(-2.99,53.19),(-5.08,50.16)])
    british_later = add('Britannia · later extent', 84, 'Domitian', 'Empire', brit_final.difference(british_early),
                        'Wales and northern England outside the AD 47 south-east core. Wales was reduced by c. AD 77 and the north by AD 84 under Agricola; the northern edge here is the AWMC outline, not the Stanegate line of AD 117. Its small islands are not evidence of direct rule on the Isle of Man.', '')
    assert brit_final.symmetric_difference(union_all([british_early,british_later])).area < 1e-9
    assert brit_final.intersection(early).area < 1e-9 and not brit_final.covers(Point(-4.56,54.23))

    dacia = add('Dacia · Trajanic province', 106, 'Trajan', 'Empire', late_within('Dacia'),
                'Dacia became a Roman province after Trajan’s second war in AD 106. This uses the legacy schematic footprint clipped to AWMC AD 117; campaign and fort sites alone do not give a province line.', 'Dacia')
    covers(dacia, [(23.58,46.06),(22.78,45.52),(23.15,47.18)])
    # Only adjacent, isolated omissions from the actual snapshot. Do not use
    # the distance rule as a new border or assign the Moesian side of the seam.
    residual = polygonal(late.difference(stable_late).difference(union_all([src[n] for n in REPLACED])))
    dacia_extensions = [g for g in parts(residual, 'Polygon') if g.bounds[0] > 21 and g.bounds[2] < 27
                        and g.bounds[1] > 44.6 and g.bounds[3] < 48 and area(g) >= 100
                        and g.boundary.intersection(src['Dacia'].boundary).length > 0.5]
    # The isolated Dacian-side gaps have no defensible date of their own, so they
    # are left to the AD 117 comparison fill rather than entering the story layer
    # at the last anchor.
    assert all(area(g) > 100 for g in dacia_extensions)

    syria = add('Syria · Pompeian core', -64, 'Pompey the Great', 'Republic', late_within('Syria').intersection(early),
                'Pompey annexed Syria in 64 BC. The c. 60 BC outline is used in the distinct legacy Syria footprint; nearby client territories are not assigned to Pompey on that basis.', 'Syria')
    covers(syria, [(36.16,36.20)])
    add('Syria · later extent', 37, 'Tiberius', 'Empire', late_within('Syria').difference(syria),
        'The Syrian interior and steppe inside the AWMC outline. The province dates from 64 BC; the desert interior around Palmyra came under direct Roman administration under Tiberius, 14–37, which is the date shown. Hatched because the inland limit is not attested as a line.', '')
    judaea = late_within('Iudaea')
    # Keep the north outside the illustrative first province. The legacy
    # footprint extends to Galilee, a separate client tetrarchy in AD 6.
    judaea_core = polygonal(judaea.intersection(box(33,30,36,32.48)))
    covers(judaea_core, [(35.234,31.78),(35.19,32.27),(35.1,31.53)])
    assert not judaea_core.covers(Point(35.28,32.75))
    add('Judaea · first direct administration', 6, 'Augustus', 'Empire', judaea_core,
        'Judaea, Samaria and Idumaea came under direct Roman administration in AD 6. The illustrative core excludes Galilee. It is not a map of the client period or the exact boundary.', 'Judaea', until=41)
    add('Judaea · direct administration resumes', 44, 'Claudius', 'Empire', judaea_core,
        'Direct Roman administration resumed after Agrippa I’s death in AD 44. The same conservative core is shown here, not the full territory of each later administration.', 'Judaea')
    add('Judaea · later extent', 44, 'Claudius', 'Empire', judaea.difference(judaea_core),
        'Galilee and Peraea, the northern zone outside the AD 6 core. They came under direct administration in AD 44 after Agrippa I. The shape is the legacy zone, not a boundary survey.', '')
    arabia = add('Arabia · Nabataean annexation', 106, 'Trajan', 'Empire', late_within('Arabia'),
                 'Rome annexed the Nabataean kingdom in AD 106. The legacy shape is clipped to AWMC AD 117 around its Petra–Bostra axis; this does not reproduce every known dependency or the whole provincial frontier.', 'Arabia')
    covers(arabia, [(35.44,30.32),(36.48,32.52)])
    east = add('Armenia and Mesopotamia · temporary eastern extent', 116, 'Trajan', 'Empire', late_within('Armenia Mesopotamia'),
               'Armenian annexation is documented from AD 114, but the combined shape is shown only from AD 116 and clipped to AWMC AD 117. Campaign locations beyond the outline do not imply permanent provincial rule. Hadrian abandoned major eastern acquisitions after Trajan died. Armenia was annexed in AD 114; northern Mesopotamia was taken in 115-116, and the single sourced polygon covers both.', 'Armenia / Mesopotamia')
    covers(east, [(39.59,40.02),(41.22,37.07)])
    assert not east.covers(Point(44.59,33.09))
    for i,a in enumerate(out):
        g = shape(a['geometry']); p = a['properties']; assert g.difference(late).area < 1e-9, p['name']
        assert g.intersection(stable_late).area < 1e-9, p['name']
        if p['cleanYear'] <= -60: assert g.difference(early).area < 1e-9, p['name']
        for b in out[i+1:]:
            q = b['properties']
            if max(p['cleanYear'], q['cleanYear']) < min(p.get('territoryVisibleUntil',118), q.get('territoryVisibleUntil',118)):
                assert g.intersection(shape(b['geometry'])).area < 1e-9, (p['name'], q['name'])
    return out

"""Approximate Iberian occupation stages from licensed atlas map traces.

This module is used by build_story_borders.py; inputs and source credits are
kept separate from the AWMC inputs. Campaign arrows and province divisions do
not delimit occupation. These display checkpoints are not annual borders.
"""

import numpy as np
from pyproj import Transformer
from shapely import union_all
from shapely.geometry import Point, Polygon, box, shape


REPLACED = ['Baetica', 'Lusitania', 'Tarraconensis']


def trace_masks(src):
    project = Transformer.from_crs(4326, src['georef'], always_xy=True)
    unproject = Transformer.from_crs(src['georef'], 4326, always_xy=True)
    pixels = np.asarray([[x, y, 1] for _, x, y, _, _ in src['gcps']])
    meters = np.asarray([project.transform(lon, lat) for _, _, _, lon, lat in src['gcps']])
    affine, *_ = np.linalg.lstsq(pixels, meters, rcond=None)
    fit_km = np.sqrt(np.square(pixels @ affine - meters).sum() / len(pixels)) / 1000
    assert round(float(fit_km), 3) == 1.290

    def polygon(boundary):
        return Polygon([tuple(round(c, 8) for c in unproject.transform(*(np.asarray([x, y, 1]) @ affine)))
                        for x, y in boundary])

    return tuple(polygon(src[f'occupation{y}Pixels']) for y in (197, 133, 30))


def build_iberia(src, original, early, late, polygonal, parts, area, feature):
    source = {f['properties']['name']: polygonal(shape(f['geometry'])) for f in original
              if f['properties']['name'] in REPLACED + ['Narbonensis', 'Aquitania']}
    # Fix the shared Pyrenees seam at the existing workbook outline, without
    # extending this pass into southern Gaul. Other existing overlaps are not expanded.
    seam = union_all([source[n] for n in REPLACED]).difference(union_all([source['Narbonensis'], source['Aquitania']]))
    # The anchor contains discrete islands. In early periods don't inherit
    # Balearic territory by clipping a mainland mask that crosses the sea.
    island_centres = [Point(2.65, 39.57), Point(4.17, 39.98)]
    island_shapes = [next(p for p in parts(early, 'Polygon') if p.covers(pt)) for pt in island_centres]
    major_islands = polygonal(union_all(island_shapes).intersection(late).intersection(seam))
    # Ibiza and Formentera/Pityuses are not assumed to share the same date as
    # Mallorca and Menorca. Their AWMC extent is attested by c. 60 BC.
    pityuses = polygonal(union_all([p for p in parts(early, 'Polygon') if p.intersects(box(1.0, 38.55, 1.75, 39.35))]).intersection(late).intersection(seam))
    mainland_early = next(p for p in parts(early, 'Polygon') if p.covers(Point(-4.78, 37.88)))
    mainland_late = next(p for p in parts(late, 'Polygon') if p.covers(Point(-4.78, 37.88)))
    # Reuse later attested islets around the main islands only at the later
    # anchor unless a c. 60 outline supports them.
    reconciled_early = polygonal(early.intersection(late).intersection(seam))
    reconciled_late = polygonal(late.intersection(seam))
    mainland_scope_early = polygonal(reconciled_early.intersection(mainland_early))
    mainland_scope_late = polygonal(reconciled_late.intersection(mainland_late))
    start, mid, west = trace_masks(src)
    core = polygonal(mainland_scope_early.intersection(start))
    expansion = polygonal(mainland_scope_early.intersection(mid).difference(core))
    early_named = union_all([core, expansion, major_islands, pityuses])
    by_60 = polygonal(reconciled_early.difference(early_named))
    by_30 = polygonal(mainland_scope_late.intersection(west).difference(reconciled_early))
    # Use the late footprint only in the northern resistance band visible
    # in the atlas. Elsewhere, a late residual is neutral at the AD 117 anchor.
    north = polygonal(mainland_scope_late.intersection(box(-10, 41.85, -1.6, 44)).difference(west).difference(reconciled_early))
    by_117 = polygonal(reconciled_late.difference(reconciled_early).difference(by_30).difference(north))
    # Representative sites for the distinctive additions, including the
    # Numantia siege symbol, which is deliberately outside the earlier green.
    assert core.covers(Point(1.22, 41.145)), 'The mainland just inland from Tarraco belongs in the coastal core'
    assert core.covers(Point(-6.05, 37.44)), 'Italica belongs in the early Guadalquivir core'
    assert expansion.covers(Point(-2.812, 39.885)), 'The Segobriga vicinity belongs in the later inland approximation'
    assert by_60.covers(Point(-2.44, 41.81)), 'Numantia is in the AWMC extent, not the earlier green occupation trace'
    assert by_30.covers(Point(-9.1453, 38.7212)), 'Olisipo should enter in the later western approximation'
    assert north.covers(Point(-3.8, 43.37)), 'Do not backdate the northern resistance zone'
    assert north.covers(Point(-8.45, 43.36)), 'Do not backdate the far northwest'
    pieces = [core, expansion, major_islands, pityuses, by_60, by_30, north, by_117]
    assert all(not g.is_empty for g in pieces), [area(g) for g in pieces]
    assert union_all(pieces[:5]).symmetric_difference(reconciled_early).area < 1e-9
    assert union_all(pieces).symmetric_difference(reconciled_late).area < 1e-9
    assert all(a.intersection(b).area < 1e-9 for i, a in enumerate(pieces) for b in pieces[i+1:]), [(i,j,area(a.intersection(b))) for i,a in enumerate(pieces) for j,b in enumerate(pieces) if j>i and a.intersection(b).area>=1e-9]
    return [
        feature('Hispania · early core', -197, 'Rome', 'Republic', core, 'Occupation sketched by 197 BC: Mediterranean coast and Guadalquivir valley. IGN map 14006 traced and clipped to AWMC; the administrative split is not reconstructed.', 'Hispania'),
        feature('Hispania · inland advance', -133, 'Rome', 'Republic', expansion, 'Additional securely mapped zones by the end of the 155–133 BC period, from IGN map 14007. Campaign routes, siege symbols and indigenous settlement dots are not occupation boundaries.', ''),
        feature('Mallorca and Menorca', -121, 'Rome', 'Republic', major_islands, 'Island footprint from AWMC; shown by 121 BC, the end of the documented 123–121 BC campaign, not backdated to its start.', 'Balearic Islands'),
        feature('Pityuses · by c. 60 BC', -60, None, None, pityuses, 'Visible in AWMC c. 60 BC. No precise transfer year or ruler assigned.'),
        feature('Hispania · extent by c. 60 BC', -60, 'Rome', 'Republic', by_60, 'Remaining mainland and small-island extent shown by the AWMC c. 60 BC anchor. Visibility here is not an acquisition date.', ''),
        feature('Hispania · western extent by c. 30 BC', -30, 'Rome', 'Republic', by_30, 'IGN map 13986 green area traced and clipped to AWMC AD 117. The Republic category represents campaigns over generations, including Brutus in 137 BC and Caesar in 61 BC. The shape shows occupation by c. 30 BC, not a single general, conquest date or earlier frontier.', ''),
        feature('Hispania · northern wars', -19, 'Augustus', 'Empire', north, 'Northern areas outside the c. 30 BC occupation trace in the IGN resistance band, shown after the Cantabrian Wars. The detailed line is approximate; the final extent uses AWMC.', 'Northern Hispania'),
        feature('Hispania · later extent', -19, 'Augustus', 'Empire', by_117, 'Residual AWMC areas inside Iberia, outside the c. 30 BC occupation trace and the northern resistance band. The peninsula was not fully subdued until the Cantabrian Wars ended in 19 BC, which is the date shown. Hatched because these fragments have no attested acquisition of their own.', '')
    ]

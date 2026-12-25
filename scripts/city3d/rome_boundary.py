from geom import OSM
from shapely.geometry import LineString, Polygon, Point
from shapely.ops import unary_union, polygonize
import shapely, math
R=OSM('rome')
kx=math.cos(math.radians(41.9))
M=lambda g: shapely.transform(g, lambda c: c*[111320*kx,110540])
def walls(exclude_vatican=True):
    lines=[]
    for wid,(nds,t) in R.ways.items():
        nm=t.get('name')
        ok = nm in ('Mura Aureliane','Mura gianicolensi') or ((t.get('historic')=='citywalls' or t.get('barrier')=='city_wall') and not nm and t.get('historic')!='castle_wall')
        if not ok: continue
        cs=R.way_coords(wid)
        if len(cs)<2: continue
        l=M(LineString(cs))
        c=l.centroid
        # Vatican (Leonine, 9th c.) walls: west of Castel Sant'Angelo, north-west
        if exclude_vatican and c.x < 12.4645*111320*kx and c.y > 41.9005*110540:
            continue
        lines.append(l)
    return lines
if __name__=='__main__':
    lines=walls()
    u=unary_union(lines)
    print('lines',len(lines))
    for gap in (30,60,100,150):
        b=u.buffer(gap)
        polys=list(b.geoms) if b.geom_type=='MultiPolygon' else [b]
        # filled: polygon including holes -> take exterior and fill holes
        filled=[Polygon(p.exterior) for p in polys]
        big=max(filled,key=lambda p:p.area)
        print('gap',gap,'components',len(polys),'largest km2',round(big.area/1e6,2), 'all',[round(p.area/1e6,2) for p in sorted(filled,key=lambda p:-p.area)[:5]])

def boundary_polygon(close_radius=200):
    u=unary_union(walls())
    closed=u.buffer(close_radius).buffer(-close_radius)  # morphological closing bridges gaps
    polys=list(closed.geoms) if closed.geom_type=='MultiPolygon' else [closed]
    filled=[Polygon(p.exterior) for p in polys]
    big=max(filled,key=lambda p:p.area)
    return big.simplify(8)
if __name__=='__main__':
    for cr in (60,100,150,200,300):
        b=boundary_polygon(cr)
        print('close',cr,'km2',round(b.area/1e6,2), 'bounds',[round(v) for v in b.bounds])

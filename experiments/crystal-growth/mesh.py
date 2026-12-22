"""Exact boundary mesh of a stack of regular hexagonal prisms.
Coordinates use integer corner keys and are shared across adjacent cells.
No geometry interpolated across growth states, no instanced internal faces.
"""
import math
from collections import Counter
CORNERS=((3,1),(0,2),(-3,1),(-3,-1),(0,-2),(3,-1))
NEIGHBORS=((0,1),(-1,1),(-1,0),(0,-1),(1,-1),(1,0))
def boundary(cells,scale=1.0):
    """Input integer axial q,r,z keys. Return positions, polygons."""
    cells=set(cells)
    if not cells: return [],[]
    vertices=[];faces=[];keys={}
    def vertex(key):
        if key not in keys:
            x,y,z=key;keys[key]=len(vertices)
            vertices.append((scale*x/6,scale*y*math.sqrt(3)/6,scale*z/2))
        return keys[key]
    for q,r,z in sorted(cells):
        cx,cy,cz=6*q+3*r,3*r,2*z
        def corner(i,h):
            x,y=CORNERS[i];return vertex((cx+x,cy+y,cz+h))
        if (q,r,z+1) not in cells:faces.append(tuple(corner(i,1) for i in range(6)))
        if (q,r,z-1) not in cells:faces.append(tuple(corner(i,-1) for i in reversed(range(6))))
        for i,(dq,dr) in enumerate(NEIGHBORS):
            if (q+dq,r+dr,z) not in cells:
                j=(i+1)%6;faces.append((corner(i,-1),corner(j,-1),corner(j,1),corner(i,1)))
    return vertices,faces
def diagnostics(vertices,faces):
    import numpy as np
    v=np.array(vertices);edges=Counter();volume=0.
    for face in faces:
        for i,a in enumerate(face):
            b=face[(i+1)%len(face)];edges[tuple(sorted((a,b)))]+=1
        a=v[face[0]]
        for i in range(1,len(face)-1):volume += np.dot(a,np.cross(v[face[i]],v[face[i+1]]))/6.
    return dict(vertices=len(vertices),faces=len(faces),volume=volume,edge_counts=dict(Counter(edges.values())))
if __name__=='__main__':
    for cells in [{(0,0,0)},{(0,0,0),(0,1,0)},{(0,0,0),(0,0,1)},{(0,0,0),(1,0,0),(0,1,0)}]:
        v,f=boundary(cells);d=diagnostics(v,f)
        assert abs(d['volume']-len(cells)*math.sqrt(3)/2)<1e-10
        assert set(d['edge_counts'])=={2}
    print('PASS exact boundary mesh volume and manifold edges on four fixtures')

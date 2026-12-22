"""Inspect actual topology, not only contour coordinates."""
import argparse,json
from pathlib import Path
import numpy as np
from topology import state,decode_edges
def main():
    p=argparse.ArgumentParser();p.add_argument('root',type=Path);p.add_argument('proof',type=Path);a=p.parse_args()
    d=a.root/'barkley96';n=96;rows=[]
    for r in json.loads((d/'flying-hd.json').read_text()):
        s=r['seq'];i=r['pair'];f=np.float32(r['alpha'])
        u=(1-f)*state(d,i,n)+f*state(d,i+1,n)
        e=decode_edges(np.fromfile(d/f'hedge-{s:03d}.u32',dtype='<u4'),n)
        t=np.fromfile(d/f'hindex-{s:03d}.u32',dtype='<u4').reshape(-1,3)
        fa,fb=u.ravel()[e].T;tie=e[:,0]==e[:,1];z=np.divide(.5-fa,fb-fa,out=np.zeros_like(fa),where=~tie)
        q=e.astype(np.int64);xyz=np.stack((q%n,(q//n)%n,q//(n*n)),axis=-1)
        point=xyz[:,0]+(xyz[:,1]-xyz[:,0])*z[:,None]
        pts=point[t];areas=np.linalg.norm(np.cross(pts[:,1]-pts[:,0],pts[:,2]-pts[:,0]),axis=1)
        ep=np.sort(t[:,[[0,1],[1,2],[2,0]]].reshape(-1,2),axis=1)
        unique,count=np.unique(ep,axis=0,return_counts=True)
        boundary=point[unique[count==1]]
        same_plane=((np.abs(boundary[:,0])<1e-5)&(np.abs(boundary[:,1])<1e-5))|((np.abs(boundary[:,0]-(n-1))<1e-5)&(np.abs(boundary[:,1]-(n-1))<1e-5))
        interior=int(np.sum(~np.any(same_plane,axis=1)))
        rows.append(dict(seq=s,triangle_count=len(t),near_degenerate=int(np.count_nonzero(areas<1e-9)),
                         boundary_edges=int(np.sum(count==1)),interior_boundary_edges=interior,nonmanifold_edges=int(np.sum(count>2))))
    result=dict(frames=len(rows),max_nonmanifold=max(r['nonmanifold_edges'] for r in rows),
        max_interior_boundary=max(r['interior_boundary_edges'] for r in rows),
        total_near_degenerate=sum(r['near_degenerate'] for r in rows),rows=rows)
    (a.proof/'mesh-audit.json').write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps({k:v for k,v in result.items() if k!='rows'},indent=2))
if __name__=='__main__':main()

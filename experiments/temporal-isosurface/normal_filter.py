"""Optical normal filtering only: preserve scalar geometry exactly."""
from pathlib import Path
import argparse,json,os
import numpy as np
from scipy.ndimage import gaussian_filter
from topology import decode_edges

def pack_filtered(source,dest,n,sigma,periodic_z):
    a=np.fromfile(source,dtype='<f2').reshape(n,n,n,4)
    u=a[...,0].astype(np.float32)
    q=gaussian_filter(u,sigma=sigma,mode=('wrap','nearest','nearest') if periodic_z else 'nearest')
    dz,dy,dx=np.gradient(q,2/(n-1),edge_order=2)
    a[...,1:]=np.stack((dx,dy,dz),axis=-1).astype('<f2')
    # The exact half scalar bytes are preserved.
    a.tofile(dest)
    assert np.array_equal(a[...,0],np.fromfile(source,dtype='<f2').reshape(n,n,n,4)[...,0])

def main():
    ap=argparse.ArgumentParser();ap.add_argument('root',type=Path);ap.add_argument('--all',action='store_true');args=ap.parse_args()
    base=args.root/'barkley96';n=96
    for sigma in ((.85,) if args.all else (.5,.85,1.2)):
        d=args.root/f'barkley96-s{int(sigma*100):03d}';d.mkdir(exist_ok=True)
        for p in base.iterdir():
            if (args.all and p.name.startswith('state-')) or p.name in ('state-010.f16','state-011.f16'):pack_filtered(p,d/p.name,n,sigma,True)
            elif args.all or p.name in ('meta.json','pair-010.u32','fedge-999.u32','findex-999.u32','recovery-010.f16','recovery-011.f16'):
                if not (d/p.name).exists():(d/p.name).symlink_to(p.resolve())
    # Independent sphere normal check at endpoints: evaluate actual
    # gradient field along exact axis edge intersections of Flying Edges.
    s=args.root/'sphere';n=33;u=np.fromfile(s/'state-000.f16',dtype='<f2').reshape(n,n,n,4)[...,0].astype(np.float32)
    code=np.fromfile(s/'fedge-000.u32',dtype='<u4');e=decode_edges(code,n);fa,fb=u.ravel()[e].T;ties=e[:,0]==e[:,1]
    t=np.divide(.5-fa,fb-fa,out=np.zeros_like(fa),where=~ties)
    ids=e.astype(np.int64);xyz=np.stack((ids%n,(ids//n)%n,ids//(n*n)),axis=-1)
    P=(xyz[:,0]+(xyz[:,1]-xyz[:,0])*t[:,None])*(2/(n-1))-1
    ref=P-np.array([-.2,0,0]);ref/=np.linalg.norm(ref,axis=1)[:,None]
    rows=[]
    for sigma in (0,.5,.85,1.2):
        if sigma:
            q=gaussian_filter(u,sigma=sigma,mode='nearest')
            dz,dy,dx=np.gradient(q,2/(n-1),edge_order=2)
            g=np.stack((dx,dy,dz),axis=-1).astype('<f2').astype(np.float32).reshape(-1,3)
        else:g=np.fromfile(s/'state-000.f16',dtype='<f2').reshape(-1,4)[:,1:].astype(np.float32)
        ga,gb=g[e].transpose(1,0,2)
        estimate=-(ga+(gb-ga)*t[:,None]);estimate/=np.linalg.norm(estimate,axis=1)[:,None]
        angles=np.rad2deg(np.arccos(np.clip((estimate*ref).sum(1),-1,1)))
        rows.append(dict(sigma=sigma,mean_deg=float(angles.mean()),p95_deg=float(np.percentile(angles,95)),max_deg=float(angles.max())))
    print(json.dumps(rows,indent=2))
if __name__=='__main__':main()

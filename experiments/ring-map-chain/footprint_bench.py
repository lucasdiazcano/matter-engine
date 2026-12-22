"""Independent 4x4x4 subvoxel material integral, same represented flow chain.
This tests density reconstruction, not complete lighting or real camera integration.
"""
import numpy as np
import json,time
from pathlib import Path
from billow_ring import *
from chain import compose,lip_bound
from mip_density import build_mips,filtered_sample
from anisotropic_density import anisotropic_sample

def run():
    chain=[]
    for p in sorted(Path('billow_renders').glob('submap-*.npy')):
        a,b=map(int,p.stem.split('-')[1:]);d=np.load(p)
        if b<=35:chain.append((a,b,d,lip_bound(d)))
    atlas=np.array(original_atlas(144),np.float32);P=viewgrid(128)
    mapped=compose(chain,P)
    raw=cloud_sample(atlas,mapped)
    iso,lod=filtered_sample(build_mips(atlas),mapped)
    ani,stats=anisotropic_sample(atlas,mapped)
    rng=np.random.default_rng(63)
    mask=(raw.sum(axis=0)>.03)&(lod>1.)
    cand=np.flatnonzero(mask)
    inds=rng.choice(cand,size=min(3000,len(cand)),replace=False)
    coords=P.reshape(3,-1)[:,inds]
    bases=[P[:,1,0,0]-P[:,0,0,0],P[:,0,1,0]-P[:,0,0,0],P[:,0,0,1]-P[:,0,0,0]]
    # Evaluate exact composed map at independently placed world coordinates.
    N=len(inds);ref=np.zeros((2,N),np.float64)
    for i in range(4):
        for j in range(4):
            for k in range(4):
                delta=sum(bases[a]*((b+.5)/4-.5) for a,b in enumerate((i,j,k)))
                q=coords+delta[:,None]
                ref+=cloud_sample(atlas,compose(chain,q))
    ref/=64
    result={'points':len(inds),'coverage':stats}
    for label,q in [('raw',raw),('isotropic',iso),('anisotropic',ani)]:
        candidate=q.reshape(2,-1)[:,inds]
        e=candidate-ref
        result[label]={'mae':float(np.mean(abs(e))),'rmse':float(np.sqrt(np.mean(e*e))),'p95_abs':float(np.quantile(abs(e),.95)),
                       'std_ratio':float(np.std(candidate)/np.std(ref))}
    print(json.dumps(result,indent=2));Path('footprint-bench.json').write_text(json.dumps(result,indent=2))
if __name__=='__main__':run()

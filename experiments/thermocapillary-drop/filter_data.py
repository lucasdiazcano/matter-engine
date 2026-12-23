"""No-flux, exactly mass-preserving integer reconstruction filter.
This is a display prefilter on quantized cell samples, NOT physical diffusion
or a time stepping solver. Every signed face exchange is antisymmetric.
"""
import pathlib,json,time
import numpy as np

def smooth(volume,mask,passes=6):
    if not 0<=passes<=16 or volume.dtype!=np.uint8 or volume.shape[:3]!=mask.shape or mask.dtype!=np.bool_ or np.any(volume[~mask]):raise ValueError("invalid filter")
    q=volume.astype(np.int16)
    for _ in range(passes):
        ds=np.zeros_like(q)
        for axis in range(3):
            lo=[slice(None)]*3;hi=list(lo);lo[axis]=slice(None,-1);hi[axis]=slice(1,None)
            lo,hi=tuple(lo),tuple(hi)
            a,b=q[lo],q[hi]
            # trunc toward zero, alpha=1/8 <=1/6, so no donor can
            # send more than 6/8 of its amount in one synchronous pass.
            flux=np.trunc((b-a)/8).astype(np.int16)
            flux*= (mask[lo]&mask[hi])[...,None]
            ds[lo]+=flux;ds[hi]-=flux
        q+=ds
    assert q.min()>=0 and q.max()<=255
    assert np.array_equal(q.sum(axis=(0,1,2)),volume.sum(axis=(0,1,2)))
    return q.astype(np.uint8)

if __name__=="__main__":
    D=pathlib.Path("data");F=pathlib.Path("filtered");F.mkdir(exist_ok=True)
    m=json.loads((D/'manifest.json').read_text());n=m["grid"];a=(np.arange(n)+.5)*2/n-1
    z,y,x=np.meshgrid(a,a,a,indexing='ij',sparse=True);mask=x*x+y*y+z*z<1
    start=time.perf_counter();changed=[];allmass=[];files=sorted(D.glob('*.bin'))
    for p in files:
        q=np.fromfile(p,dtype=np.uint8).reshape(n,n,n,2);f=smooth(q,mask)
        (F/p.name).write_bytes(f.tobytes())
        changed.append(int(np.count_nonzero(q!=f)));allmass.append(q.sum(axis=(0,1,2)).tolist())
    stats=dict(grid=n,passes=6,frames=len(files),mass_integer_exact=True,minimum_changed_channels=min(changed),maximum_changed_channels=max(changed),
        sampled_mass_drift=np.max(np.abs(np.array(allmass)/np.array(allmass[0])-1),axis=0).tolist(),seconds=time.perf_counter()-start)
    pathlib.Path("filter-metrics.json").write_text(json.dumps(stats,indent=2)+'\n');print(stats)

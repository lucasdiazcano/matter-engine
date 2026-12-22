"""Precompute interval support and corner gradients. No solver rerun."""
from __future__ import annotations
import argparse, json, hashlib, time
from pathlib import Path
import numpy as np

TETS=np.array([[0,1,3,7],[0,1,5,7],[0,2,3,7],[0,2,6,7],[0,4,5,7],[0,4,6,7]],np.int32)
CORNERS=np.array([[i&1,(i>>1)&1,(i>>2)&1] for i in range(8)],np.int32)
ISO=.5

def corners(field):
    n=field.shape[0]-1
    return [field[z:z+n,y:y+n,x:x+n] for x,y,z in CORNERS]

def support(low,high,iso=ISO):
    """Each support bit covers the entire temporal interval."""
    if low.shape!=high.shape or low.ndim!=3 or len(set(low.shape))!=1 or not np.isfinite(low).all() or not np.isfinite(high).all() or np.any(low>high):
        raise ValueError('finite ordered cubic field bounds required')
    L,H=corners(low),corners(high)
    parts=[]
    # cell id = z*(n-1)^2 + y*(n-1) + x; tetra id is least significant.
    for i,t in enumerate(TETS):
        a=np.minimum.reduce([L[j] for j in t]);b=np.maximum.reduce([H[j] for j in t])
        q=np.flatnonzero((a<iso)&(b>=iso))
        parts.append((q*6+i).astype('<u4'))
    return np.sort(np.concatenate(parts))

def active(field,iso=ISO):
    return support(field,field,iso)

def pack_state(u,out):
    # Gradients in normalized scene coordinates. Spatial derivative
    # is taken on the actual stored scalar grid; temporal blending of
    # corner gradient commutes with this linear difference operator.
    u=np.asarray(u,np.float32)
    if not np.isfinite(u).all():raise ValueError('nonfinite field')
    uq=u.astype('<f2').astype(np.float32)
    dz,dy,dx=np.gradient(uq,2/(u.shape[0]-1),edge_order=2)
    packed=np.stack((uq,dx,dy,dz),axis=-1).astype('<f2')
    packed.tofile(out)
    err=float(np.max(abs(u-uq)))
    return packed[...,0].astype(np.float32),err

def pack_case(name,fields,out,model_times,recovery=None):
    folder=out/name;folder.mkdir(parents=True,exist_ok=True)
    meta=dict(name=name,n=fields[0].shape[0],times=model_times,states=[],pairs=[])
    prev=None
    for i,u in enumerate(fields):
        t=time.perf_counter()
        q,e=pack_state(u,folder/f'state-{i:03d}.f16')
        rv=np.zeros_like(u,dtype=np.float32) if recovery is None else recovery[i]
        assert rv.shape==u.shape and np.isfinite(rv).all()
        rv.astype('<f2').tofile(folder/f'recovery-{i:03d}.f16')
        meta['states'].append(dict(index=i,max_abs_quantization=e,sha256=hashlib.sha256((folder/f'state-{i:03d}.f16').read_bytes()).hexdigest()))
        if prev is not None:
            lo=np.minimum(prev,q);hi=np.maximum(prev,q)
            cand=support(lo,hi)
            cand.tofile(folder/f'pair-{i-1:03d}.u32')
            assert np.all(cand[1:]>cand[:-1])
            cc=[]
            for a in (0,.25,.5,.75,1):
                exact=active(prev*(1-a)+q*a)
                pos=np.searchsorted(cand,exact)
                assert np.all(pos<len(cand)) and np.all(cand[pos]==exact)
                cc.append(len(exact))
            meta['pairs'].append(dict(index=i-1,candidates=len(cand),actual_counts=cc,bytes=cand.nbytes,seconds=time.perf_counter()-t,sha256=hashlib.sha256((folder/f'pair-{i-1:03d}.u32').read_bytes()).hexdigest()))
        prev=q
    (folder/'meta.json').write_text(json.dumps(meta,indent=2)+'\n')
    return meta

def main():
    p=argparse.ArgumentParser()
    p.add_argument('source',type=Path);p.add_argument('out',type=Path)
    p.add_argument('--stride',type=int,default=1)
    args=p.parse_args()
    prm=json.loads((args.source/'parameters.json').read_text())
    timing=json.loads((args.source/'timing.json').read_text())
    expected=dict(n=96,nz=96,snapshots=61,twist=1,duration=12,mode='broken',length=40,a=.55,b=.05,epsilon=.02,D=1)
    if args.stride!=1 or any(prm[k]!=v for k,v in expected.items()) or timing['precision_bits']!=64 or timing['stencil']!=7:
        raise ValueError('expected the pinned 96³ float64 solver trajectory at native .2 model-time samples')
    idx=list(range(30,61,args.stride))
    states=[np.fromfile(args.source/f'state-{i:04d}.f32',dtype='<f4').reshape(2,96,96,96) for i in idx]
    raw=[x[0] for x in states];recovery=[x[1] for x in states]
    # baseline average of full field, matching previous display reconstruction.
    coarse=[a.reshape(48,2,48,2,48,2).mean(axis=(1,3,5)) for a in raw]
    times=[i*.2 for i in idx]
    z,y,x=np.mgrid[-1:1:33j,-1:1:33j,-1:1:33j].astype(np.float32)
    sphere=[.5+.45-np.sqrt((x-cx)**2+y*y+z*z) for cx in (-.2,.2)]
    # Independent manufactured topology event: birth of a small sphere
    # from a negative field, passing through zero inside the interval.
    birth=[np.full_like(x,-.2),.5+.35-np.sqrt(x*x+y*y+z*z)]
    coarse_v=[v.reshape(48,2,48,2,48,2).mean(axis=(1,3,5)) for v in recovery]
    cases=[('sphere',sphere,[0,1],None),('birth',birth,[0,1],None),('barkley48',coarse,times,coarse_v),('barkley96',raw,times,recovery)]
    out={}
    for name,fields,ts,recovery_values in cases:
        t=time.perf_counter();m=pack_case(name,fields,args.out,ts,recovery_values)
        out[name]=dict(n=m['n'],pairs=len(m['pairs']),candidate_min=min(c['candidates'] for c in m['pairs']),candidate_max=max(c['candidates'] for c in m['pairs']),mean_bytes=float(np.mean([c['bytes'] for c in m['pairs']])),max_quantization=max(s['max_abs_quantization'] for s in m['states']),seconds=time.perf_counter()-t)
        print(name,out[name],flush=True)
    (args.out/'pack-summary.json').write_text(json.dumps(out,indent=2)+'\n')
if __name__=='__main__':main()

"""Index unique lattice edges at an exact display-time topology.

Connectivity may change at any corner crossing: these index lists are
valid only for their declared scalar interpolation time. No morphing
across changing topology. The GPU computes each exact edge crossing.
"""
from __future__ import annotations
import argparse, json, time, hashlib
from pathlib import Path
import numpy as np
from pack import TETS,CORNERS,ISO

def state(folder,i,n):
    return np.fromfile(folder/f'state-{i:03d}.f16',dtype='<f2').reshape(n,n,n,4)[...,0].astype(np.float32)

def vertices(candidates,n):
    cells=candidates//6
    m=n-1
    base=np.stack([cells%m,(cells//m)%m,cells//(m*m)],axis=1).astype(np.int32)
    corners=base[:,None,:]+CORNERS[TETS[candidates%6]]
    ids=corners[...,0]+n*(corners[...,1]+n*corners[...,2])
    return ids.astype(np.uint32),corners

def classify(ids,u,iso=ISO):
    vals=u.ravel()[ids]
    inside=vals>=iso
    # Ascending indices, just like vertex shader.
    v=np.broadcast_to(np.arange(4,dtype=np.int32),inside.shape)
    ins=np.sort(np.where(inside,v,4),axis=1)
    outs=np.sort(np.where(~inside,v,4),axis=1)
    return vals,ins,outs,inside.sum(axis=1)

def triangles(ids,u,iso=ISO):
    """Return all oriented-independent triangle edge endpoint pairs."""
    vals,ins,outs,n=classify(ids,u,iso)
    # Same six-edge order as shader for cases 1, 2, 3.
    arrays=[]
    for num in (1,2,3):
        mask=n==num
        if not mask.any():continue
        vv=ids[mask];ii=ins[mask];oo=outs[mask];r=np.arange(len(vv))
        if num==1:
            aa=np.repeat(ii[:,0,None],3,axis=1);bb=oo[:,:3]
        elif num==3:
            aa=np.repeat(oo[:,0,None],3,axis=1);bb=ii[:,:3]
        else:
            aa=ii[:,[0,0,1,0,1,1]];bb=oo[:,[0,1,1,0,1,0]]
        ea=vv[r[:,None],aa];eb=vv[r[:,None],bb]
        arrays.append(np.stack((np.minimum(ea,eb),np.maximum(ea,eb)),axis=-1).reshape(-1,3,2))
    return np.concatenate(arrays) if arrays else np.empty((0,3,2),dtype=np.uint32)

def indexed(tri):
    if not len(tri):return np.empty((0,2),dtype='<u4'),np.empty((0,),dtype='<u4')
    pairs=tri.reshape(-1,2).astype(np.uint64)
    keys=(pairs[:,0]<<32)|pairs[:,1]
    uniq,inverse=np.unique(keys,return_inverse=True)
    return np.stack((uniq>>32,uniq&0xffffffff),axis=1).astype('<u4'),inverse.astype('<u4')

def compact_indexed(tri,u,n):
    # For exact isovalue ties, an intersection lies precisely on a
    # lattice vertex. Merge all such edge keys into node/node and remove
    # only triangles with repeated vertices (zero geometric area).
    if not len(tri):return np.empty(0,dtype='<u4'),np.empty(0,dtype='<u4'),0
    t=tri.copy()
    v=u.ravel()
    qa=v[t[...,0]]==ISO;qb=v[t[...,1]]==ISO
    t[...,1]=np.where(qa,t[...,0],t[...,1])
    t[...,0]=np.where(qb,t[...,1],t[...,0])
    e,ix=indexed(t)
    ti=ix.reshape(-1,3)
    keep=(ti[:,0]!=ti[:,1])&(ti[:,0]!=ti[:,2])&(ti[:,1]!=ti[:,2])
    removed=int((~keep).sum())
    ti=ti[keep].reshape(-1)
    used,compact=np.unique(ti,return_inverse=True)
    e=e[used];ix=compact.astype('<u4')
    ids=e.astype(np.int64)
    xyz=np.stack((ids%n,(ids//n)%n,ids//(n*n)),axis=-1)
    delta=xyz[:,1]-xyz[:,0];assert np.all((0<=delta)&(delta<=1))
    direction=delta[:,0]|(delta[:,1]<<1)|(delta[:,2]<<2)
    code=((ids[:,0]<<3)|direction).astype('<u4')
    return code,ix,removed

def decode_edges(code,n):
    a=code.astype(np.uint32)>>3
    d=code.astype(np.uint32)&7
    b=a+(d&1)+n*((d>>1)&1)+n*n*((d>>2)&1)
    return np.stack((a,b),axis=1)

def frame(folder,meta,seq,pair,a):
    start=time.perf_counter();n=meta['n']
    u0=state(folder,pair,n);u1=state(folder,pair+1,n)
    u=(1-np.float32(a))*u0+np.float32(a)*u1
    cand=np.fromfile(folder/f'pair-{pair:03d}.u32',dtype='<u4')
    ids,_=vertices(cand,n)
    tri=triangles(ids,u)
    codes,ix,removed=compact_indexed(tri,u,n)
    e=decode_edges(codes,n)
    assert len(ix)%3==0 and (not len(ix) or ix.max()<len(e))
    if len(e):
        fa,fb=u.ravel()[e].T
        tie=e[:,0]==e[:,1]
        assert np.all(((fa<ISO)!=(fb<ISO))|((fa==ISO)&tie))
        frac=np.divide(ISO-fa,fb-fa,out=np.zeros_like(fa),where=~tie)
        assert np.all((frac>=0)&(frac<=1)) and np.all(np.isfinite(frac))
    codes.tofile(folder/f'edge-{seq:03d}.u32');ix.tofile(folder/f'index-{seq:03d}.u32')
    return dict(seq=seq,pair=pair,alpha=a,vertices=len(e),triangles=len(ix)//3,candidates=len(cand),
                bytes=codes.nbytes+ix.nbytes,removed_zero_area_ties=removed,seconds=time.perf_counter()-start)

def main():
    p=argparse.ArgumentParser();p.add_argument('root',type=Path);p.add_argument('--frames',type=int,default=48)
    args=p.parse_args()
    for name in ('sphere','birth','barkley48','barkley96'):
        folder=args.root/name;m=json.loads((folder/'meta.json').read_text());count=args.frames if name.startswith('barkley') else 9
        # Sample the six model units uniformly, last endpoint exclusive:
        # exact frame time topology regenerated rather than fixed morph.
        frames=[]
        for s in range(count):
            coord=len(m['pairs'])*s/count;pair=min(len(m['pairs'])-1,int(coord));a=coord-pair
            frames.append(frame(folder,m,s,pair,a))
        # Add the exact pair10,.5 benchmark, independent of playback time.
        if name.startswith('barkley'):frames.append(frame(folder,m,999,10,.5))
        (folder/'topology.json').write_text(json.dumps(frames,indent=2)+'\n')
        print(name,'frames',len(frames),'tri range',min(f['triangles'] for f in frames),max(f['triangles'] for f in frames),'mean MB',np.mean([f['bytes'] for f in frames])/1e6,'median CPU sec',np.median([f['seconds'] for f in frames]),flush=True)
if __name__=='__main__':main()

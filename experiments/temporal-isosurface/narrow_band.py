"""Sign-preserving narrow-band encoding for exact half-field iso geometry.

Across each temporal pair, mark both nodes of every axis-aligned edge
whose four endpoint values straddle the isolevel. Each native state keeps
the union of the masks of its adjacent intervals. Unmarked values can be
monotonically quantized without changing any crossing, and all potentially
crossing edges retain both exact endpoint values at both times.
"""
from __future__ import annotations
import argparse,gzip,json,struct,time
from pathlib import Path
import numpy as np
from scipy.ndimage import maximum_filter,gaussian_filter
from quantization import crossings
ISO=.5
MAGIC=b'NB02'

def edge_mask(a,b,iso=ISO):
    if a.ndim!=3 or a.shape!=b.shape or len(set(a.shape))!=1 or not np.isfinite(a).all() or not np.isfinite(b).all():
        raise ValueError('cubic finite fields required')
    lo=np.minimum(a,b);hi=np.maximum(a,b)
    mask=np.zeros(a.shape,dtype=bool)
    for dim in range(3):
        l=[slice(None)]*3;r=l.copy();l[dim]=slice(None,-1);r[dim]=slice(1,None)
        l,r=tuple(l),tuple(r)
        possible=(np.minimum(lo[l],lo[r])<iso)&(np.maximum(hi[l],hi[r])>=iso)
        mask[l]|=possible;mask[r]|=possible
    return mask

def quant(u):
    if not np.isfinite(u).all() or np.min(u)<0 or np.max(u)>1:raise ValueError('expected unit interval')
    return np.rint(u.astype(np.float32)*255).astype(np.uint8)

def threshold_quant(u,iso):
    x=u.astype(np.float32);iso=np.float32(iso)
    if not .001<=iso<=.999 or not np.isfinite(x).all() or x.min()<0 or x.max()>1:raise ValueError('bad threshold or field')
    q=np.where(x<iso,np.minimum(127,np.floor(x*128/iso)),128+np.rint((x-iso)*127/(1-iso))).astype(np.uint8)
    return q

def threshold_decode(q,iso):
    x=q.astype(np.float32);iso=np.float32(iso)
    return np.where(q<128,(x+.5)*iso/128,iso+(x-128)*(1-iso)/127).astype(np.float32)

def encode(u,v,mask,iso=ISO):
    if u.shape!=v.shape or u.shape!=mask.shape or u.ndim!=3 or len(set(u.shape))!=1 or mask.dtype!=bool:
        raise ValueError('shape mismatch')
    n=u.shape[0]
    if not 2<=n<=256:raise ValueError('bad dimension')
    h=u.astype('<f2')
    if not np.array_equal(u,h.astype(np.float32)):raise ValueError('primary must be the exact half-precision reference used to build the mask')
    uq=threshold_quant(h,iso);vq=quant(v)
    bits=np.packbits(mask.ravel(),bitorder='little')
    payload=MAGIC+struct.pack('<IIf',n,int(mask.sum()),np.float32(iso))+uq.tobytes()+vq.tobytes()+bits.tobytes()+h[mask].tobytes()
    return gzip.compress(payload,compresslevel=6,mtime=0)

def decode(blob,expected_n,iso=ISO):
    if not 2<=expected_n<=256:raise ValueError('unexpected dimension')
    # Bounded inflate; do not use unrestricted gzip.decompress on an
    # arbitrary file in an application.
    import io
    max_size=16+4*expected_n**3+(expected_n**3+7)//8
    with gzip.GzipFile(fileobj=io.BytesIO(blob)) as z:raw=z.read(max_size+1)
    if len(raw)>max_size or raw[:4]!=MAGIC or len(raw)<16:raise ValueError('invalid header')
    n,count,stored_iso=struct.unpack_from('<IIf',raw,4)
    if stored_iso!=np.float32(iso) or not .001<=stored_iso<=.999:raise ValueError('invalid isolevel')
    if n!=expected_n or count>n**3:raise ValueError('invalid extent')
    size=n**3;mbytes=(size+7)//8
    if len(raw)!=16+2*size+mbytes+2*count:raise ValueError('invalid payload')
    uq=np.frombuffer(raw,np.uint8,count=size,offset=16)
    vq=np.frombuffer(raw,np.uint8,count=size,offset=16+size)
    bits=np.frombuffer(raw,np.uint8,count=mbytes,offset=16+2*size)
    mask=np.unpackbits(bits,bitorder='little')
    if np.any(mask[size:]) or int(mask[:size].sum())!=count:raise ValueError('invalid mask')
    mask=mask[:size].astype(bool)
    u=threshold_decode(uq,stored_iso);v=vq.astype(np.float32)/255
    residual=np.frombuffer(raw,dtype='<f2',count=count,offset=16+2*size+mbytes).astype(np.float32)
    if not np.isfinite(residual).all() or np.any((residual<0)|(residual>1)):raise ValueError('invalid residual')
    u[mask]=residual
    return u.reshape((n,n,n)),v.reshape((n,n,n)),mask.reshape((n,n,n))

def grad(u):
    q=gaussian_filter(u,.85,mode=('wrap','nearest','nearest'))
    return np.stack(np.gradient(q,2/(u.shape[0]-1),edge_order=2),axis=-1)

def run(source,field=0,iso=ISO):
    n=96
    # Half-precision is the accepted geometric baseline; no claim that
    # it equals the original Float32 solver at every weak-gradient edge.
    raw=[np.fromfile(source/f'state-{i:04d}.f32',dtype='<f4').reshape(2,n,n,n) for i in range(30,61)]
    iso=np.float32(iso)
    u=[x[field].astype('<f2').astype(np.float32) for x in raw]
    v=[x[1-field] for x in raw]
    intervals=[edge_mask(a,b,iso) for a,b in zip(u,u[1:])]
    baseline_half_primary_aux8=sum(len(gzip.compress(x.astype('<f2').tobytes()+quant(y).tobytes(),compresslevel=6,mtime=0)) for x,y in zip(u,v))
    masks=[(intervals[i-1] if i>0 else np.zeros_like(intervals[0]))|(intervals[i] if i<len(intervals) else np.zeros_like(intervals[0])) for i in range(len(u))]
    rows=[]
    for halo in (0,1,2,4):
        t=time.perf_counter();decoded=[];total=0;fractions=[]
        for x,y,mask in zip(u,v,masks):
            m=maximum_filter(mask,size=2*halo+1,mode=('wrap','nearest','nearest')) if halo else mask
            enc=encode(x,y,m,iso);xr,yr,mr=decode(enc,n,iso)
            assert np.array_equal(mr,m) and np.array_equal(xr[m],x[m])
            assert np.array_equal(xr>=iso,x>=iso)
            total+=len(enc);fractions.append(float(m.mean()));decoded.append(xr)
        # Formal conservative support check on every adjacent pair.
        # Equality on marked nodes and unchanged signs on all nodes is
        # enough for equality of axis crossings at every interpolated time.
        for i,m in enumerate(intervals):
            assert np.array_equal(decoded[i][m],u[i][m])
            assert np.array_equal(decoded[i+1][m],u[i+1][m])
        # Independent interpolation oracle across all pairs for halo0
        # and held-out representative phases for larger halos.
        calls=0;max_err=0.
        sel=range(30) if halo==0 else (0,7,17,29)
        for i in sel:
            for a in (0.,.13,.37,.5,.93,1.):
                q=(1-a)*u[i]+a*u[i+1];r=(1-a)*decoded[i]+a*decoded[i+1]
                qk,qf=crossings(q,iso);rk,rf=crossings(r,iso)
                assert np.array_equal(qk,rk) and np.array_equal(qf,rf),(halo,i,a)
                calls+=1
        # Visual normal filter: separate accuracy from topology.
        # 4-voxel max-filter box covers Gaussian radius3 + derivative1.
        for i in (2,11,19,28):
            m=masks[i]
            g=grad(u[i]);h=grad(decoded[i])
            er=np.linalg.norm(g[m]-h[m],axis=-1)
            max_err=max(max_err,float(er.max()))
        if halo==4:assert max_err==0,max_err
        rows.append(dict(halo=halo,gzip_bytes=total,mean_exact_fraction=float(np.mean(fractions)),
                         max_exact_fraction=max(fractions),verified_interpolated_times=calls,
                         max_gradient_error_at_possible_edge_nodes=max_err,seconds=time.perf_counter()-t))
    return dict(rows=rows,states=len(u),intervals=len(intervals),field=field,isolevel=float(iso),baseline_half_primary_aux8=baseline_half_primary_aux8)

def main():
    p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('out',type=Path);p.add_argument('--field',type=int,choices=(0,1),default=0);p.add_argument('--iso',type=float,default=.5);a=p.parse_args()
    x=run(a.source,a.field,a.iso);a.out.write_text(json.dumps(x,indent=2)+'\n');print(json.dumps(x,indent=2))
if __name__=='__main__':main()

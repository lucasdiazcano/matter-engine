"""Bounded sparse temporal height-map transport for a fixed-topology surface.

All bounds are measured on supplied native snapshots, not continuous time.
Half-float keyframes remain model heights, not rendered pixels; the consumer
may reconstruct the mesh or GPU texture at any documented sample time.
"""
import numpy as np
import math
import argparse
import json
from pathlib import Path


def gradient(u,length):
    n=u.shape[-1]
    k=np.fft.fftfreq(n)*n*2*np.pi/length
    f=np.fft.fft2(u,axes=(-2,-1))
    return np.fft.ifft2(1j*k[None,:]*f,axes=(-2,-1)).real,np.fft.ifft2(1j*k[:,None]*f,axes=(-2,-1)).real


def pack(field,length,eps_height=.0015,eps_slope=.008):
    field=np.asarray(field)
    if (field.ndim!=3 or field.shape[1]!=field.shape[2] or field.shape[1]<4
        or field.shape[0]<2 or field.shape[0]>1024 or field.shape[1]>512
        or field.size>8_388_608
        or field.dtype.kind!='f' or not np.isfinite(field).all()):
        raise ValueError('invalid height sequence')
    if not all(type(a) in (int,float) and math.isfinite(a) and a>0
               for a in (length,eps_height,eps_slope)):
        raise ValueError('invalid bounds')
    q=field.astype(np.float16)
    if not np.isfinite(q).all():raise ValueError('half overflow')
    original=field.astype(np.float64)
    quant=q.astype(np.float64)
    dx,dy=gradient(original,length)
    qx,qy=gradient(quant,length)
    hq=np.max(np.abs(quant-original))
    gq=np.max(np.hypot(qx-dx,qy-dy))
    if hq>eps_height or gq>eps_slope:
        raise ValueError('quantization alone exceeds requested bound')
    keys={0,len(field)-1};intervals=[(0,len(field)-1)]
    while intervals:
        lo,hi=intervals.pop()
        if hi-lo<=1:continue
        a=(np.arange(lo+1,hi)-lo)/(hi-lo)
        a=a[:,None,None]
        # Gradient is linear in height; interpolation after differentiation is equivalent.
        err_h=np.max(np.abs(quant[lo]*(1-a)+quant[hi]*a-original[lo+1:hi]),axis=(1,2))
        gx=qx[lo]*(1-a)+qx[hi]*a-dx[lo+1:hi]
        gy=qy[lo]*(1-a)+qy[hi]*a-dy[lo+1:hi]
        err_g=np.max(np.hypot(gx,gy),axis=(1,2))
        err=np.maximum(err_h/eps_height,err_g/eps_slope)
        index=int(np.argmax(err))
        if err[index]>1:
            mid=lo+1+index;keys.add(mid)
            intervals.extend([(lo,mid),(mid,hi)])
    ids=np.array(sorted(keys),dtype=np.int32)
    return ids,q[ids]


def unpack(ids,keys,count):
    ids=np.asarray(ids);keys=np.asarray(keys)
    if (type(count) is not int or count<2 or count>1024 or ids.ndim!=1 or ids.dtype.kind not in 'iu'
        or len(ids)<2 or len(ids)!=len(keys) or ids[0]!=0 or ids[-1]!=count-1
        or np.any(ids<0) or np.any(ids>=count) or np.any(np.diff(ids.astype(np.int64))<=0)
        or keys.ndim!=3 or keys.dtype!=np.float16
        or keys.shape[1]!=keys.shape[2] or keys.shape[1]>512 or count*keys.shape[1]**2>8_388_608
        or not np.isfinite(keys).all()):
        raise ValueError('invalid compact sequence')
    decoded=np.empty((count,*keys.shape[1:]),np.float32)
    for lo,hi,a,b in zip(ids[:-1],ids[1:],keys[:-1],keys[1:]):
        w=np.arange(hi-lo+1,dtype=np.float32)/(hi-lo)
        decoded[lo:hi+1]=a.astype(np.float32)*(1-w[:,None,None])+b.astype(np.float32)*w[:,None,None]
    return decoded


def run(root):
    result={}
    for name in ('uniaxial','biaxial','subcritical'):
        src=np.load(root/f'{name}.npz');field=src['field'];length=float(src['length'])
        ids,keys=pack(field,length)
        decoded=unpack(ids,keys,len(field))
        gx,gy=gradient(field,length);rx,ry=gradient(decoded,length)
        eh=float(np.max(np.abs(field-decoded)));eg=float(np.max(np.hypot(gx-rx,gy-ry)))
        assert eh<=.0015 and eg<=.008
        base=root/f'{name}-half-all.npz';dest=root/f'{name}-compact.npz'
        np.savez_compressed(base,field=field.astype(np.float16))
        np.savez_compressed(dest,indices=ids,field=keys,length=length,count=len(field),times=src['times'])
        # File comparison includes respective metadata and gzip, same FP16 representation.
        result[name]={'native_frames':len(field),'keyframes':len(ids),'indices':ids.tolist(),
                      'raw_half_all_bytes':field.size*2,'raw_half_key_bytes':keys.nbytes+ids.nbytes,
                      'full_half_zip_bytes':base.stat().st_size,'compact_zip_bytes':dest.stat().st_size,
                      'height_max_error':eh,'slope_max_error':eg}
    (root/'compact.json').write_text(json.dumps(result,indent=2))
    print(json.dumps(result,indent=2))

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('root',type=Path);run(p.parse_args().root)

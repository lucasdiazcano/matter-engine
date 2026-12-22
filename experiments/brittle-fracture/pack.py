"""Pack discontinuous lattice surfaces and stress tensors to indexed int16.
Offline assets are generated; no simulation or paid service runs in browser.
"""
import argparse,gzip,json,pathlib,sys,time
import numpy as np
from mesh import Reconstructor
from stress import bond_stress,principal
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parents[1]/"photoelastic-disk"))
from photoelastic import spectral_lut
SCALE=np.array([512,512,512,100000,100000,100000,1],float)
def compact(tri,kind,field):
    arr=np.concatenate([tri.reshape(-1,3),field.reshape(-1,3),np.repeat(kind,3)[:,None]],axis=1)
    q=np.rint(arr*SCALE).astype(np.int64)
    if np.max(np.abs(q))>32767:raise ValueError("int16 overflow")
    q=q.astype('<i2')
    unique,ix=np.unique(q,axis=0,return_inverse=True)
    if len(unique)>65535:raise ValueError("uint16 index overflow")
    ix=ix.astype('<u2')
    decoded=unique[ix].astype(float)/SCALE
    err=np.abs(decoded-arr).max(axis=0)
    header=np.array([len(unique),len(ix)],dtype='<u4').tobytes()
    blob=header+unique.tobytes()+ix.tobytes()
    return blob,err,arr,ix,unique
def unpack(blob):
    n,i=np.frombuffer(blob,dtype='<u4',count=2)
    if len(blob)!=8+n*14+i*2:raise ValueError("size")
    u=np.frombuffer(blob,dtype='<i2',count=n*7,offset=8).reshape(n,7)
    ix=np.frombuffer(blob,dtype='<u2',count=i,offset=8+n*14)
    if np.any(ix>=n):raise ValueError("index")
    return u[ix].astype(float)/SCALE
def export(input,out,limit=None):
    d=np.load(input);r=Reconstructor(d['rest'],d['edges'],d['tri'])
    out=pathlib.Path(out);out.mkdir(parents=True,exist_ok=True)
    frames=[];maxerr=np.zeros(7);total_raw=total_zip=total_index=0;start=time.perf_counter()
    for k in range(len(d['time']) if limit is None else min(limit,len(d['time']))):
        p=d['positions'][k];alive=d['alive'][k];s=bond_stress(p,d['edges'],alive,smooth=1)
        tri,kind,field=r.surface(p,alive,thickness=2.2,field=s)
        blob,err,arr,ix,unique=compact(tri,kind,field)
        assert np.array_equal(unpack(blob),unique[ix].astype(float)/SCALE)
        maxerr=np.maximum(maxerr,err);z=gzip.compress(blob,compresslevel=6,mtime=0)
        path=out/f'{k:03d}.bin.gz';path.write_bytes(z)
        # Exact raw float32 nonindexed and a matched quantized nonindexed baseline.
        total_raw+=arr.size*4;total_index+=len(blob);total_zip+=len(z)
        frames.append({'time':float(d['time'][k]),'broken':int(d['ledger'][k,5]),'triangles':int(len(tri)),'vertices':int(len(unique)),'bytes':len(z),'tip':float(d['tip'][k]),'maxPrincipal':float(principal(s).max())})
        if k in (0, len(d['time'])//2,len(d['time'])-1):
            (out/f'raw-{k:03d}.bin').write_bytes(np.array([len(arr)],dtype='<u4').tobytes()+arr.astype('<f4').tobytes())
    meta={'frames':frames,'scale':SCALE.tolist(),'total_raw_bytes':total_raw,'total_index_bytes':total_index,'total_gzip_bytes':total_zip,'max_absolute_error':maxerr.tolist(),'seconds':time.perf_counter()-start}
    (out/'meta.json').write_text(json.dumps(meta,indent=2)+'\n')
    print({k:v for k,v in meta.items() if k!='frames'},flush=True)
    return meta
def lut(path):
    rgb,max_opd=spectral_lut(samples=4096,max_opd=3e-6)
    np.rint(np.column_stack([rgb,np.ones(len(rgb))])*255).astype(np.uint8).tofile(path)
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('input');p.add_argument('output');p.add_argument('--limit',type=int);a=p.parse_args()
    export(a.input,a.output,a.limit)
    lut(pathlib.Path(a.output).parent/'spectrum.rgba')

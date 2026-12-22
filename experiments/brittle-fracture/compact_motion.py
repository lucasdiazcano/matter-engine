"""Compact independent material motion: lattice, exact break steps, int16 displacements.
Unlike a frame mesh cache, the browser reconstructs geometry and optical stress.
"""
import argparse,gzip,json,pathlib
import numpy as np
from mesh import Reconstructor
MAGIC=0x314d4642 # BFM1 little endian
SCALE=32768.
def encode(d,dt):
    r=Reconstructor(d['rest'],d['edges'],d['tri'])
    rest=d['rest'];disp=d['positions']-rest
    q=np.rint(disp*SCALE).astype(np.int64)
    if np.max(np.abs(q))>32767:raise ValueError('displacement outside codec')
    if len(rest)>65535 or len(d['edges'])>65535:raise ValueError('16-bit topology overflow')
    sample=np.rint(d['time']/dt).astype('<i4')
    fail=np.asarray(d['rupture_step'],dtype='<i4')
    exact_alive=(fail[None,:]<0)|(fail[None,:]>sample[:,None])
    if not np.array_equal(exact_alive,d['alive']):raise ValueError('failure clock mismatch')
    # Array order is aligned to 4 bytes except boundary, derive boundary from te.
    head=np.array([MAGIC,len(rest),len(d['edges']),len(r.tri),len(sample),int(SCALE)],dtype='<u4')
    blob=b''.join([head.tobytes(),rest.astype('<f8').tobytes(),d['edges'].astype('<u2').tobytes(),r.tri.astype('<u2').tobytes(),r.te.astype('<u2').tobytes(),fail.tobytes(),sample.tobytes(),q.astype('<i2').tobytes()])
    decoded=q/SCALE+rest;err=float(np.max(np.abs(decoded-d['positions'])))
    # Strong gate: verify every reconstructed sample can be triangulated after quantization.
    minarea=100.
    for k,p in enumerate(decoded):
        cell=r.cells(p,exact_alive[k]).reshape(-1,4,2)
        _,_,a=r.triangulate(cell);minarea=min(minarea,float(a.min()))
    return gzip.compress(blob,compresslevel=9,mtime=0),{'samples':len(sample),'uncompressed':len(blob),'position_error':err,'min_signed_triangle_area':minarea,'break_clock_exact':True}
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('input');p.add_argument('output');p.add_argument('--dt',type=float,default=.02);a=p.parse_args()
    if not np.isfinite(a.dt) or a.dt<=0:raise ValueError('dt')
    z,m=encode(np.load(a.input),a.dt);pathlib.Path(a.output).write_bytes(z);m['gzip_bytes']=len(z);print(json.dumps(m))

"""Measure transport cost and a topology delta encoding, not an assumed codec."""
import argparse,json,gzip,time,struct
from pathlib import Path
import numpy as np

def gz(b):return gzip.compress(b,compresslevel=6,mtime=0)
def keys(tri):
    # One canonical unoriented triangle of global lattice edge codes.
    t=np.sort(tri,axis=1).astype('<u4')
    dt=np.dtype([('a','<u4'),('b','<u4'),('c','<u4')])
    return np.unique(np.ascontiguousarray(t).view(dt).ravel())

def measure(root,kind,name):
    d=root/name
    clock=json.loads((d/('flying.json' if kind=='flying' else 'topology.json')).read_text())
    pre='f' if kind=='flying' else ''
    previous=None;rows=[];restore_time=[]
    for rec in clock:
        if rec['seq']==999:continue
        s=rec['seq'];e=np.fromfile(d/f'{pre}edge-{s:03d}.u32',dtype='<u4')
        ix=np.fromfile(d/f'{pre}index-{s:03d}.u32',dtype='<u4').reshape(-1,3)
        triangle=keys(e[ix])
        # Canonicalization is lossless for this two-sided surface except
        # triangle order/orientation. Never use for oriented normals.
        assert len(triangle)==len(ix),(kind,name,s,len(triangle),len(ix))
        direct=len(gz(e.tobytes()+ix.tobytes()))
        if previous is None:
            payload=struct.pack('<II',0,len(triangle))+triangle.tobytes()
            reconstructed=np.frombuffer(payload[8:],dtype=triangle.dtype)
            removed,added=0,len(triangle)
        else:
            remove=np.setdiff1d(previous,triangle,assume_unique=True);add=np.setdiff1d(triangle,previous,assume_unique=True)
            payload=struct.pack('<II',len(remove),len(add))+remove.tobytes()+add.tobytes()
            raw=gzip.decompress(gz(payload));nr,na=struct.unpack('<II',raw[:8])
            t=time.perf_counter()
            decoded=np.frombuffer(raw[8:],dtype=triangle.dtype)
            reconstructed=np.union1d(np.setdiff1d(previous,decoded[:nr],assume_unique=True),decoded[nr:nr+na])
            restore_time.append(time.perf_counter()-t)
            removed,added=len(remove),len(add)
        assert np.array_equal(reconstructed,triangle)
        delta=len(gz(payload));rows.append(dict(seq=s,raw=e.nbytes+ix.nbytes,direct_gzip=direct,delta_gzip=delta,removals=removed,additions=added,triangles=len(triangle)))
        previous=triangle
    return dict(name=name,kind=kind,frames=len(rows),raw_total=sum(x['raw'] for x in rows),
        direct_gzip_total=sum(x['direct_gzip'] for x in rows),delta_gzip_total=sum(x['delta_gzip'] for x in rows),
        median_delta_restore_s=float(np.median(restore_time)),rows=rows)

def main():
    p=argparse.ArgumentParser();p.add_argument('root',type=Path);p.add_argument('proof',type=Path);args=p.parse_args()
    r=[measure(args.root,k,n) for n in ('barkley48','barkley96') for k in ('tet','flying')]
    # Measure the field-only source storage that an eventual worker
    # would require, versus including precomputed display gradients.
    fields=[]
    for name in ('barkley48','barkley96'):
      d=args.root/name;full=0;scalars=0;rgb8=0
      for p in sorted(d.glob('state-*.f16')):
        a=np.fromfile(p,dtype='<f2').reshape(-1,4);v=np.fromfile(d/('recovery-'+p.name.split('-')[1]),dtype='<f2')
        full+=len(gz(p.read_bytes()))+len(gz(v.tobytes()))
        both=np.stack((a[:,0],v),axis=-1);scalars+=len(gz(both.tobytes()))
        rgb8+=len(gz(np.rint(np.clip(both.astype(np.float32),0,1)*255).astype('u1').tobytes()))
      fields.append(dict(name=name,full_gradient_and_recovery_gzip=full,raw_field_only_f16_gzip=scalars,raw_field_only_u8_gzip=rgb8))
    (args.proof/'storage.json').write_text(json.dumps(dict(topology=r,fields=fields),indent=2)+'\n')
    print(json.dumps(dict(topology=[{k:v for k,v in x.items() if k!='rows'} for x in r],fields=fields),indent=2))
if __name__=='__main__':main()

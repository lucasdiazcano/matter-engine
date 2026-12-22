"""VTK Flying Edges alternative: extract exact display-time topology,
then encode each original lattice edge, not rounded XYZ mesh positions."""
from __future__ import annotations
import argparse,json,time,gzip
from pathlib import Path
import numpy as np
from vtkmodules.vtkCommonDataModel import vtkImageData
from vtkmodules.vtkFiltersCore import vtkFlyingEdges3D
from vtkmodules.util.numpy_support import numpy_to_vtk,vtk_to_numpy
from topology import state,decode_edges
from pack import ISO

def extract(u,iso=.5):
    n=u.shape[0]
    if u.shape!=(n,n,n) or not np.isfinite(u).all():raise ValueError('cubic finite field')
    im=vtkImageData();im.SetDimensions(n,n,n);im.SetSpacing(1,1,1)
    im.GetPointData().SetScalars(numpy_to_vtk(np.ascontiguousarray(u).ravel(),deep=True))
    filt=vtkFlyingEdges3D();filt.SetInputData(im);filt.SetValue(0,iso);filt.ComputeNormalsOff();filt.ComputeGradientsOff();filt.ComputeScalarsOff()
    t=time.perf_counter();filt.Update();elapsed=time.perf_counter()-t
    surf=filt.GetOutput()
    if not surf.GetNumberOfPoints():return np.empty(0,dtype='<u4'),np.empty(0,dtype='<u4'),dict(extract_s=elapsed,vertices=0,triangles=0,max_point_error=0,removed_ties=0,max_level_residual=0)
    p=vtk_to_numpy(surf.GetPoints().GetData()).astype(np.float64)
    polys=surf.GetPolys();conn=vtk_to_numpy(polys.GetConnectivityArray()).reshape(-1,3);offsets=vtk_to_numpy(polys.GetOffsetsArray())
    assert np.all(np.diff(offsets)==3)
    rounded=np.rint(p).astype(np.int32);delta=np.abs(p-rounded)
    axis=np.argmax(delta,axis=1);maxdelta=delta.max(1)
    flat=u.ravel()
    def idx(xyz):return xyz[:,0]+n*(xyz[:,1]+n*xyz[:,2])
    base=rounded.copy();r=np.arange(len(p))
    val_at_node=flat[idx(rounded)]
    tie=(maxdelta<1e-5)&(val_at_node==iso)
    # VTK point on a cube edge: one fractional coordinate, two integer.
    assert np.all(np.sum(delta>1e-5,axis=1)<=1)
    base[r,axis]=np.floor(p[r,axis]).astype(np.int32)
    base[tie]=rounded[tie]
    end=base.copy();end[r[~tie],axis[~tie]]+=1
    direction=np.where(tie,0,1<<axis)
    # Extremely close float-rounded VTK vertices can be located exactly
    # on a node without the scalar being exactly at the isovalue. Recover
    # the nearest *sign-changing* incident axis edge, never invent a vertex.
    ok=(base>=0).all(1)&(end<n).all(1)
    safea=np.clip(base,0,n-1);safeb=np.clip(end,0,n-1)
    aa,bb=flat[idx(safea)],flat[idx(safeb)]
    ok &= ((aa<iso)!=(bb<iso))|tie
    for k in np.flatnonzero(~ok):
        node=rounded[k];best=None
        for q in range(3):
            for side in (-1,1):
                h=node.copy();h[q]+=side
                if np.any(h<0) or np.any(h>=n):continue
                lo=np.minimum(node,h);hi=np.maximum(node,h)
                v0,v1=flat[idx(lo[None])][0],flat[idx(hi[None])][0]
                if (v0<iso)==(v1<iso):continue
                f=(iso-v0)/(v1-v0);pt=lo+(hi-lo)*f;error=np.linalg.norm(pt-p[k])
                if best is None or error<best[0]:best=(error,lo,hi,q)
        if best is None or best[0]>1e-4:raise RuntimeError(('no crossing edge',p[k],best))
        _,base[k],end[k],q=best;direction[k]=1<<q;tie[k]=False
    aa,bb=flat[idx(base)],flat[idx(end)]
    assert np.all(((aa<iso)!=(bb<iso))|((aa==iso)&tie))
    f=np.divide(iso-aa,bb-aa,out=np.zeros_like(aa),where=~tie)
    p2=base+(end-base)*f[:,None]
    error=float(np.max(np.linalg.norm(p2-p,axis=1)))
    assert error<1e-4,error
    residual=float(np.max(abs((1-f)*aa+f*bb-iso)))
    assert residual<2e-7,residual
    code=((idx(base).astype(np.uint32)<<3)|direction.astype(np.uint32))
    unique,inv=np.unique(code,return_inverse=True)
    tri=inv[conn]
    keep=(tri[:,0]!=tri[:,1])&(tri[:,0]!=tri[:,2])&(tri[:,1]!=tri[:,2])
    removed=int((~keep).sum())
    used,ix=np.unique(tri[keep].ravel(),return_inverse=True)
    code=unique[used].astype('<u4');ix=ix.astype('<u4')
    assert len(ix)%3==0 and (not len(ix) or ix.max()<len(code))
    return code,ix,dict(extract_s=elapsed,vertices=len(code),triangles=len(ix)//3,max_point_error=error,removed_ties=removed,max_level_residual=residual,
                        vtk_raw_vertices=len(p),vtk_raw_triangles=len(conn))

def main():
    ap=argparse.ArgumentParser();ap.add_argument('root',type=Path);ap.add_argument('--hd-frames',type=int,default=0);args=ap.parse_args()
    for name in (('barkley96',) if args.hd_frames else ('sphere','birth','barkley48','barkley96')):
        d=args.root/name;m=json.loads((d/'meta.json').read_text());n=m['n']
        clock=json.loads((d/'topology.json').read_text())
        prefix='f'
        if args.hd_frames:
            if not 1<=args.hd_frames<=240:raise ValueError('HD frames limit 1..240')
            prefix='h';clock=[]
            for s in range(args.hd_frames):
                q=len(m['pairs'])*s/args.hd_frames;i=int(q);clock.append(dict(seq=s,pair=i,alpha=q-i))
        rows=[]
        for rec in clock:
            pair=rec['pair'];a=np.float32(rec['alpha']);t=time.perf_counter()
            u0=state(d,pair,n);u1=state(d,pair+1,n);u=(1-a)*u0+a*u1
            code,indices,r=extract(u)
            s=rec['seq'];code.tofile(d/f'{prefix}edge-{s:03d}.u32');indices.tofile(d/f'{prefix}index-{s:03d}.u32')
            rows.append(dict(seq=s,pair=pair,alpha=float(a),bytes=code.nbytes+indices.nbytes,seconds=time.perf_counter()-t,**r))
        (d/('flying-hd.json' if args.hd_frames else 'flying.json')).write_text(json.dumps(rows,indent=2)+'\n')
        print(name,'triangle range',min(r['triangles'] for r in rows),max(r['triangles'] for r in rows),
              'median extraction',np.median([r['extract_s'] for r in rows]),'median full',np.median([r['seconds'] for r in rows]),
              'mean MB',np.mean([r['bytes'] for r in rows])/1e6,'level residual',max(r['max_level_residual'] for r in rows),'max vertex error',max(r['max_point_error'] for r in rows),flush=True)
if __name__=='__main__':main()

"""Extract actual constant-Q isosurfaces via existing VTK Flying Edges.
Axes: q[x,y,z], VTK x fastest, so scalar flatten(order='F').
No geometry beautification, smoothing, or small-component deletion.
"""
from pathlib import Path
import numpy as np
import vtk
from vtk.util.numpy_support import numpy_to_vtk,vtk_to_numpy
from scipy.ndimage import map_coordinates

def extract(Q,q,level=2.0):
    if Q.ndim!=3 or Q.shape[0]!=Q.shape[1] or Q.shape[1]!=Q.shape[2] or q.shape!=(2,*Q.shape):
        raise ValueError("cube and pigment shapes")
    n=Q.shape[0];dx=2*np.pi/n
    img=vtk.vtkImageData();img.SetDimensions(n,n,n);img.SetSpacing(dx,dx,dx);img.SetOrigin(-np.pi+dx/2,-np.pi+dx/2,-np.pi+dx/2)
    scal=numpy_to_vtk(np.ascontiguousarray(Q.ravel(order="F")),deep=True);scal.SetName("Q")
    img.GetPointData().SetScalars(scal)
    iso=vtk.vtkFlyingEdges3D();iso.SetInputData(img);iso.SetValue(0,level);iso.ComputeNormalsOn();iso.Update()
    pd=iso.GetOutput()
    if pd.GetNumberOfPoints()==0:return np.zeros((0,3),np.float32),np.zeros((0,3),np.int32),np.zeros((0,4),np.float32)
    v=vtk_to_numpy(pd.GetPoints().GetData()).copy()
    polys=pd.GetPolys();offsets=vtk_to_numpy(polys.GetOffsetsArray());faces=vtk_to_numpy(polys.GetConnectivityArray()).reshape(-1,3).astype(np.int32)
    assert np.all(np.diff(offsets)==3)
    coords=((v+np.pi)/dx-.5).T
    a=map_coordinates(q[0],coords,order=1,mode="nearest",prefilter=False)
    b=map_coordinates(q[1],coords,order=1,mode="nearest",prefilter=False)
    w=np.divide(a,a+b,out=np.full_like(a,.5),where=a+b>1e-5)
    # Editor's scalar tint: actual pigment fraction, not a material property.
    colors=np.column_stack([.055+.64*w,.36-.23*w,.63-.26*w,np.ones_like(w)]).astype(np.float32)
    return v,faces,colors

if __name__=="__main__":
    import argparse,json
    p=argparse.ArgumentParser();p.add_argument("root",type=Path);p.add_argument("out",type=Path);p.add_argument("--level",type=float,default=2.);p.add_argument("--frames",nargs="*",type=int)
    a=p.parse_args();a.out.mkdir(exist_ok=True,parents=True)
    frames=a.frames if a.frames else range(json.loads((a.root/"config.json").read_text())["frames"])
    log=[]
    for f in frames:
        Q=np.load(a.root/f"Q-{f:03d}.npy");q=np.load(a.root/f"{f:03d}.npy")
        v,faces,c=extract(Q,q,a.level);np.savez_compressed(a.out/f"{f:03d}.npz",vertices=v,faces=faces,colors=c)
        log.append(dict(frame=f,vertices=len(v),triangles=len(faces),level=a.level,Qmax=float(Q.max())))
        print(log[-1],flush=True)
    (a.out/"mesh-stats.json").write_text(json.dumps(log,indent=2))

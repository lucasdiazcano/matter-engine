"""Extract actual u=.5 isosurfaces from numerical cell-center snapshots."""
from __future__ import annotations
import argparse,json,time
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates
from vtkmodules.vtkCommonDataModel import vtkImageData
from vtkmodules.vtkFiltersCore import vtkFlyingEdges3D
from vtkmodules.util.numpy_support import numpy_to_vtk,vtk_to_numpy
from analysis import state,parameters,winding


def extract(u,v):
    nz,n,_=u.shape
    if nz<2:raise ValueError("3D field required")
    # Coordinates in dimensionless cube normalized by 20. No padding or
    # artificial closure at periodic z seams; these are open diagnostics.
    h=2/n;origin=(-1+h/2,-1+h/2,-nz/n+h/2)
    image=vtkImageData();image.SetDimensions(n,n,nz);image.SetSpacing(h,h,h);image.SetOrigin(*origin)
    scalar=numpy_to_vtk(np.ascontiguousarray(u).ravel(),deep=True);image.GetPointData().SetScalars(scalar)
    iso=vtkFlyingEdges3D();iso.SetInputData(image);iso.SetValue(0,.5);iso.ComputeNormalsOn();iso.Update()
    poly=iso.GetOutput()
    if poly.GetNumberOfPoints()==0:
        return np.empty((0,3),np.float32),np.empty((0,3),np.int32),np.empty(0,np.float32),dict(vertices=0,triangles=0,level_error=0.,edge_boundary=0,nonmanifold=0,degenerate=0)
    verts=vtk_to_numpy(poly.GetPoints().GetData()).astype(np.float32)
    polys=vtk_to_numpy(poly.GetPolys().GetConnectivityArray()).reshape(-1,3).astype(np.int32)
    xyz=(verts-np.asarray(origin))/h
    coords=xyz[:,::-1].T
    us=map_coordinates(u,coords,order=1,mode="nearest")
    vs=map_coordinates(v,coords,order=1,mode="nearest").astype(np.float32)
    maxerr=float(np.max(np.abs(us-.5)))
    cross=np.cross(verts[polys[:,1]]-verts[polys[:,0]],verts[polys[:,2]]-verts[polys[:,0]])
    area=np.linalg.norm(cross,axis=1)*.5
    edges=np.sort(np.concatenate([polys[:,[0,1]],polys[:,[1,2]],polys[:,[2,0]]]),axis=1)
    _,counts=np.unique(edges,axis=0,return_counts=True)
    # u level interpolated on the original field. Open seams are expected at
    # cell-centre domain boundary; do not hide degenerate or nonmanifold faces.
    deg=int(np.sum(area<1e-12));non=int(np.sum(counts>2))
    if maxerr>2e-5:raise RuntimeError(f"bad level residual {maxerr}")
    return verts,polys,vs,dict(vertices=len(verts),triangles=len(polys),level_error=maxerr,edge_boundary=int(np.sum(counts==1)),nonmanifold=non,degenerate=deg)


def main():
    p=argparse.ArgumentParser();p.add_argument("source",type=Path);p.add_argument("out",type=Path)
    args=p.parse_args();args.out.mkdir(parents=True,exist_ok=True);start=time.monotonic()
    par=parameters(args.source);metrics=[]
    for k in range(par["snapshots"]):
        u,v=state(args.source,k)
        pts,faces,rec,info=extract(u,v)
        # actual plaquette diagnostic, one central singularity per section
        # if unambiguous. Store gaps (NaN) rather than inventing a connecting line.
        q=winding(u,v,par["a"],par["b"]);fil=np.full((len(u),3),np.nan,np.float32)
        h=2/par["n"]
        for z,plane in enumerate(q):
            cores=np.argwhere(plane!=0)
            if len(cores)==1:
                yy,xx=cores[0]
                fil[z]=[(xx+1)*h-1,(yy+1)*h-1,(z+.5)*h-par["nz"]/par["n"]]
        np.savez_compressed(args.out/f"mesh-{k:04d}.npz",vertices=pts,faces=faces,recovery=rec,filament=fil)
        info["frame"]=k;info["valid_sections"]=int(np.isfinite(fil[:,0]).sum());metrics.append(info)
        print(k,info["vertices"],info["triangles"],flush=True)
    (args.out/"mesh_metrics.json").write_text(json.dumps(dict(seconds=time.monotonic()-start,frames=metrics),indent=2)+"\n")


if __name__=="__main__":main()

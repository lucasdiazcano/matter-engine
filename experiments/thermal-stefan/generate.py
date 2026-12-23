from solver import *
from pathlib import Path
import vtk,struct,json,time
from vtk.util.numpy_support import numpy_to_vtk,vtk_to_numpy
from scipy.ndimage import map_coordinates, gaussian_filter
from PIL import Image
OUT=Path('output')
def extract(f, sigma=1.05):
    n=f.shape[0];field=np.pad(gaussian_filter(f,sigma,mode="nearest") if sigma else f,1,constant_values=1.).astype(np.float32)
    img=vtk.vtkImageData();img.SetDimensions(n+2,n+2,n+2);img.SetOrigin(-1-1/n,-1-1/n,-1-1/n);img.SetSpacing(2/n,2/n,2/n)
    img.GetPointData().SetScalars(numpy_to_vtk(field.ravel(order='F'),deep=True))
    fe=vtk.vtkFlyingEdges3D();fe.SetInputData(img);fe.SetValue(0,.5);fe.ComputeNormalsOn();fe.Update();p=fe.GetOutput()
    if not p.GetNumberOfPoints():return np.empty((0,7),dtype='<f4'),np.empty(0,dtype='<u4'),0.
    pos=vtk_to_numpy(p.GetPoints().GetData()).copy()
    norm=-vtk_to_numpy(p.GetPointData().GetNormals()).copy() # VTK high-to-low; ice outward is low-to-high
    idx=vtk_to_numpy(p.GetPolys().GetConnectivityArray()).astype('<u4').reshape(-1,3)[:,::-1].copy()
    coords=(pos+1+1/n)*n/2
    val=map_coordinates(field,coords.T,order=1)
    err=float(np.max(abs(val-.5)))
    # Interior surface slightly clearer than capsule-contact face; artistic optics.
    c=np.clip((1-np.max(np.abs(pos),axis=1))*n/4,0,1)
    # Convert physical xyz to scene xyz with physical z up, preserve orientation.
    pos=pos[:,[0,2,1]];pos[:,2]*=-1;norm=norm[:,[0,2,1]];norm[:,2]*=-1
    # Correct winding against outward normals explicitly (do not assume VTK convention).
    a,b,d=pos[idx[:,0]],pos[idx[:,1]],pos[idx[:,2]]
    dot=np.einsum('ij,ij->i',np.cross(b-a,d-a),norm[idx[:,0]])
    if np.median(dot)<0:idx=idx[:,::-1].copy()
    return np.column_stack((pos,norm,c)).astype('<f4'),idx.ravel(),err

def section(h,L):
    f=liquid_fraction(h,L);T=temperature(h,L)
    f=f[:,h.shape[1]//2,:].T[::-1];T=T[:,h.shape[1]//2,:].T[::-1]
    ice=np.array([190,227,246]);water=np.array([30,86,123]);hot=np.array([255,174,75])
    rgb=ice+(water-ice)*f[:,:,None];rgb+=(hot-water)*np.clip(T[:,:,None]/2,0,1)*f[:,:,None]
    return Image.fromarray(np.uint8(np.clip(rgb,0,255))).resize((512,512),Image.Resampling.BICUBIC)

def main(n=48,frames=72):
    results={}
    for name in ['uniform','asymmetric']:
        e=Enthalpy(n,3,2.,walls(n,name));dest=OUT/'mesh'/name;dest.mkdir(parents=True,exist_ok=True)
        stats=[];start=time.monotonic()
        for i,t in enumerate(np.linspace(0,.151 if name=='uniform' else .31,frames)):
            e.advance(float(t));f=e.fraction();p,idx,err=extract(f)
            (dest/f'{i:03}.bin').write_bytes(struct.pack('<II',len(p),len(idx))+p.tobytes()+idx.tobytes())
            section(e.h,e.latent).save(dest/f'{i:03}.png')
            stats.append(dict(t=e.time,melt=float(f.mean()),energy=e.influx,sensible=float(temperature(e.h,e.latent).mean()),latent=float(2*f.mean()),residual=e.max_residual,vertices=len(p),triangles=len(idx)//3,mesh_error=err))
            if i%12==0:print(name,i,stats[-1],flush=True)
        results[name]=dict(stats=stats,seconds=time.monotonic()-start)
        print(name,results[name]['seconds'],flush=True)
    (OUT/'results.json').write_text(json.dumps(results,indent=2))
if __name__=='__main__':main()

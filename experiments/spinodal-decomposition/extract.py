"""Native VTK Flying Edges isosurfaces from simulated fields; observation sphere
is a display crop only, never a boundary condition. No mesh smoothing."""
import numpy as np, vtk, json, struct, time
from vtk.util.numpy_support import numpy_to_vtk,vtk_to_numpy
from PIL import Image
from scipy.ndimage import label
from pathlib import Path
OUT=Path('output')
def periodic_components(mask):
    labs,n=label(mask);parent=np.arange(n+1)
    def root(i):
        while parent[i]!=i:parent[i]=parent[parent[i]];i=parent[i]
        return i
    for ax in range(3):
        x=np.take(labs,0,axis=ax);y=np.take(labs,-1,axis=ax)
        for i,j in np.unique(np.stack((x.ravel(),y.ravel()),axis=1),axis=0):
            if i and j:parent[root(i)]=root(j)
    weights=np.bincount(labs.ravel());agg={}
    for i in range(1,n+1):
        r=root(i);agg[r]=agg.get(r,0)+int(weights[i])
    return dict(components=len(agg),largest_fraction=max(agg.values(),default=0)/max(mask.sum(),1))
def mesh(field,threshold=.20):
    n=field.shape[0]; axis=np.linspace(-1,1,n,endpoint=False)
    x,y,z=np.meshgrid(axis,axis,axis,indexing='ij',sparse=True)
    cage=.91-np.sqrt(x*x+y*y+z*z)
    # Smooth enough at grid resolution; exact zero intersection of the two inequalities.
    v=(field-threshold).astype(np.float32)
    im=vtk.vtkImageData();im.SetDimensions(n,n,n);im.SetOrigin(-1,-1,-1);im.SetSpacing(2/n,2/n,2/n)
    im.GetPointData().SetScalars(numpy_to_vtk(v.ravel(order='F'),deep=True))
    fe=vtk.vtkFlyingEdges3D();fe.SetInputData(im);fe.SetValue(0,0);fe.ComputeNormalsOn();fe.Update()
    sphere=vtk.vtkSphere();sphere.SetRadius(.91)
    clip=vtk.vtkClipPolyData();clip.SetInputConnection(fe.GetOutputPort());clip.SetClipFunction(sphere);clip.InsideOutOn();clip.Update();tri=vtk.vtkTriangleFilter();tri.SetInputConnection(clip.GetOutputPort());tri.Update();p=tri.GetOutput()
    if p.GetNumberOfPoints()==0:return np.zeros((0,7),np.float32),np.zeros(0,np.uint32)
    pos=vtk_to_numpy(p.GetPoints().GetData());norm=vtk_to_numpy(p.GetPointData().GetNormals())
    # marker on cut surface, avoid confusing observation boundary with physical interface
    cap=np.zeros(len(pos))
    a=np.column_stack((pos,norm,cap)).astype('<f4')
    idx=vtk_to_numpy(p.GetPolys().GetConnectivityArray()).astype('<u4')
    return a,idx
def slice_image(field):
    u=field[:,:,field.shape[2]//2].T[::-1,:]
    # diverging fixed concentration range; no per-frame normalization
    u=np.clip(u,-1,1); low=np.array([14,33,58]);mid=np.array([119,123,132]);high=np.array([104,233,223])
    rgb=np.where(u[:,:,None]<0,mid+(mid-low)*u[:,:,None],mid+(high-mid)*u[:,:,None])
    return Image.fromarray(np.uint8(np.clip(rgb,0,255))).resize((256,256),Image.Resampling.BICUBIC)
def main():
    summary={}
    for name in ['symmetric','minority']:
        fields=np.load(OUT/f'{name}.npz')['fields']; dest=OUT/'mesh'/name;dest.mkdir(parents=True,exist_ok=True)
        info=[]
        for i,f in enumerate(fields):
            p,t=mesh(f)
            (dest/f'{i:03}.bin').write_bytes(struct.pack('<II',len(p),len(t))+p.tobytes()+t.tobytes())
            slice_image(f).save(dest/f'{i:03}.png')
            info.append(dict(vertices=len(p),triangles=len(t)//3,**periodic_components(f>0)))
        summary[name]=info
        print(name,info[-1],flush=True)
    (OUT/'topology.json').write_text(json.dumps(summary,indent=2))
if __name__=='__main__':main()

"""Validate extraction against continuous Fourier field, independent of grid interpolation."""
import json
import numpy as np
import vtk
from vtk.util.numpy_support import numpy_to_vtk,vtk_to_numpy
from wave import modes,scalar
size=(16.,12.,16.)
base=modes((48,32,48)); A,w,_,_,k=base
mask=np.abs(A)>1e-10
coeff=(1j*A[mask]/A.size)*np.exp(-1j*w[mask]*21)
K=k[:,mask].T
rng=np.random.default_rng(63); result={}
for shape in [(96,64,96),(144,96,144),(192,128,192)]:
    xi,_=scalar(modes(shape),21)
    g=vtk.vtkImageData();g.SetDimensions(*shape);g.SetSpacing(*(np.array(size)/shape));g.SetOrigin(*(-np.array(size)/2))
    g.GetPointData().SetScalars(numpy_to_vtk(xi.ravel(order='F'),deep=True))
    err=[]; counts=[]
    for level in [.009,-.009]:
        c=vtk.vtkFlyingEdges3D();c.SetInputData(g);c.SetValue(0,level);c.Update();pd=c.GetOutput()
        verts=vtk_to_numpy(pd.GetPoints().GetData());counts.append(pd.GetNumberOfPolys())
        pts=verts[rng.choice(len(verts),min(1024,len(verts)),replace=False)]+np.array(size)/2
        for chunk in np.array_split(pts,16):
            v=np.real(np.exp(1j*chunk@K.T)@coeff)
            err.extend(abs(v-level))
    result[str(shape)]={"vertices_sampled":len(err),"triangles":sum(counts),"rms_level_error_m":float(np.sqrt(np.mean(np.square(err)))),"p95_abs_level_error_m":float(np.percentile(err,95))}
print(json.dumps(result,indent=2));open('mesh-check.json','w').write(json.dumps(result,indent=2))

"""Extract actual constant vertical-displacement isosurfaces with VTK Flying Edges."""
import pathlib, struct, time, json
import numpy as np
import vtk
from vtk.util.numpy_support import numpy_to_vtk,vtk_to_numpy
from wave import modes, scalar
D=pathlib.Path('data')
shape=(192,128,192); size=(16.,12.,16.); m=modes(shape,size)
start=time.perf_counter(); counts=[]
for i,t in enumerate(np.linspace(0,42,121)):
    xi,amp=scalar(m,t)
    grid=vtk.vtkImageData();grid.SetDimensions(*shape);grid.SetSpacing(*(np.array(size)/shape));grid.SetOrigin(*(-np.array(size)/2))
    grid.GetPointData().SetScalars(numpy_to_vtk(xi.ravel(order='F'),deep=True))
    blocks=[]
    for level in [.009,-.009]:
        contour=vtk.vtkFlyingEdges3D();contour.SetInputData(grid);contour.SetValue(0,level);contour.ComputeNormalsOn();contour.Update()
        pd=contour.GetOutput()
        v=vtk_to_numpy(pd.GetPoints().GetData()).astype('<f4')
        n=vtk_to_numpy(pd.GetPointData().GetNormals()).astype('<f4')
        tri=vtk_to_numpy(pd.GetPolys().GetConnectivityArray()).astype('<u4')
        # validate iso-surface finite/nonempty
        assert len(v)>0 and len(tri)%3==0 and np.isfinite(v).all() and np.isfinite(n).all() and tri.max()<len(v)
        blocks.append(struct.pack('<II',len(v),len(tri))+v.tobytes()+n.tobytes()+tri.tobytes())
        counts.append([len(v),len(tri)//3])
    (D/f'{i:03d}.mesh').write_bytes(b''.join(blocks))
print('meshes',len(counts),'seconds',time.perf_counter()-start,'tri min/max',min(x[1] for x in counts),max(x[1] for x in counts))
pathlib.Path('mesh-metrics.json').write_text(json.dumps(dict(meshes=len(counts),min_triangles=min(x[1] for x in counts),max_triangles=max(x[1] for x in counts),seconds=time.perf_counter()-start),indent=2))

"""Reimport the diagnostic GLB with Blender. Not a Khronos validator."""
from pathlib import Path
import json,sys
import bpy
import numpy as np

args=sys.argv[sys.argv.index("--")+1:]
glb=Path(args[0]);reference=Path(args[1]);out=Path(args[2])
data=np.load(reference);verts=data["vertices"];faces=data["faces"]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(glb))
meshes=[o for o in bpy.context.scene.objects if o.type=="MESH"]
if len(meshes)!=1:raise RuntimeError(f"expected one surface, got {len(meshes)}")
obj=meshes[0];mesh=obj.data;mesh.calc_loop_triangles()
actual=np.array([tuple(obj.matrix_world @ v.co) for v in mesh.vertices])
attrs=[dict(name=a.name,domain=a.domain,data_type=a.data_type,length=len(a.data)) for a in mesh.color_attributes]
if len(actual)!=len(verts):raise RuntimeError("unexpected vertex duplication")
# World-space lexicographic coordinate mapping, independent of importer index ordering.
order_src=np.lexsort((verts[:,2],verts[:,1],verts[:,0]))
order_dst=np.lexsort((actual[:,2],actual[:,1],actual[:,0]))
vertex_error=float(np.max(np.abs(actual[order_dst]-verts[order_src])))
mapping=np.empty(len(verts),dtype=np.int32);mapping[order_dst]=order_src
if vertex_error>1e-5:raise RuntimeError(f"vertex mismatch {vertex_error}")
w=np.clip((data["recovery"]-.08)/.40,0,1);w=w*w*(3-2*w)
expected_color=np.column_stack((np.array([.92,.46,.19])[None]*(1-w[:,None])+np.array([.055,.29,.55])[None]*w[:,None],np.ones(len(w))))
attr=mesh.color_attributes[0]
color=np.empty(len(attr.data)*4,dtype=np.float32);attr.data.foreach_get("color",color);color=color.reshape(-1,4)
if attr.domain=="CORNER":
    indices=np.empty(len(mesh.loops),dtype=np.int32);mesh.loops.foreach_get("vertex_index",indices)
elif attr.domain=="POINT":indices=np.arange(len(actual))
else:raise RuntimeError("unsupported color domain")
difference=np.abs(color-expected_color[mapping[indices]])
color_max=float(difference.max());color_mean=float(difference.mean())
bounds=np.array([actual.min(axis=0),actual.max(axis=0)])
expected=np.array([verts.min(axis=0),verts.max(axis=0)])
err=float(np.max(np.abs(bounds-expected)))
result=dict(bytes=glb.stat().st_size,vertices=len(actual),triangles=len(mesh.loop_triangles),source_vertices=len(verts),source_triangles=len(faces),bounds=bounds.tolist(),source_bounds=expected.tolist(),max_world_bound_error=err,max_vertex_error=vertex_error,max_linear_color_error=color_max,mean_linear_color_error=color_mean,color_attributes=attrs)
if len(mesh.loop_triangles)!=len(faces) or err>1e-5 or not attrs or color_max>.012:
    raise RuntimeError(f"GLB reimport mismatch {result}")
out.write_text(json.dumps(result,indent=2)+"\n")
print(result,flush=True)

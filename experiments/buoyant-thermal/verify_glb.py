"""Inspect GLB declarations and actual Blender reimport, no Khronos claim."""
import json,struct,sys
from pathlib import Path
import bpy,numpy as np
p=Path(sys.argv[sys.argv.index("--")+1]);source=Path(sys.argv[sys.argv.index("--")+2]);out=Path(sys.argv[sys.argv.index("--")+3])
b=p.read_bytes();magic,ver,length=struct.unpack_from("<4sII",b)
assert magic==b"glTF" and ver==2 and length==len(b)
sz,kind=struct.unpack_from("<I4s",b,12);assert kind==b"JSON"
g=json.loads(b[20:20+sz]);pr=g["meshes"][0]["primitives"][0]
assert pr.get("mode",4)==4
attributes=pr["attributes"];assert "POSITION" in attributes and "COLOR_0" in attributes
faces=g["accessors"][pr["indices"]]["count"]//3
a=np.load(source);v=a["vertices"];tri=a["faces"];assert faces==len(tri)
bpy.ops.object.select_all(action="SELECT");bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(p.resolve()))
meshes=[o for o in bpy.context.scene.objects if o.type=="MESH"];assert len(meshes)==1
ob=meshes[0];verts=np.array([tuple(ob.matrix_world @ v.co) for v in ob.data.vertices])
ob.data.calc_loop_triangles();assert len(ob.data.loop_triangles)==len(tri)
error=float(np.max(abs(np.r_[verts.min(axis=0),verts.max(axis=0)]-np.r_[v.min(axis=0),v.max(axis=0)])))
assert error<1e-5
result=dict(bytes=len(b),triangles=faces,accessor_vertices=g["accessors"][attributes["POSITION"]]["count"],
            imported_vertices=len(verts),imported_triangles=len(ob.data.loop_triangles),vertex_color_present=True,
            color_attributes=[x.name for x in ob.data.color_attributes],max_world_bounds_error=error,
            note="Actual Blender 4.3.2 import; no Khronos validator, no consumer integration.")
assert result["color_attributes"]
out.write_text(json.dumps(result,indent=2));print(result)

import bpy,bmesh,json,math,sys
from pathlib import Path
p=Path(sys.argv[sys.argv.index('--')+1])
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(p.resolve()))
mesh=[o for o in bpy.context.scene.objects if o.type=='MESH']
assert len(mesh)==12
errors=[]
for o in mesh:
    bm=bmesh.new();bm.from_mesh(o.data)
    assert all(e.is_manifold for e in bm.edges)
    v=bm.calc_volume(signed=True)*o.matrix_world.to_3x3().determinant()
    bm.free();truth=float(o['volume_m3'])
    assert v>0 and abs(v/truth-1)<.002
    errors.append(abs(v/truth-1))
print('GLB_ACTUAL',json.dumps({'objects':len(mesh),'max_volume_rel_error':max(errors),'Blender':bpy.app.version_string}))

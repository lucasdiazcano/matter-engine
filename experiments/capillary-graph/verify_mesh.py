import bpy,bmesh,json,sys
from pathlib import Path
out=Path(sys.argv[sys.argv.index('--')+1])
expected={x['name']:x for x in json.loads((out/'mesh-expected.json').read_text())}
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out/'network-wet.glb'))
records=[]
for o in bpy.data.objects:
    if o.type!='MESH':continue
    assert o.name in expected,o.name
    b=bmesh.new();b.from_mesh(o.data);b.transform(o.matrix_world)
    # glTF may split normals; merge coincident imported vertices only for audit
    bmesh.ops.remove_doubles(b,verts=list(b.verts),dist=1e-9)
    assert all(e.is_manifold for e in b.edges),o.name
    vol=b.calc_volume(signed=True);truth=expected[o.name]['volume_m3']
    rel=abs(vol-truth)/truth
    assert vol>0 and rel<.002,(o.name,vol,truth)
    records.append(dict(name=o.name,volume_m3=vol,expected_m3=truth,relative_error=rel,vertices=len(b.verts),edges=len(b.edges)))
    b.free()
assert len(records)==len(expected)
(out/'mesh-validation.json').write_text(json.dumps(records,indent=2))
print(records)

"""Export terminal wet segments as separate closed solids, SI metres.

The hydraulic model treats junction volumes as zero. This display asset
deliberately exports each cylinder separately, not a fused watertight pore
or a source of solver volume.
"""
import bpy,json,sys,math
from mathutils import Vector
from pathlib import Path
out=Path(sys.argv[sys.argv.index('--')+1]);out.mkdir(parents=True,exist_ok=True)
data=json.loads(Path('data.json').read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.unit_settings.system='METRIC';s.unit_settings.scale_length=1
nodes=[Vector((0,0,0)),Vector((math.sqrt(5),-2,0)),Vector((math.sqrt(5),2,0))]
m=bpy.data.materials.new('wet liquid display');m.diffuse_color=(.02,.5,.7,1);m.use_nodes=True
bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(.02,.5,.7,1);bs.inputs['Roughness'].default_value=.2
records=[]
def cylinder(name,a,b,r):
    a,b=a*1e-3,b*1e-3;r*=1e-3
    d=b-a;L=d.length
    bpy.ops.mesh.primitive_cylinder_add(vertices=96,radius=r,depth=L,location=(a+b)/2)
    o=bpy.context.object;o.name=name
    o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y')
    o.data.materials.append(m)
    records.append(dict(name=name,volume_m3=math.pi*r*r*L,length_m=L,radius_m=r))
for i,e in enumerate(data['graph']['opened']['edges']):
    cylinder('WetEdge'+str(i),nodes[e['a']],nodes[e['b']],e['radius_mm'])
for i,f in enumerate(data['graph']['opened']['fronts']):
    a=nodes[f['node']];b=a+Vector((data['loop']['opened']['x_mm'][-1][i],0,0))
    cylinder('WetFront'+str(i),a,b,f['radius_mm'])
bpy.ops.export_scene.gltf(filepath=str(out/'network-wet.glb'),export_format='GLB')
(out/'mesh-expected.json').write_text(json.dumps(records,indent=2))

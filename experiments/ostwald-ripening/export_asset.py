import bpy, json, math, resource, time
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parent.parent
data=json.loads((root/'evidence/model.json').read_text())
target=.6
frames=data['sim']['frames']
a,b=next((a,b) for a,b in zip(frames,frames[1:]) if a['t']<=target<=b['t'])
u=(target-a['t'])/(b['t']-a['t']);q=[x+(y-x)*u for x,y in zip(a['q'],b['q'])];rs=[max(0,x)**(1/3) for x in q];mean=sum(rs)/sum(r>0 for r in rs)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def glass(name,col):
 m=bpy.data.materials.new(name);m.diffuse_color=(*col,1);m.use_nodes=True
 n=m.node_tree.nodes;l=m.node_tree.links;n.clear()
 out=n.new('ShaderNodeOutputMaterial');g=n.new('ShaderNodeBsdfGlass');g.inputs['Color'].default_value=(.96,.98,1,1);g.inputs['Roughness'].default_value=.075;g.inputs['IOR'].default_value=1.333
 l.new(g.outputs[0],out.inputs['Surface']);a=n.new('ShaderNodeVolumeAbsorption');a.inputs['Color'].default_value=(*col,1);a.inputs['Density'].default_value=.45;l.new(a.outputs[0],out.inputs['Volume']);return m
warm=glass('Growing | illustrative amber',(.94,.66,.29))
cold=glass('Dissolving | illustrative cyan',(.2,.72,.93))
objects=[]
for i,(p,r) in enumerate(zip(data['pos'],rs)):
 if not r:continue
 bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,radius=r,location=p);o=bpy.context.object;o.name=f'Inclusion_{i:03d}'
 for f in o.data.polygons:f.use_smooth=True
 o.data.materials.append(warm if r>=mean else cold);objects.append(o)
# GLB carries original spherical mesh geometry and simple glTF-compatible materials.
for m,col in [(warm,(.94,.66,.29)),(cold,(.2,.72,.93))]:
 m['display_color']=col
bpy.ops.object.select_all(action='DESELECT')
for o in objects:o.select_set(True)
def proxy(name,col):
 m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*col,1);bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*col,1);bs.inputs['Roughness'].default_value=.22;return m
proxies=[proxy('Amber code',(.94,.66,.29)),proxy('Cyan code',(.2,.72,.93))]
for o in objects:o.data.materials[0]=proxies[0 if o.data.materials[0]==warm else 1]
bpy.ops.export_scene.gltf(filepath=str(root/'deliver/Ripening-inclusions.glb'),export_format='GLB',use_selection=True)
for o in objects:o.data.materials[0]=warm if o.data.materials[0]==proxies[0] else cold
def aim(o,target):o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def area(name,p,energy,size,col,target=(0,0,0),size_y=None):
 d=bpy.data.lights.new(name,'AREA');d.energy=energy;d.color=col;d.shape='RECTANGLE';d.size=size;d.size_y=size_y or size;o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);o.location=p;aim(o,target)
area('Long cool softbox',(-13,17,19),6200,22,(.63,.85,1),size_y=7)
area('Warm strip', (18,6,12),4800,4,(1,.85,.64),size_y=20)
area('Backlight',(0,-3,-15),6500,28,(.55,.8,1),size_y=15)
# A real softly textured light backdrop behind the inclusions.
bpy.ops.mesh.primitive_plane_add(size=100,location=(0,0,-9))
back=bpy.context.object;back.name='Transmitted blue field';m=bpy.data.materials.new('Deep blue matte');m.use_nodes=True;bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(.013,.035,.061,1);bs.inputs['Roughness'].default_value=.72;bs.inputs['Emission Color'].default_value=(.03,.065,.105,1);bs.inputs['Emission Strength'].default_value=.7;back.data.materials.append(m)
sc=bpy.context.scene;sc.world.use_nodes=True;sc.world.node_tree.nodes.get('Background').inputs[0].default_value=(.16,.23,.33,1);sc.world.node_tree.nodes.get('Background').inputs[1].default_value=.45
bpy.ops.object.camera_add(location=(0,0,65));cam=bpy.context.object;aim(cam,(0,0,0));cam.data.type='ORTHO';cam.data.ortho_scale=39;sc.camera=cam
sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=192;sc.cycles.caustics_reflective=False;sc.cycles.caustics_refractive=False;sc.cycles.use_denoising=False;sc.cycles.max_bounces=8;sc.cycles.transmission_bounces=8
sc.render.resolution_x=1280;sc.render.resolution_y=720;sc.render.resolution_percentage=100;sc.view_settings.view_transform='AgX';sc.render.image_settings.file_format='PNG';sc.render.filepath=str(root/'deliver/Ripening-Cycles.png')
t=time.monotonic();bpy.ops.render.render(write_still=True);elapsed=time.monotonic()-t
(root/'evidence/blender.json').write_text(json.dumps({'version':bpy.app.version_string,'time_dimensionless':target,'count':len(objects),'render_seconds':elapsed,'peak_rss_kib':resource.getrusage(resource.RUSAGE_SELF).ru_maxrss,'samples':192,'caustics_disabled':True,'resolution':[1280,720]},indent=2))

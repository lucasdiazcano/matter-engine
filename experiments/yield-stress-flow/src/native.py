import bpy, math, sys,json,os,resource,time
from mathutils import Vector
from pathlib import Path
p=Path(__file__).resolve().parent.parent
data=json.loads((p/'evidence/mesh.json').read_text())
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def mat(name,c,rough=.3,metal=0.,trans=0.,ior=1.333):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Transmission Weight'].default_value=trans;b.inputs['IOR'].default_value=ior;return m
blue=mat('Cyan dye optical proxy',(.025,.36,.72),.19,0,.76)
amber=mat('Amber dye optical proxy',(.8,.23,.025),.19,0,.76)
steel=mat('Brushed nickel',(.19,.26,.35),.23,.85)
glass=mat('Clear cutaway shell',(.83,.93,1.),.045,0,.97,1.46)
floor=mat('Matte graphite',(.016,.024,.04),.65)
dyes=[]
for d in data['meshes']:
 m=bpy.data.meshes.new(d['name']);m.from_pydata(d['positions'],[],d['faces']);m.update();o=bpy.data.objects.new(d['name'],m);bpy.context.collection.objects.link(o);o.data.materials.append(blue if d['name'].startswith('Newton') else amber);dyes.append(o)
 for face in m.polygons:face.use_smooth=True
 # flat end of plug may benefit from weighted shade; geometry remains unchanged
# Export model-coordinate closed dye slabs only; no claim glTF includes volume renderer.
bpy.ops.object.select_all(action='DESELECT')
for o in dyes:o.select_set(True)
bpy.context.view_layer.objects.active=dyes[0]
if '--preview' not in sys.argv:
 bpy.ops.export_scene.gltf(filepath=str(p/'deliver'/'Advected-Dye-Slabs.glb'),export_format='GLB',use_selection=True)
for y in [-1.6,1.6]:
 for x in [-4.56,4.56]:
  bpy.ops.mesh.primitive_torus_add(align='WORLD',location=(x,y,0),rotation=(0,math.pi/2,0),major_segments=96,minor_segments=16,major_radius=1.035,minor_radius=.055)
  o=bpy.context.object;o.data.materials.append(steel)
  for f in o.data.polygons:f.use_smooth=True
 # Open-front 130-degree rear arc of shell. Glass no fake solid cylinder.
 vs=[];fs=[];N=96
 for x in [-4.56,4.56]:
  for i in range(N+1):
   a=math.radians(160+130*i/N);vs.append((x,y+1.035*math.cos(a),1.035*math.sin(a)))
 for i in range(N):fs.append((i,i+1,i+N+2,i+N+1))
 m=bpy.data.meshes.new('cutaway');m.from_pydata(vs,[],fs);m.update();o=bpy.data.objects.new('rear glass',m);bpy.context.collection.objects.link(o);m.materials.append(glass);sol=o.modifiers.new('thin wall','SOLIDIFY');sol.thickness=.025
 for f in m.polygons:f.use_smooth=True
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-1.18));bpy.context.object.data.materials.append(floor)
scene=bpy.context.scene
scene.world.color=(.055,.055,.055)
def aim(obj,target):obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
def area(name,loc,power,size,color,target=(0,0,0)):
 l=bpy.data.lights.new(name,'AREA');l.energy=power;l.shape='RECTANGLE';l.size=size;l.size_y=size*.4;l.color=color;o=bpy.data.objects.new(name,l);scene.collection.objects.link(o);o.location=loc;aim(o,target)
area('large key',(-1,-3,8),2400,7,(.75,.86,1))
area('rear rim',(1,5,5),2100,6,(1,.79,.55))
area('side soft box',(-7,-2,3),1000,4,(.55,.77,1))
cam=bpy.data.cameras.new('camera');o=bpy.data.objects.new('camera',cam);scene.collection.objects.link(o);o.location=(2.1,-9.5,15);aim(o,(0,0,0));cam.type='ORTHO';cam.ortho_scale=13.0;scene.camera=o
scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=32 if '--preview' in sys.argv else 160;scene.cycles.use_denoising=False;scene.cycles.max_bounces=7;scene.cycles.transmission_bounces=4;scene.render.resolution_x=720 if '--preview' in sys.argv else 1280;scene.render.resolution_y=405 if '--preview' in sys.argv else 720;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.filepath=str(p/'evidence'/('native-preview.png' if '--preview' in sys.argv else 'native-final.png'))
scene.view_settings.view_transform='AgX'
start=time.monotonic();bpy.ops.render.render(write_still=True);print('NATIVE_METRICS',json.dumps(dict(seconds=time.monotonic()-start,rssKiB=resource.getrusage(resource.RUSAGE_SELF).ru_maxrss,samples=scene.cycles.samples)))

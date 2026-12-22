"""Optional native Cycles optical still of the same modal geometry.
Illustrative dye extinction, not calibrated hydrogel properties. No external assets.
"""
import bpy,sys,math,json,time
from pathlib import Path
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:]
data=Path(args[0]);out=Path(args[1]);mode=args[2];frame=int(args[3]);w,h,samples=map(int,args[4:7])
d=json.loads(data.read_text());c=d['cases'][mode];k=c['kappa'][frame];stretch=c['stretch'][frame]
L,W=d['length'],d['width'];radius=.14
bpy.ops.wm.read_factory_settings(use_empty=True);scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.device='CPU'
scene.cycles.samples=samples;scene.cycles.use_adaptive_sampling=True;scene.cycles.adaptive_threshold=.035;scene.cycles.adaptive_min_samples=16
scene.cycles.use_denoising=False;scene.cycles.max_bounces=12;scene.cycles.transmission_bounces=10;scene.cycles.volume_bounces=2
scene.render.threads_mode='FIXED';scene.render.threads=3;scene.render.resolution_x=w;scene.render.resolution_y=h;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGB';scene.view_settings.view_transform='AgX'
scene.world=bpy.data.worlds.new('Studio');scene.world.use_nodes=True
scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.06,.09,.16,1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value=.35
ring=[];wy=W*.5-radius;hz=.5-radius
def arc(cy,cz,start,end):
 for i in range(15):
  a=start+(end-start)*i/14;ring.append((cy+radius*math.cos(a),cz+radius*math.sin(a)))
def edge(a,b,n):
 for i in range(1,n):
  t=i/n;ring.append(tuple(x*(1-t)+y*t for x,y in zip(a,b)))
arc(wy,hz,math.pi/2,0);edge((W*.5,hz),(W*.5,-hz),24);arc(wy,-hz,0,-math.pi/2)
edge((wy,-.5),(-wy,-.5),24);arc(-wy,-hz,-math.pi/2,-math.pi);edge((-W*.5,-hz),(-W*.5,hz),24)
arc(-wy,hz,math.pi,math.pi/2);edge((-wy,.5),(wy,.5),24)
vertices=[];faces=[];nr=len(ring)
for i in range(193):
 s=(i/192-.5)*L;theta=k*s
 for y,z in ring:
  x=stretch*math.sin(theta)/k if abs(k)>1e-9 else stretch*s
  v=-2*stretch*math.sin(theta/2)**2/k if abs(k)>1e-9 else 0.
  vertices.append((x+z*math.sin(theta),y,v+z*math.cos(theta)))
for i in range(192):
 for j in range(nr):
  a=i*nr+j;b=i*nr+(j+1)%nr;faces.append((a,a+nr,b+nr,b))
faces.append(tuple(reversed(range(nr))));faces.append(tuple(192*nr+j for j in range(nr)))
mesh=bpy.data.meshes.new('Modal gel geometry');mesh.from_pydata(vertices,[],faces);mesh.update()
obj=bpy.data.objects.new('Gel strip',mesh);bpy.context.collection.objects.link(obj)
# Recalculate winding consistently; caps remain flat.
import bmesh
bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(mesh);bm.free()
for poly in mesh.polygons:poly.use_smooth=len(poly.vertices)==4
m=bpy.data.materials.new('Gel — illustrative spectral attenuation');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links
n.clear();material=n.new('ShaderNodeOutputMaterial');bs=n.new('ShaderNodeBsdfPrincipled');bs.inputs['Base Color'].default_value=(.96,.99,1,1);bs.inputs['Roughness'].default_value=.115;bs.inputs['IOR'].default_value=1.34;bs.inputs['Transmission Weight'].default_value=1
l.new(bs.outputs['BSDF'],material.inputs['Surface'])
# Stable inverse reference thickness in object coordinates.
coord=n.new('ShaderNodeTexCoord');xyz=n.new('ShaderNodeSeparateXYZ');l.new(coord.outputs['Object'],xyz.inputs[0])
def mathnode(op,a,b=None):
 q=n.new('ShaderNodeMath');q.operation=op
 for j,v in enumerate((a,b)):
  if v is None:continue
  if isinstance(v,(float,int)):q.inputs[j].default_value=v
  else:l.new(v,q.inputs[j])
 return q.outputs[0]
x,z=xyz.outputs['X'],xyz.outputs['Z']
if abs(k)>1e-6:
 R=stretch/k;xx=mathnode('MULTIPLY',x,x);zz=mathnode('MULTIPLY',z,z)
 numerator=mathnode('ADD',mathnode('ADD',xx,zz),mathnode('MULTIPLY',z,2*R))
 rz=mathnode('ADD',z,R);den=mathnode('ADD',mathnode('SQRT',mathnode('ADD',xx,mathnode('MULTIPLY',rz,rz))),abs(R))
 ref=mathnode('MULTIPLY',mathnode('DIVIDE',numerator,den),math.copysign(1,R))
else:ref=z
t=mathnode('ADD',ref,.5)
ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.interpolation='LINEAR';l.new(t,ramp.inputs[0])
profile=c['states'][frame]
for i in range(16):
 f=i/15;val=1. if i==15 or (i==0 and mode=='both') else profile[min(127,int(f*128))]
 # Color and density are illustrative; internal absorption is computed by Cycles.
 p=(.30+.35*(1-val),.75+.13*(1-val),.92,1)
 element=ramp.color_ramp.elements[0] if i==0 else ramp.color_ramp.elements[-1] if i==15 else ramp.color_ramp.elements.new(f)
 element.position=f;element.color=p
absorp=n.new('ShaderNodeVolumeAbsorption');absorp.inputs['Density'].default_value=.25;l.new(ramp.outputs[0],absorp.inputs['Color']);l.new(absorp.outputs[0],material.inputs['Volume'])
obj.data.materials.append(m)
# Physical scene; backdrop studio color and area softboxes, no painted shadows.
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-9))
floor=bpy.context.object;fm=bpy.data.materials.new('Slate stage');fm.diffuse_color=(.035,.06,.095,1);fm.use_nodes=True;fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.035,.06,.095,1);fm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.32;floor.data.materials.append(fm)
def area(name,loc,target,power,size,color,sy=None):
 lamp=bpy.data.lights.new(name,'AREA');lamp.energy=power;lamp.shape='RECTANGLE';lamp.size=size;lamp.size_y=sy or size;lamp.color=color
 o=bpy.data.objects.new(name,lamp);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
area('Softbox key',(-8,-8,14),(0,0,-1),4200,12,(.90,.97,1),5)
area('Copper rim',(11,5,9),(0,0,-2),4800,8,(1.,.55,.28),4)
area('Cyan fill',(-11,6,4),(0,0,-2),3600,6,(.32,.76,1),4)
V=Vector((.28,-1,.44)).normalized();center=Vector((0,0,-2.4))
cam_data=bpy.data.cameras.new('Matched ortho');cam_data.type='ORTHO';cam_data.ortho_scale=26.7
cam=bpy.data.objects.new('Matched ortho',cam_data);bpy.context.collection.objects.link(cam);cam.location=center+V*40;cam.rotation_euler=(center-cam.location).to_track_quat('-Z','Y').to_euler();scene.camera=cam
out.mkdir(parents=True,exist_ok=True);scene.render.filepath=str(out/f'{mode}-{frame}.png')
start=time.perf_counter();bpy.ops.render.render(write_still=True)
(out/f'{mode}-{frame}.json').write_text(json.dumps(dict(mode=mode,frame=frame,kappa=k,stretch=stretch,vertices=len(vertices),faces=len(faces),elapsed_s=time.perf_counter()-start,w=w,h=h,samples_max=samples),indent=2)+'\n')

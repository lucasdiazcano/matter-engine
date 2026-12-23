"""Blender 4.3 reference render and exact-trajectory keyframes."""
import bpy, math, sys, json
from pathlib import Path
from mathutils import Vector
sys.path.insert(0,str(Path(__file__).resolve().parent))
from model import *
dest=Path(sys.argv[sys.argv.index("--")+1]).resolve()
dest.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine="CYCLES"; scene.cycles.device="CPU";scene.cycles.samples=96
scene.cycles.use_denoising=False
scene.render.resolution_x=1280;scene.render.resolution_y=720;scene.render.resolution_percentage=100
scene.render.fps=24;scene.frame_start=0;scene.frame_end=192
scene.world=bpy.data.worlds.new("Night studio");scene.world.use_nodes=True
scene.world.node_tree.nodes["Background"].inputs[0].default_value=(.13,.20,.28,1)
scene.world.node_tree.nodes["Background"].inputs[1].default_value=.25
scene.view_settings.view_transform="AgX"
def mat(name,rgb,metal=0,rough=.25,coat=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*rgb,1);m.use_nodes=True
 b=m.node_tree.nodes.get("Principled BSDF");b.inputs["Base Color"].default_value=(*rgb,1)
 b.inputs["Metallic"].default_value=metal;b.inputs["Roughness"].default_value=rough;b.inputs["Coat Weight"].default_value=coat
 return m
metal=mat("Satin anodized metal",(.24,.30,.38),.83,.29)
dark=mat("Graphite",(.035,.06,.084),.5,.45)
ivory=mat("Gauge marks",(.85,.82,.72),.12,.29)
spec=[mat(n,c,.03,.25,.7) for n,c in zip(NAMES,[(.055,.34,.55),(.66,.31,.055),(.38,.13,.57)])]
def cube(name,loc,dims,m,parent=None,bevel=.035):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name
 o.dimensions=dims;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if bevel:
  mod=o.modifiers.new("Rounded machining edge","BEVEL");mod.width=bevel;mod.segments=3
  mod=o.modifiers.new("Weighted corner normals","WEIGHTED_NORMAL")
 o.data.materials.append(m)
 if parent:o.parent=parent;o.location=loc
 return o
def coupon(name,m):
 n=64;v=[];faces=[];L=3.6
 for j in range(97):
  x=j/96;edge=max(0,1-min(x,1-x)*5);r=.20+.11*edge*edge*(3-2*edge)
  for k in range(n):
   a=2*math.pi*k/n;v.append(((x-.5)*L,r*math.cos(a),r*math.sin(a)))
 for j in range(96):
  for k in range(n):
   a=j*n+k;b=j*n+(k+1)%n;faces.append((a,b,b+n,a+n))
 faces.append(tuple(reversed(range(n))));faces.append(tuple(96*n+k for k in range(n)))
 me=bpy.data.meshes.new(name);me.from_pydata(v,[],faces);me.update()
 o=bpy.data.objects.new(name,me);scene.collection.objects.link(o);me.materials.append(m)
 for p in me.polygons:p.use_smooth=len(p.vertices)==4
 return o
def empty(name,loc):
 o=bpy.data.objects.new(name,None);scene.collection.objects.link(o);o.location=loc;return o
samples=[];grips=[]
for j,m in enumerate(spec):
 y=(1-j)*1.6;row=empty(f"Row_{j}",(0,0,y))
 o=coupon(f"Specimen_{j}",m);o.parent=row;o.location=(-.8,0,0);samples.append(o)
 for k in range(1,10):
  ax=k/10;edge=max(0,1-min(ax,1-ax)*5);radius=.20+.11*edge*edge*(3-2*edge)
  bpy.ops.mesh.primitive_torus_add(major_radius=radius+.008,minor_radius=.012,major_segments=64,minor_segments=12)
  r=bpy.context.object;r.name=f"Marker_{j}_{k}";r.parent=o;r.location=((ax-.5)*3.6,0,0);r.rotation_euler=(0,math.pi/2,0);r.data.materials.append(ivory)
  for p in r.data.polygons:p.use_smooth=True
 for k in range(2):
  g=empty(f"{'Moving' if k else 'Fixed'}_{j}",(0,0,0));g.parent=row;g.location=(-2.6+3.6*k,0,0)
  cube("Grip", (0,0,0),(.30,.75,.76),metal,g)
  cube("Jaw",(0,-.36,0),(.16,.14,.47),dark,g,.02)
  for z in [-.29,.29]:
   cube("Fastener",(0,-.22,z),(.085,.18,.085),ivory,g,.012)
  if k: grips.append(g)
 cube("Guide",(0,.23,-.64),(5.9,.50,.11),dark,row,.016)
 cube("Reference index",(1,-.08,-.60),(.023,.25,.23),ivory,row,.001)
for i in range(193):
 for j,m in enumerate(MATERIALS):
  e=History(m,LOAD).sample(i/24)[1];lam=1+3*e;tr=lam**-.5
  o=samples[j];o.location.x=-2.6+1.8*lam;o.scale=(lam,tr,tr);g=grips[j];g.location.x=-2.6+3.6*lam
  for ob,prop in [(o,"location"),(o,"scale"),(g,"location")]:ob.keyframe_insert(data_path=prop,frame=i)
for ob in samples+grips:
 for fc in ob.animation_data.action.fcurves:
  for p in fc.keyframe_points:p.interpolation="LINEAR"
# Validate actual evaluated transforms at every timeline sample.
err=0.;volerr=0.
for i in range(193):
 scene.frame_set(i);bpy.context.view_layer.update()
 for j,m in enumerate(MATERIALS):
  e=History(m,LOAD).sample(i/24)[1];l=1+3*e;o=samples[j];g=grips[j]
  err=max(err,abs(o.location.x-(-2.6+1.8*l)),abs(o.scale.x-l),abs(o.scale.y-l**-.5),abs(g.location.x-(-2.6+3.6*l)))
  volerr=max(volerr,abs(o.scale.x*o.scale.y*o.scale.z-1))
assert err<1e-6 and volerr<1e-6,(err,volerr)
# Area lights with genuine traced soft shadows and bright ribbons of specular light.
def light(name,pos,power,color,size,other=None,target=(0,0,0)):
 d=bpy.data.lights.new(name,"AREA");d.energy=power;d.color=color
 d.shape="RECTANGLE" if other else "DISK";d.size=size
 if other:d.size_y=other
 o=bpy.data.objects.new(name,d);scene.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector(target)-o.location).to_track_quat("-Z","Y").to_euler()
light("Large cool key",(-3,-5,7),1300,(.79,.90,1),5,3)
light("Warm grazing strip",(4,1,5),900,(1,.76,.49),5,1.5)
light("Front fill",(0,-7,-1),550,(.68,.82,1),5,4)
# Camera, dark floor behind samples.
cube("Studio backplate",(0,1.0,0),(200,.10,200),mat("Blue black studio",(.012,.022,.039),.12,.8),bevel=0)
cam=bpy.data.cameras.new("Witness");cam.type="ORTHO";cam.ortho_scale=9.45
co=bpy.data.objects.new("Witness",cam);scene.collection.objects.link(co);co.location=(.45,-11,3.1);co.rotation_euler=(-co.location).to_track_quat("-Z","Y").to_euler();scene.camera=co
scene.frame_set(191)
bpy.ops.wm.save_as_mainfile(filepath=str(dest/"Mechanical-memory.blend"))
scene.render.filepath=str(dest/"Native.png");bpy.ops.render.render(write_still=True)
# Exclude studio environment/lights/camera; keep actual animated lab geometry.
bpy.ops.object.select_all(action="DESELECT")
for o in scene.objects:
 if o.type in {"MESH","EMPTY"} and o.name!="Studio backplate":o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(dest/"Mechanical-memory.glb"),export_format="GLB",use_selection=True,
 export_animation_mode="SCENE",export_frame_range=True,export_force_sampling=True,export_apply=True)
(dest/"native.json").write_text(json.dumps(dict(blender=bpy.app.version_string,poses=193,transform_error=err,volume_ratio_error=volerr),indent=2))

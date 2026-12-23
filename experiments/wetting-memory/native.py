"""Actual Cycles beauty witness from the same physical cap geometry."""
import bpy,sys,math,json,time
import numpy as np
from pathlib import Path
from mathutils import Vector
sys.path.insert(0,str(Path(__file__).resolve().parent))
from geometry import positions,topology,volume
out=Path(sys.argv[sys.argv.index("--")+1]);out.mkdir(parents=True,exist_ok=True)
data=json.loads(Path(__file__).with_name("data.json").read_text())
flags=sys.argv[sys.argv.index("--")+2:]
contact="contact" in flags;preview="preview" in flags
backlit="backlit" in flags or contact
prefix="Contact" if contact else "Backlit" if backlit else "Native"
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.render.engine="CYCLES";sc.cycles.device="CPU";sc.cycles.samples=128;sc.cycles.use_denoising=False
sc.cycles.max_bounces=12;sc.cycles.transmission_bounces=8;sc.cycles.glossy_bounces=6
sc.render.resolution_x=1280;sc.render.resolution_y=720;sc.render.resolution_percentage=50 if preview else 100;sc.view_settings.view_transform="AgX"
if preview:sc.cycles.samples=32
sc.world=bpy.data.worlds.new("Dark studio");sc.world.use_nodes=True;sc.world.node_tree.nodes["Background"].inputs[0].default_value=(.039,.061,.095,1);sc.world.node_tree.nodes["Background"].inputs[1].default_value=.22
def mat(name,col,metal=0,rough=.2,trans=0,ior=1.45):
 m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes.get("Principled BSDF");b.inputs["Base Color"].default_value=(*col,1);b.inputs["Metallic"].default_value=metal;b.inputs["Roughness"].default_value=rough;b.inputs["Transmission Weight"].default_value=trans;b.inputs["IOR"].default_value=ior
 return m
water=mat("Dielectric 1.333",(.99,.997,1),rough=.035,trans=1,ior=1.333)
board=mat("Etched slate",(.028,.042,.061),.42,.30)
grid=mat("Grid marks",(.13,.19,.23),.5,.32)
if backlit:
    # A real luminous calibration target: separate emitted radiance from
    # reflected studio light, so the grid is visible through the dielectric.
    for material,col,strength in [(board,(.065,.105,.15),.55),(grid,(.45,.60,.70),.80)]:
        bs=material.node_tree.nodes.get("Principled BSDF");bs.inputs["Metallic"].default_value=.07;bs.inputs["Emission Color"].default_value=(*col,1);bs.inputs["Emission Strength"].default_value=strength
gold=mat("Initial radius brass mark",(.62,.34,.075),.72,.27)
if backlit:
    bs=gold.node_tree.nodes.get("Principled BSDF");bs.inputs["Emission Color"].default_value=(.6,.28,.045,1);bs.inputs["Emission Strength"].default_value=.38
bg=mat("Studio floor",(.012,.018,.028),.05,.55)
f=topology();drops=[];start=data['frames'][0]['rows'][0]['a']
def cube(name,loc,dims,m,bevel=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=dims;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if bevel:
  mod=o.modifiers.new("Fine chamfer","BEVEL");mod.width=bevel;mod.segments=3
  o.modifiers.new("Normal correction","WEIGHTED_NORMAL")
 o.data.materials.append(m);return o
for j,x in enumerate((-.88,.88)):
 cube("Etched plate",(x,0,-.060 if contact else -.062),(1.65,1.7,.12),board,.04)
 # Gold reference ring and subdued grid in the actual surface plane.
 for k in range(-5,6):
  cube("Scale grid",(x+k*.145,0,.00005 if contact else -.001),( .004,1.48,.0001 if contact else .002),grid)
  cube("Scale grid",(x,k*.145,.00005 if contact else -.001),(1.48,.004,.0001 if contact else .002),grid)
 bpy.ops.mesh.primitive_torus_add(major_radius=start,minor_radius=.005,major_segments=160,minor_segments=8,location=(x,0,.001))
 ring=bpy.context.object;ring.name="Initial contact radius";ring.data.materials.append(gold)
 for poly in ring.data.polygons:poly.use_smooth=True
 p,n=positions(data['frames'][0]['rows'][j]);me=bpy.data.meshes.new("Cap");me.from_pydata(p.tolist(),[],f.tolist());me.update()
 o=bpy.data.objects.new("Ideal mobile" if j==0 else "Pinned history",me);bpy.context.collection.objects.link(o);o.location=(x,0,-.0002 if contact else .002);me.materials.append(water)
 for poly in me.polygons:poly.use_smooth=True
 # Custom normals respect the duplicated base ring (never shade across contact).
 me.normals_split_custom_set_from_vertices(n.tolist())
 drops.append(o)
cube("Studio stage",(0,0,-.25),(200,200,.2),bg)
def aim(o,target=(0,0,.15)):o.rotation_euler=(Vector(target)-o.location).to_track_quat("-Z","Y").to_euler()
def area(name,loc,power,size,size_y,color):
 d=bpy.data.lights.new(name,"AREA");d.energy=power;d.shape="RECTANGLE";d.size=size;d.size_y=size_y;d.color=color
 o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);o.location=loc;aim(o)
area("Large white key",(-1.4,1.8,3.),230,2.5,.85,(1,1,1))
area("Warm strip",(2.4,1.1,2.5),105,1.8,.32,(1,.80,.60))
area("Front fill",(-.2,-3,2),40,2,1.5,(.76,.88,1))
ca=bpy.data.cameras.new("Macro lens");ca.type="ORTHO";ca.ortho_scale=3.85
co=bpy.data.objects.new("Macro lens",ca);bpy.context.collection.objects.link(co);co.location=(0,-5,2.35);aim(co);sc.camera=co
err=0.;vErr=0.
# Use actual mesh writes for every sampled physical time, not just stills.
for i,F in enumerate(data["frames"]):
 for j,o in enumerate(drops):
  p,n=positions(F["rows"][j]);o.data.vertices.foreach_set("co",np.ascontiguousarray(p,np.float32).ravel());o.data.normals_split_custom_set_from_vertices(n.tolist());o.data.update()
  a=np.empty(p.size,np.float32);o.data.vertices.foreach_get("co",a);xyz=a.reshape(-1,3)
  err=max(err,float(np.max(abs(xyz-p))));vErr=max(vErr,abs(volume(xyz.astype(float),f)/F["volume"]-1))
assert err<1e-6 and vErr<.0014,(err,vErr)
if "validation-only" in sys.argv[sys.argv.index("--")+2:]:
    (out/"native-final-clock.json").write_text(json.dumps(dict(version=bpy.app.version_string,poses=193,vertex_error_mm=err,mesh_volume_error=vErr),indent=2))
    raise SystemExit(0)
runs=[]
for i in ((86,) if preview else (86,192)):
 for j,o in enumerate(drops):
  p,n=positions(data["frames"][i]["rows"][j]);o.data.vertices.foreach_set("co",np.ascontiguousarray(p,np.float32).ravel());o.data.normals_split_custom_set_from_vertices(n.tolist());o.data.update()
 sc.render.filepath=str(out/f"{prefix}{'-preview' if preview else ''}-{i}.png");t=time.monotonic();bpy.ops.render.render(write_still=True);runs.append(time.monotonic()-t)
(out/("contact-preview.json" if contact and preview else "contact.json" if contact else "backlit.json" if backlit else "native.json")).write_text(json.dumps(dict(version=bpy.app.version_string,poses=193,vertex_error_mm=err,mesh_volume_error=vErr,renders=runs),indent=2))
if not preview:bpy.ops.wm.save_as_mainfile(filepath=str(out/("Wetting-memory-contact.blend" if contact else "Wetting-memory-backlit.blend" if backlit else "Wetting-memory-final.blend")))

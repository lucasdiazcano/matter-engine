"""CPU Cycles renders of actual Barkley u=.5 surfaces coloured by recovery v.

No modeled solid, surface tension, chemical glow, or artist-generated motion.
The shading is a diagnostic sculpture. Read only previously extracted meshes.
"""
from __future__ import annotations
import math,sys,time
from pathlib import Path
import bpy
import numpy as np
from mathutils import Vector

argv=sys.argv[sys.argv.index("--")+1:]
source=Path(argv[0]);out=Path(argv[1]);out.mkdir(parents=True,exist_ok=True)
only=int(argv[2]) if len(argv)>2 else None
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine="CYCLES";scene.cycles.device="CPU"
scene.cycles.samples=56;scene.cycles.use_denoising=False
scene.cycles.use_adaptive_sampling=True;scene.cycles.adaptive_threshold=.045
scene.cycles.max_bounces=6;scene.cycles.diffuse_bounces=2;scene.cycles.glossy_bounces=3
scene.render.threads_mode="FIXED";scene.render.threads=6
scene.render.resolution_x=scene.render.resolution_y=600
scene.render.resolution_percentage=100;scene.render.image_settings.file_format="PNG"
scene.render.fps=24;scene.view_settings.view_transform="AgX"
scene.world=bpy.data.worlds.new("Dark exhibit")
scene.world.use_nodes=True
scene.world.node_tree.nodes["Background"].inputs["Color"].default_value=(.055,.075,.115,1)
scene.world.node_tree.nodes["Background"].inputs["Strength"].default_value=.25


def material(name,col,rough=.35,metal=0):
    m=bpy.data.materials.new(name);m.use_nodes=True
    bs=m.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value=(*col,1);bs.inputs["Roughness"].default_value=rough;bs.inputs["Metallic"].default_value=metal
    return m


stage=material("Graphite stage",(.025,.039,.055),.38,.25)
edge=material("Domain guide",(.075,.116,.15),.29,.6)
m=material("Excitation isosurface diagnostic",(.2,.2,.2),.24,.16)
nt=m.node_tree;bs=nt.nodes.get("Principled BSDF")
attr=nt.nodes.new("ShaderNodeVertexColor");attr.layer_name="RecoveryColor"
nt.links.new(attr.outputs["Color"],bs.inputs["Base Color"])
nt.links.new(attr.outputs["Color"],bs.inputs["Emission Color"])
bs.inputs["Emission Strength"].default_value=.17
bs.inputs["Coat Weight"].default_value=.52
bs.inputs["Coat Roughness"].default_value=.22
bs.inputs["Specular IOR Level"].default_value=.42
# Diagnostic translucency to expose overlapping wave sheets; not a solid
# crystalline material. A constant opacity does not change geometry.
output=nt.nodes.get("Material Output")
nt.links.remove(output.inputs[0].links[0])
trans=nt.nodes.new("ShaderNodeBsdfTransparent")
mix=nt.nodes.new("ShaderNodeMixShader");mix.inputs[0].default_value=.17
nt.links.new(bs.outputs[0],mix.inputs[1]);nt.links.new(trans.outputs[0],mix.inputs[2])
nt.links.new(mix.outputs[0],output.inputs[0])

# Physical studio floor, diagnostic domain boundaries. No moving camera.
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,-1.20))
floor=bpy.context.object;floor.name="Dark stage";floor.dimensions=(2.25,2.25,.18)
bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);floor.data.materials.append(stage)
mod=floor.modifiers.new("Rounded stage","BEVEL");mod.width=.055;mod.segments=4
floor.modifiers.new("Normals","WEIGHTED_NORMAL")

# Only four subtle upright corner guides on the physical sampling cube:
# they clarify that the isosurface is clipped by the numerical domain.
def rod(p,q,r,mat):
    p,q=Vector(p),Vector(q);d=q-p
    bpy.ops.mesh.primitive_cylinder_add(vertices=12,radius=r,depth=d.length,location=(p+q)/2)
    o=bpy.context.object;o.rotation_euler=d.to_track_quat("Z","Y").to_euler();o.data.materials.append(mat)
    return o

for x,y in ((-1,-1),(1,-1),(1,1),(-1,1)):
    # short corner markers at top and bottom rather than a distracting wire cage
    rod((x,y,-1.04),(x,y,-.93),.008,edge)


def area(name,p,target,energy,col,size):
    data=bpy.data.lights.new(name,"AREA");data.energy=energy;data.color=col;data.shape="DISK";data.size=size
    o=bpy.data.objects.new(name,data);scene.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(target)-o.location).to_track_quat("-Z","Y").to_euler()
area("Soft key",(-3,-4,4),(0,0,0),610,(.92,.96,1),3.5)
area("Warm rim",(3,3,3),(0,0,0),520,(1,.74,.42),2.4)
area("Cool fill",(4,-1,1),(0,0,0),330,(.47,.70,1),3.2)
area("Top",(-.5,1,5),(0,0,0),160,(.95,.97,1),2.1)

cam=bpy.data.objects.new("Camera",bpy.data.cameras.new("Camera"));scene.collection.objects.link(cam);scene.camera=cam
cam.location=(4.8,-5.5,3.7);target=(0,0,-.08);cam.data.type="ORTHO";cam.data.ortho_scale=3.75
cam.rotation_euler=(Vector(target)-cam.location).to_track_quat("-Z","Y").to_euler()

def recovery_color(rec):
    # Warm leading edge / cooled blue recovery. Display choice only.
    # At u=.5 the two branches naturally separate in the v field.
    w=np.clip((rec-.08)/.40,0,1);w=w*w*(3-2*w)
    warm=np.array([.92,.46,.19]);cool=np.array([.055,.29,.55])
    rgb=warm[None]*(1-w[:,None])+cool[None]*w[:,None]
    return np.column_stack((rgb,np.ones(len(rgb)))).astype(np.float32)


def make_surface(data):
    pts=data["vertices"];faces=data["faces"]
    if not len(pts):return None
    mesh=bpy.data.meshes.new("Wavefront");mesh.from_pydata(pts.tolist(),[],faces.tolist());mesh.update()
    obj=bpy.data.objects.new("Wavefront",mesh);scene.collection.objects.link(obj)
    mesh.materials.append(m)
    for poly in mesh.polygons:poly.use_smooth=True
    colors=mesh.color_attributes.new(name="RecoveryColor",type="FLOAT_COLOR",domain="POINT")
    colors.data.foreach_set("color",recovery_color(data["recovery"]).ravel())
    mesh.color_attributes.active_color=colors
    return obj


def delete_surface(obj):
    if obj is None:return
    mesh=obj.data;bpy.data.objects.remove(obj,do_unlink=True);bpy.data.meshes.remove(mesh)


paths=sorted(source.glob("mesh-*.npz"))
if only is not None:paths=[source/f"mesh-{only:04d}.npz"]
start=time.monotonic()
for path in paths:
    k=int(path.stem.split("-")[-1])
    data=np.load(path);ob=make_surface(data)
    scene.render.filepath=str(out/f"frame-{k:04d}.png")
    bpy.ops.render.render(write_still=True)
    if k==90 and ob is not None and only is None:
        # Final diagnostic surface only, not chamber/stage. Open domain seams
        # are expected; it is not a watertight asset or consumer release.
        bpy.ops.object.select_all(action="DESELECT");ob.select_set(True);bpy.context.view_layer.objects.active=ob
        bpy.ops.export_scene.gltf(filepath=str(out/"wavefront-final.glb"),export_format="GLB",use_selection=True,export_yup=True,export_materials="EXPORT")
    delete_surface(ob)
    print("MESH_FRAME",k,"seconds",time.monotonic()-start,flush=True)

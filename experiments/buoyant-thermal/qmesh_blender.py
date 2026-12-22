"""Independent actual Cycles renderer of constant-Q triangulated surfaces."""
import sys,math
from pathlib import Path
import numpy as np
import bpy
from mathutils import Vector
args=sys.argv[sys.argv.index("--")+1:]
src,out=map(Path,args[:2]);out.mkdir(exist_ok=True,parents=True)
size=int(args[2]);samples=int(args[3])
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=samples;scene.cycles.use_denoising=False
scene.cycles.max_bounces=4;scene.cycles.diffuse_bounces=2;scene.cycles.glossy_bounces=2
scene.render.threads_mode='FIXED';scene.render.threads=4
scene.render.resolution_x=scene.render.resolution_y=size;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGB'
scene.world.use_nodes=True;bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.012,.020,.040,1);bg.inputs[1].default_value=.5
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast'
m=bpy.data.materials.new("Q diagnostic iso-surface");m.use_nodes=True;n=m.node_tree.nodes;p=n.get('Principled BSDF')
p.inputs['Metallic'].default_value=.26;p.inputs['Roughness'].default_value=.39
attribute=n.new('ShaderNodeVertexColor');attribute.layer_name='Pigment';m.node_tree.links.new(attribute.outputs['Color'],p.inputs['Base Color'])
def area(name,position,power,color,size):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.color=color;d.shape='DISK';d.size=size
 ob=bpy.data.objects.new(name,d);scene.collection.objects.link(ob);ob.location=position;ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()
area('Key',(-4,-4,6),560,(1.,.89,.78),4.2)
area('Fill',(4,-2,2),260,(.68,.82,1),3.4)
area('Rim',(1,4,4.2),680,(.80,.9,1),3.)
bpy.ops.object.camera_add(location=(3.6,-9.5,1.35))
cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,-.15))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO';cam.data.ortho_scale=5.3;scene.camera=cam
for f in sorted(src.glob('*.npz')):
 a=np.load(f);v=a['vertices'];faces=a['faces'];c=a['colors'];ob=None
 if len(v):
    mesh=bpy.data.meshes.new('Q levels '+f.stem);mesh.from_pydata(v.tolist(),[],faces.tolist());mesh.update()
    ob=bpy.data.objects.new('Q isosurface',mesh);scene.collection.objects.link(ob);mesh.materials.append(m)
    attr=mesh.color_attributes.new(name='Pigment',type='FLOAT_COLOR',domain='POINT')
    attr.data.foreach_set('color',np.ascontiguousarray(c).ravel())
    for poly in mesh.polygons:poly.use_smooth=True
 if ob is not None and f.stem=='060' and len(args)>4:
    bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob
    bpy.ops.export_scene.gltf(filepath=str(Path(args[4]).resolve()),export_format='GLB',use_selection=True)
 scene.render.filepath=str((out/(f.stem+'.png')).resolve());bpy.ops.render.render(write_still=True)
 if ob is not None:bpy.data.objects.remove(ob,do_unlink=True);bpy.data.meshes.remove(mesh)

"""Blender 4.3.2 CPU lookdev of measured lattice geometry, no external assets."""
import bpy,sys,math
import numpy as np
from mathutils import Vector
from pathlib import Path
args=sys.argv[sys.argv.index('--')+1:];file,out,w,h,mode=args
w,h=int(w),int(h); data=np.load(file)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def material(name,base,rough,metal,trans=0,coat=.25):
    m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*base,1)
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*base,1);p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal;p.inputs['Transmission Weight'].default_value=trans
    p.inputs['IOR'].default_value=1.52;p.inputs['Coat Weight'].default_value=coat
    p.inputs['Coat Roughness'].default_value=.12
    return m
def make_mesh(name,verts,faces,mats,ids=None):
    me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
    ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob)
    for m in mats:me.materials.append(m)
    if ids is not None:me.polygons.foreach_set('material_index',ids.astype(np.int32))
    return ob
v=data['vertices']/14;f=data['faces'];ids=data['material']
if mode in ('glass','macro'):
    mats=[material('Polished smoky mineral',(.61,.83,.89),.12,.0,.86),material('outer sawn edge',(.14,.31,.37),.25,.02,.50),material('fresh cleavage',(.50,.72,.80),.34,.02,.48)]
else:
    mats=[material('Polished graphite',(.027,.086,.107),.24,.42),material('Machined edge',(.035,.16,.19),.30,.35),material('Fresh fracture',(.15,.32,.37),.28,.20)]
ob=make_mesh('Actual reconstructed dual cells',v.tolist(),f.tolist(),mats,ids)
# background plane with no artificial fracture lines.
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.34));floor=bpy.context.object;floor.name='Dark optical stage';floor.data.materials.append(material('Stage',(.009,.013,.021),.39,.12,0,0))
def target(ob,p):ob.rotation_euler=(Vector(p)-ob.location).to_track_quat('-Z','Y').to_euler()
def area(name,loc,power,col,size,targetp=(0,0,0),size_y=None):
    light=bpy.data.lights.new(name,'AREA');light.energy=power;light.color=col;light.shape='RECTANGLE' if size_y else 'DISK';light.size=size
    if size_y:light.size_y=size_y
    o=bpy.data.objects.new(name,light);bpy.context.collection.objects.link(o);o.location=loc;target(o,targetp)
area('Window key',(-3.4,-3.4,5.8),760,(.76,.89,1.),4.6,size_y=1.8)
area('Warm edge',(3.4,2.3,2.2),620,(1.,.65,.32),2.7,size_y=.8)
area('Cool strip',(-3.4,3.9,1.4),480,(.25,.66,1.),3.2,size_y=.45)
area('Soft fill',(1.6,-1.0,6.4),160,(.62,.79,1.),4.2)
cam=bpy.data.cameras.new('Macro camera');c=bpy.data.objects.new('Macro camera',cam);bpy.context.collection.objects.link(c);c.location=(.6,-4.0,9.1);target(c,(0,0,0));cam.type='ORTHO';cam.ortho_scale=7.6 if w>h else 11.5
if mode=='macro':
    c.location=(3.5,-5.7,4.8);target(c,(1.05,.12,0));cam.ortho_scale=3.7 if w>h else 5.3
    # Longer grazing rectangular key reveals the fresh fracture wall.
    area('Low grazing',(-1.5,-3.5,.95),440,(.65,.88,1.),3.5,(1.0,.0,0),.22)
scene=bpy.context.scene;scene.camera=c;scene.render.engine='CYCLES';scene.cycles.samples=128 if w>=1920 or h>=1920 else 64;scene.cycles.use_adaptive_sampling=True;scene.cycles.adaptive_threshold=.025;scene.cycles.use_denoising=False
scene.render.resolution_x=w;scene.render.resolution_y=h;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.filepath=out
scene.world.color=(.035,.035,.035)
scene.view_settings.view_transform='AgX'
scene.render.threads_mode='FIXED';scene.render.threads=6
bpy.ops.render.render(write_still=True)

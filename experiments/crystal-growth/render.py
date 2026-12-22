"""Local Cycles macro-photographic ice, exact 3D grown surfaces.
Usage blender -b --factory-startup --disable-autoexec -t 4 --python render.py -- CSV OUTPUT STEPS MODE.
STEPS comma separated, mode top / angle / movie. Output must not exist.
"""
import sys,os,math,csv,time
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from mesh import boundary
import bpy
from mathutils import Vector
p,out,steps,mode=sys.argv[sys.argv.index('--')+1:]
out=Path(out);out.mkdir(exist_ok=False)
steps=[int(x) for x in steps.split(',')]
with open(p) as f:
    rows=[(int(a['q']),int(a['r']),int(a['z']),int(a['birth'])) for a in csv.DictReader(f)]
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=int(os.environ.get('MATTER_SPP', '64' if mode!='movie' else '24'))
scene.cycles.use_denoising=False;scene.cycles.max_bounces=8;scene.cycles.transmission_bounces=8
scene.cycles.glossy_bounces=4;scene.cycles.diffuse_bounces=3
scene.cycles.use_adaptive_sampling=False
scene.render.threads_mode='FIXED';scene.render.threads=4
scene.render.resolution_x=int(os.environ.get('MATTER_RES','800' if mode!='movie' else '540'))
scene.render.resolution_y=scene.render.resolution_x
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGB'
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.world.use_nodes=True
bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.025,.038,.064,1);bg.inputs[1].default_value=.23
def material():
    mat=bpy.data.materials.new('Clear / frosted ice');mat.use_nodes=True
    n=mat.node_tree.nodes;links=mat.node_tree.links
    pr=n.get('Principled BSDF')
    pr.inputs['Base Color'].default_value=(.97,.99,1.,1)
    pr.inputs['Metallic'].default_value=0
    pr.inputs['IOR'].default_value=1.31
    pr.inputs['Roughness'].default_value=.12
    pr.inputs['Transmission Weight'].default_value=.98
    pr.inputs['Coat Weight'].default_value=0.
    # Subtle surface micro-roughness is shading only, not generated structure.
    tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=150.;tex.inputs['Detail'].default_value=2.
    mapr=n.new('ShaderNodeMapRange')
    mapr.inputs['To Min'].default_value=.025;mapr.inputs['To Max'].default_value=.08
    links.new(tex.outputs['Fac'],mapr.inputs['Value']);links.new(mapr.outputs['Result'],pr.inputs['Roughness'])
    return mat
# One exact boundary object. Each growth state is rebuilt from its actual
# birth times. Ice IOR, actual transmissive paths against a real backdrop.
mat=material()
def plane():
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-3.0 if mode=='column' else -.9))
    ob=bpy.context.object;m=bpy.data.materials.new('Deep slate studio');m.use_nodes=True
    pr=m.node_tree.nodes.get('Principled BSDF');pr.inputs['Base Color'].default_value=(.012,.019,.03,1)
    pr.inputs['Roughness'].default_value=.85;ob.data.materials.append(m)
plane()
def area(name,pos,target,energy,color,size,shape='DISK',size_y=1):
    dat=bpy.data.lights.new(name,'AREA');dat.energy=energy;dat.color=color;dat.shape=shape;dat.size=size
    if shape=='RECTANGLE':dat.size_y=size_y
    ob=bpy.data.objects.new(name,dat);bpy.context.collection.objects.link(ob);ob.location=pos
    ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()
area('Broad key',(-4.5,-3,2.0),(0,0,0),390,(.81,.91,1.),4,'RECTANGLE',.65)
area('Warm rim',(3,3,1.8),(0,0,0),320,(1.,.82,.63),3.5,'RECTANGLE',.45)
area('Blue edge',(-4,3,.7),(0,0,0),420,(.45,.76,1.),3.4,'RECTANGLE',.5)
area('Soft fill',(2,-4,5),(0,0,0),80,(.86,.94,1.),2)
camd=bpy.data.cameras.new('Macro camera');cam=bpy.data.objects.new('Macro camera',camd);bpy.context.collection.objects.link(cam);scene.camera=cam
camd.type='ORTHO';camd.ortho_scale=6.35
if mode=='column':cam.location=(6,-8,5)
elif mode in ('angle','movie'):cam.location=(1.5,-3.4,6.8)
else:cam.location=(.0,-2.0,8.0)
cam.rotation_euler=(Vector((0,0,0))-cam.location).to_track_quat('-Z','Y').to_euler()
scale=.12 if mode=='column' else .037
ob=None
for frame,t in enumerate(steps):
    cells=[(q,r,z) for q,r,z,b in rows if b<=t]
    verts,faces=boundary(cells,scale)
    if ob:
        old=ob.data;bpy.data.objects.remove(ob,do_unlink=True);bpy.data.meshes.remove(old)
    me=bpy.data.meshes.new(f'Ice boundary {t}');me.from_pydata(verts,[],faces);me.update()
    ob=bpy.data.objects.new('Grown crystal',me);bpy.context.collection.objects.link(ob);me.materials.append(mat)
    if mode=='column':
        mod=ob.modifiers.new('Sub-cell bevel','BEVEL');mod.width=scale*.075;mod.segments=2;mod.limit_method='ANGLE';mod.angle_limit=.2;mod.use_clamp_overlap=True
    # Deterministic same camera/exposure; no shape extrapolation.
    scene.cycles.seed=4
    scene.render.filepath=str(out/f'{frame:03d}.png')
    start=time.perf_counter()
    bpy.ops.render.render(write_still=True)
    print(f'WITNESS step={t} cells={len(cells)} faces={len(faces)} render={time.perf_counter()-start:.3f}',flush=True)

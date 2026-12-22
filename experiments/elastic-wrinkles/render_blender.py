"""Native CPU Cycles witness: two same-seed PDE samples, identical optics.

    blender -b --factory-startup --disable-autoexec --python render_blender.py -- DATA OUT H preview
    blender -b --factory-startup --disable-autoexec --python render_blender.py -- DATA OUT H full

The circular display patches are cropped from the periodic solution. Sidewall
and thin-film appearance are illustrative; no circular boundary, material
calibration, optical thickness coupling or physical GPU claim.
"""
from pathlib import Path
import sys, math
import numpy as np
import bpy
from mathutils import Vector

args=sys.argv[sys.argv.index('--')+1:]
data,out=Path(args[0]),Path(args[1]);layout,mode=args[2:4]
out.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU'
s.cycles.samples=48 if mode in ('preview','compact','point','control') else (128 if mode=='hero' else 96)
if mode in ('full','hero'):
    s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.025 if mode=='hero' else .035;s.cycles.adaptive_min_samples=24
s.cycles.use_denoising=False;s.cycles.seed=19;s.cycles.use_animated_seed=False
s.render.threads_mode='FIXED';s.render.threads=4
s.render.resolution_x,s.render.resolution_y=(960,540) if layout=='H' else (540,960)
if mode=='hero':s.render.resolution_x*=2;s.render.resolution_y*=2
s.render.resolution_percentage=100;s.render.fps=24
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB'
s.render.film_transparent=False
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=-.4
world=bpy.data.worlds.new('Dark studio');world.use_nodes=True;s.world=world
world.node_tree.nodes['Background'].inputs[0].default_value=(.014,.022,.038,1)
world.node_tree.nodes['Background'].inputs[1].default_value=.24

def material(name,base,metal,rough):
    m=bpy.data.materials.new(name);m.use_nodes=True
    p=m.node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=(*base,1)
    p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
    return m,p
top,bsdf=material('Polished alloy film',(.15,.24,.35),.92,.24)
bsdf.inputs['Coat Weight'].default_value=.22;bsdf.inputs['Coat Roughness'].default_value=.14
# Thin-film is fixed optical study, not derived from strain or scale.
# Neutral alloy isolates shape under common light, no false spectral mapping.
side,_=material('Ceramic substrate edge',(.025,.037,.052),.45,.31)
gold,_=material('Brushed edge trim',(.24,.15,.06),.8,.27)

def area(name,loc,target,energy,size,secondary,color):
    light=bpy.data.lights.new(name,'AREA');light.energy=energy;light.shape='RECTANGLE'
    light.size=size;light.size_y=secondary;light.color=color
    o=bpy.data.objects.new(name,light);s.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
    return o

camdata=bpy.data.cameras.new('Museum camera');cam=bpy.data.objects.new('Museum camera',camdata)
s.collection.objects.link(cam);s.camera=cam
cam.location=(0,-13,14);cam.rotation_euler=(Vector((0,0,0))-cam.location).to_track_quat('-Z','Y').to_euler()
camdata.type='ORTHO';camdata.ortho_scale=12.4 if layout=='H' else 10.8
up=cam.rotation_euler.to_matrix()@Vector((0,1,0))
centers=[Vector((-2.92,0,0)),Vector((2.92,0,0))] if layout=='H' else [up*2.36,up*-2.36]

R=2.55; nr=60; na=192; model_length=16*math.pi; model_scale=6/model_length
# Crop radius 2.55 from a six-unit-wide display patch.
ang=np.arange(na)*2*np.pi/na
rr=np.arange(1,nr+1)*R/nr
xx=np.concatenate([[0],(rr[:,None]*np.cos(ang)[None,:]).ravel()])
yy=np.concatenate([[0],(rr[:,None]*np.sin(ang)[None,:]).ravel()])
base_xy=np.stack((xx,yy),axis=1)
topcount=len(xx)
face=[]
for j in range(na):face.append((0,1+j,1+(j+1)%na))
for i in range(nr-1):
    a=1+i*na;b=a+na
    for j in range(na):
        k=(j+1)%na;face.append((a+j,b+j,b+k,a+k))
topfaces=len(face)
last=1+(nr-1)*na
# Add two rings under the wrinkled top, thin band for material edge; closed bottom.
for j in range(na):
    k=(j+1)%na;face.append((last+j,topcount+j,topcount+k,last+k))
for j in range(na):
    k=(j+1)%na;face.append((topcount+j,topcount+na+j,topcount+na+k,topcount+k))
face.append(tuple(reversed(range(topcount+na,topcount+2*na))))
allxy=np.concatenate([base_xy,base_xy[last:last+na],base_xy[last:last+na]],axis=0)
verts=np.zeros((len(allxy),3),np.float32);verts[:,:2]=allxy
verts[topcount:topcount+na,2]=-.10
verts[topcount+na:,2]=-.27
gx=(xx/6+.5)*128;gy=(yy/6+.5)*128
ix=np.floor(gx).astype(int)%128;iy=np.floor(gy).astype(int)%128
fx=gx-np.floor(gx);fy=gy-np.floor(gy)
def sample(u):
    return ((1-fy)*((1-fx)*u[iy,ix]+fx*u[iy,(ix+1)%128])
           +fy*((1-fx)*u[(iy+1)%128,ix]+fx*u[(iy+1)%128,(ix+1)%128]))*model_scale

def make(name,center):
    me=bpy.data.meshes.new(name);me.from_pydata(verts.tolist(),[],face);me.update()
    o=bpy.data.objects.new(name,me);s.collection.objects.link(o);o.location=center
    for m in [top,side,gold]:me.materials.append(m)
    for p in me.polygons:
        p.use_smooth=p.index<topfaces
        p.material_index=0 if p.index<topfaces else (2 if p.index<topfaces+na else 1)
    return o

objs=[make('Uniaxial compression',centers[0]),make('Biaxial compression',centers[1])]
# Optical rigs follow each specimen with identical relative vectors/intensities.
# Separate placements create no light linking; cross illumination is mild.
for j,c in enumerate(centers):
    area(f'Key strip {j}',c+Vector((-2.5,-1,5.7)),c,380,4.2,.72,(.91,.96,1))
    area(f'Warm softbox {j}',c+Vector((2,2.3,3.8)),c,270,1.2,3.4,(1,.64,.30))
    area(f'Cyan rim {j}',c+Vector((-3,2,1.8)),c,210,2.5,.8,(.16,.55,1))
    area(f'Front fill {j}',c+Vector((.5,-4,2.7)),c,65,3.4,2.,(.62,.78,1))

names=('subcritical','biaxial') if mode=='control' else ('uniaxial','biaxial')
arrays=[np.load(data/f'{name}.npz')['field'] for name in names]
if mode=='compact':
    sys.path.insert(0,str(Path(__file__).resolve().parent))
    from compact import unpack
    sources=[np.load(data/f'{name}-compact.npz') for name in ('uniaxial','biaxial')]
    arrays=[unpack(x['indices'],x['field'],int(x['count'])) for x in sources]
frames=[0,37,95] if mode=='preview' else ([37] if mode in ('compact','point') else ([95] if mode in ('hero','control') else range(96)))
for i in frames:
    for ob,arr in zip(objs,arrays):
        v=verts.copy();v[:topcount,2]=sample(arr[i])
        ob.data.vertices.foreach_set('co',v.ravel());ob.data.update()
    s.render.filepath=str(out/f'{layout}-{i:03}.png')
    bpy.ops.render.render(write_still=True)
    print('WITNESS_FRAME',layout,i,flush=True)

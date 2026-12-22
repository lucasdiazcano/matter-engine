"""Independent local Blender Cycles witness, actual DEM particle positions/radii.
Geometry Nodes instances, no object-per-grain duplication; real light transport.
No OIDN assumption, no measured photometric/material calibration.
"""
import sys,math,struct,random,time
from pathlib import Path
import bpy
import numpy as np
from mathutils import Vector
source,out,frame=sys.argv[sys.argv.index('--')+1:];frame=int(frame)
with open(source,'rb') as f:n,frames,sub,fields=struct.unpack('<IIII',f.read(16))
assert 0<=frame<frames and sub==3 and fields==14
arr=np.memmap(source,mode='r',dtype='<f4',offset=16,shape=(frames,sub,n,14))[frame,0]
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=96;scene.cycles.use_denoising=False
scene.cycles.max_bounces=6;scene.cycles.diffuse_bounces=3;scene.cycles.glossy_bounces=4
scene.render.threads_mode='FIXED';scene.render.threads=4
scene.render.resolution_x=640;scene.render.resolution_y=640;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.filepath=str(Path(out).resolve())
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=-1.25
scene.world.use_nodes=True;bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.018,.024,.037,1);bg.inputs[1].default_value=.25
def material(name,col,rough):
 m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;p=n.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*col,1);p.inputs['Roughness'].default_value=rough;p.inputs['IOR'].default_value=1.48
 noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=30;noise.inputs['Detail'].default_value=3
 bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.12;bump.inputs['Distance'].default_value=.00006
 l.new(noise.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs['Normal'],p.inputs['Normal'])
 return m
def points(name,pts,radii,m,segments,rings):
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(pts,[],[]);mesh.update()
 at=mesh.attributes.new('radius','FLOAT','POINT');at.data.foreach_set('value',np.array(radii,dtype=np.float32))
 ob=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(ob)
 mod=ob.modifiers.new('Exact sphere instancing','NODES');g=bpy.data.node_groups.new(name,'GeometryNodeTree');mod.node_group=g
 g.interface.new_socket(name='Geometry',in_out='INPUT',socket_type='NodeSocketGeometry')
 g.interface.new_socket(name='Geometry',in_out='OUTPUT',socket_type='NodeSocketGeometry')
 nodes=g.nodes;links=g.links;inp=nodes.new('NodeGroupInput');outp=nodes.new('NodeGroupOutput')
 sphere=nodes.new('GeometryNodeMeshUVSphere');sphere.inputs['Segments'].default_value=segments;sphere.inputs['Rings'].default_value=rings;sphere.inputs['Radius'].default_value=1
 shade=nodes.new('GeometryNodeSetShadeSmooth');links.new(sphere.outputs['Mesh'],shade.inputs['Geometry'])
 mt=nodes.new('GeometryNodeSetMaterial');mt.inputs['Material'].default_value=m;links.new(shade.outputs['Geometry'],mt.inputs['Geometry'])
 inst=nodes.new('GeometryNodeInstanceOnPoints');links.new(inp.outputs['Geometry'],inst.inputs['Points']);links.new(mt.outputs['Geometry'],inst.inputs['Instance'])
 radius=nodes.new('GeometryNodeInputNamedAttribute');radius.data_type='FLOAT';radius.inputs['Name'].default_value='radius'
 combine=nodes.new('ShaderNodeCombineXYZ')
 for q in ('X','Y','Z'):links.new(radius.outputs['Attribute'],combine.inputs[q])
 links.new(combine.outputs['Vector'],inst.inputs['Scale']);links.new(inst.outputs['Instances'],outp.inputs['Geometry'])
 return ob
# Same stable t and palette as deterministic renderer, quantized to three base groups.
def hash32(x):
 x&=0xffffffff;x^=x>>16;x=(x*0x7feb352d)&0xffffffff;x^=x>>15;x=(x*0x846ca68b)&0xffffffff;x^=x>>16;return x
def rand(i):return (hash32(i)&0xffffff)/16777216
pal=[((.45,.25,.108),.52),((.40,.46,.53),.46),((.095,.12,.15),.55)]
for k,(col,rough) in enumerate(pal):
 ids=[i for i in range(n) if (0 if rand(i+73)<.66 else 1 if rand(i+73)<.92 else 2)==k]
 points(f'Granular particles {k}',[tuple(arr[i,:3]) for i in ids],[float(arr[i,3]) for i in ids],material('Ceramic '+str(k),col,rough),48,24)
# Same rough-bed lattice over full macro view; floor clips lower halves.
bed=[]
for y in range(-70,71):
 for x in range(-70,71):bed.append(((x+.5*(y&1))*.016,y*.016*math.sqrt(3)/2,-.004))
points('Fixed rough substrate',bed,[.008]*len(bed),material('Rough basalt',(.045,.055,.065),.82),24,12)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,0));floor_mat=material('Slate floor',(.019,.027,.035),.86);bpy.context.object.data.materials.append(floor_mat)
# Seamless matte cyclorama behind the true rough bed, no visible horizon.
profile=[(1.08,0)]+[(1.08+.85*math.sin(i*math.pi/2/32),.85*(1-math.cos(i*math.pi/2/32))) for i in range(1,33)]+[(1.93,3)]
v=[(x,y,z) for y,z in profile for x in (-3,3)]
faces=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(profile)-1)]
me=bpy.data.meshes.new('Cyclorama');me.from_pydata(v,[],faces);me.update();ob=bpy.data.objects.new('Cyclorama',me);bpy.context.collection.objects.link(ob);me.materials.append(floor_mat)
for q in me.polygons:q.use_smooth=True
def light(name,pos,target,energy,col,sx,sy):
 d=bpy.data.lights.new(name,'AREA');d.energy=energy;d.color=col;d.shape='RECTANGLE';d.size=sx;d.size_y=sy
 ob=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(ob);ob.location=pos;ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()
light('Broad warm key',(-.48,-.64,.85),(0,0,.04),100,(1,.91,.80),.72,.48)
light('Cool fill',(.68,-.25,.52),(0,0,.05),40,(.67,.83,1),.5,.43)
light('Rim',(-.15,.72,.55),(0,0,.04),65,(.86,.93,1),.55,.27)
eye=Vector((.46,-.49,.28));target=Vector((.03,-.03,.065));dist=(target-eye).length
camd=bpy.data.cameras.new('Macro camera');cam=bpy.data.objects.new('Macro camera',camd);bpy.context.collection.objects.link(cam);scene.camera=cam
cam.location=eye;cam.rotation_euler=(target-eye).to_track_quat('-Z','Y').to_euler()
camd.sensor_width=36;camd.lens=36*dist/.63
camd.dof.use_dof=True;camd.dof.focus_distance=dist;camd.dof.aperture_fstop=4.2
start=time.perf_counter()
bpy.ops.render.render(write_still=True)
print('CYCLES_WITNESS',n,'bed',len(bed),'render_s',time.perf_counter()-start,flush=True)

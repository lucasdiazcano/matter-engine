"""Blender synthetic composition-tinted alloy witness, not measured optical constants."""
import json,math,time,resource,sys
from pathlib import Path
import bpy
import numpy as np
from mathutils import Vector

root=Path(__file__).resolve().parents[1]
data=json.loads((root/'evidence/trajectories.json').read_text())
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def mat(name,color,metal=0.,rough=.35):
    m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*color,1)
    b=m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=(*color,1);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough
    return m

def linear(s):
    s=s/255
    return s/12.92 if s<=.04045 else ((s+.055)/1.055)**2.4
A=np.array([linear(x) for x in (181,107,45)])
B=np.array([linear(x) for x in (100,135,165)])
surface=mat('Composition false color',(1,1,1),.78,.31)
nodes=surface.node_tree.nodes;links=surface.node_tree.links
attr=nodes.new('ShaderNodeVertexColor');attr.layer_name='composition_tint';links.new(attr.outputs['Color'],nodes.get('Principled BSDF').inputs['Base Color'])
noise=nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=110
ramp=nodes.new('ShaderNodeMapRange');ramp.inputs['To Min'].default_value=.255;ramp.inputs['To Max'].default_value=.35
links.new(noise.outputs['Fac'],ramp.inputs['Value']);links.new(ramp.outputs['Result'],nodes.get('Principled BSDF').inputs['Roughness'])
wiremat=mat('Inert marker bright alloy',(.83,.89,.94),.45,.18)
plinth=mat('Graphite ceramic',(.022,.037,.062),.22,.45)
floor=mat('Dark neutral floor',(.008,.014,.021),0,.65)
N=513;S=32
objs=[];metrics=[]
def ring(j):
    a=2*math.pi*j/S
    p=lambda x:math.copysign(math.sqrt(abs(x)),x)
    return .69*p(math.sin(a)),.29*p(math.cos(a))
def slab(k,row,center):
    x=np.linspace(-4,4,N);f=np.interp(x,row['x'],row['c'][-1]);verts=[];faces=[]
    for u in x:
        wx=.8*u; e=1-.1*max(0,1-(3.2-abs(wx))/.055)
        for j in range(S):
            y,z=ring(j);verts.append((wx,center+y*e,z*e))
    # Blender coordinate map y=negative WebGL z to preserve orientation.
    verts=[(v[0],2*center-v[1],v[2]) for v in verts]
    for i in range(N-1):
        for j in range(S):
            a=i*S+j;b=i*S+(j+1)%S;faces.append((a,b,b+S,a+S))
    faces.extend([tuple(reversed(range(S))),tuple((N-1)*S+j for j in range(S))])
    v=np.asarray(verts);tri=[]
    for face in faces:
        for j in range(1,len(face)-1):tri.append((face[0],face[j],face[j+1]))
    t=np.asarray(tri)
    volume=np.einsum('ij,ij->i',v[t[:,0]],np.cross(v[t[:,1]],v[t[:,2]])).sum()/6
    # Normalize face order if sign convention differs.
    if volume<0:
        faces=[tuple(reversed(face)) for face in faces];volume=-volume
    mesh=bpy.data.meshes.new('Resolved composition surface '+str(k));mesh.from_pydata(verts,[],faces);mesh.update()
    obj=bpy.data.objects.new('Specimen-'+str(k),mesh);bpy.context.collection.objects.link(obj);mesh.materials.append(surface)
    colors=mesh.color_attributes.new(name='composition_tint',type='FLOAT_COLOR',domain='POINT')
    weight=mesh.attributes.new(name='_MOLE_FRACTION_A',type='FLOAT',domain='POINT')
    rgba=np.ones((N*S,4),np.float32)
    rgba[:,:3]=np.repeat((B[None,:]+(A-B)[None,:]*f[:,None]).astype(np.float32),S,axis=0)
    # Blender attribute references can be invalidated by later allocations; reacquire.
    mesh.color_attributes['composition_tint'].data.foreach_set('color',rgba.ravel())
    expected=np.repeat(f,S).astype(np.float32)
    mesh.attributes['_MOLE_FRACTION_A'].data.foreach_set('value',expected)
    actual=np.empty(N*S,np.float32);mesh.attributes['_MOLE_FRACTION_A'].data.foreach_get('value',actual)
    colors_actual=np.empty(N*S*4,np.float32);mesh.color_attributes['composition_tint'].data.foreach_get('color',colors_actual)
    error=float(np.max(abs(actual-expected)));cerr=float(np.max(abs(colors_actual-rgba.ravel())))
    assert error==0 and cerr==0
    for poly in mesh.polygons:poly.use_smooth=True
    marker=float(row['markers'][-1]);curve=bpy.data.curves.new('Marker ring '+str(k),'CURVE');curve.dimensions='3D';curve.bevel_depth=.022;curve.bevel_resolution=4
    spline=curve.splines.new('POLY');spline.points.add(S-1)
    for j,p in enumerate(spline.points):
        y,z=ring(j);p.co=(0,-1.014*y,1.014*z,1)
    spline.use_cyclic_u=True
    w=bpy.data.objects.new('Marker-'+str(k),curve);bpy.context.collection.objects.link(w);w.location=(.8*marker,center,0);curve.materials.append(wiremat)
    bpy.ops.object.select_all(action='DESELECT');w.select_set(True);bpy.context.view_layer.objects.active=w;bpy.ops.object.convert(target='MESH');w=bpy.context.object
    objs.extend([obj,w]);metrics.append(dict(name=row['name'],vertices=len(v),triangles=len(t),volume=volume,compositionAttributeError=error,colorAttributeError=cerr,marker_x=float(w.location.x),expected_marker_x=.8*marker))
    assert abs(w.location.x-.8*marker)<1e-7
    return obj
for k,i in enumerate([1,2]):slab(k,data['cases'][i],1.15-2.3*k)
# export only synthetic bars and marker rings, not stage. No custom runtime dependency.
bpy.ops.object.select_all(action='DESELECT')
for o in objs:o.select_set(True)
bpy.context.view_layer.objects.active=objs[0]
bpy.ops.export_scene.gltf(filepath=str(root/'deliver'/'Kirkendall-Specimens.glb'),export_format='GLB',use_selection=True,export_attributes=True)
def box(name,loc,dim,m):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
    b=o.modifiers.new('beveled edges','BEVEL');b.width=.045;b.segments=3;o.modifiers.new('weighted normals','WEIGHTED_NORMAL');return o
for y in (1.15,-1.15):
    box('sample cradle',(0,y,-.435),(6.75,1.85,.24),plinth)
    box('initial join fiducial',(0,y-.83,-.306),(.028,.24,.025),wiremat)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.58));bpy.context.object.data.materials.append(floor)
scene=bpy.context.scene
scene.world.color=(.025,.025,.025)
def aim(o,target):o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def area(name,loc,energy,size,size_y,color):
    l=bpy.data.lights.new(name,'AREA');l.energy=energy;l.shape='RECTANGLE';l.size=size;l.size_y=size_y;l.color=color;o=bpy.data.objects.new(name,l);scene.collection.objects.link(o);o.location=loc;aim(o,(0,0,0))
area('long soft key',(-1,-2,7),1800,8,3,(1,.86,.70))
area('cool rim',(1,5,4),1700,7,2,(.7,.86,1))
area('soft fill',(-6,-3,3),700,4,3,(.8,.92,1))
cam=bpy.data.cameras.new('camera');o=bpy.data.objects.new('camera',cam);scene.collection.objects.link(o);o.location=(2,-9,12);aim(o,(0,0,-.1));cam.type='ORTHO';cam.ortho_scale=9.5;scene.camera=o
scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=144;scene.cycles.use_denoising=False
scene.render.resolution_x=1280;scene.render.resolution_y=720;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.filepath=str(root/'evidence'/'native.png')
scene.view_settings.view_transform='AgX'
start=time.monotonic();bpy.ops.render.render(write_still=True)
out=dict(meshes=metrics,seconds=time.monotonic()-start,rssKiB=resource.getrusage(resource.RUSAGE_SELF).ru_maxrss,samples=scene.cycles.samples)
(root/'evidence'/'native.json').write_text(json.dumps(out,indent=2));print('NATIVE',json.dumps(out))

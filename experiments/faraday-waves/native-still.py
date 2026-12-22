"""Optional native Cycles still from exactly the same selected modal state."""
import bpy,sys,json,math,time
import numpy as np
from mathutils import Vector
from pathlib import Path
state,mode,frame,out=sys.argv[sys.argv.index('--')+1:]
data=json.loads(Path(state).read_text());frame=int(frame)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=128
scene.cycles.use_adaptive_sampling=True;scene.cycles.adaptive_threshold=.035
scene.cycles.use_denoising=False;scene.cycles.max_bounces=8;scene.cycles.transmission_bounces=6
scene.render.threads_mode='FIXED';scene.render.threads=3
scene.render.resolution_x=840;scene.render.resolution_y=640;scene.render.resolution_percentage=100
scene.view_settings.view_transform='AgX'
scene.render.image_settings.file_format='PNG';scene.render.filepath=out
scene.world.color=(.12,.16,.22)

def mat(name,base,metal=0,rough=.33):
 m=bpy.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*base,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 return m

def cube(name,loc,dim,m,bevel=.008):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 b=o.modifiers.new('Machined microbevel','BEVEL');b.width=bevel;b.segments=4;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');o.data.materials.append(m);return o
tank=mat('Dark anodized titanium',(.065,.11,.16),.75,.27)
bottom=mat('Etched tank base',(.023,.075,.10),.25,.35)
grid=mat('Etched marks',(.08,.15,.17),.15,.42)
floor=mat('Studio surface',(.024,.031,.042),.24,.36)
dep=data['tank']['depth']/data['tank']['length'];L=data['tank']['length']
cube('Studio platform',(0,0,-dep-.086),(12,12,.1),floor)
cube('Base',(0,0,-dep-.025),(1.07,1.07,.045),tank)
cube('Bottom',(0,0,-dep-.003),(1.001,1.001,.006),bottom,.001)
for i in range(1,8):
 x=i/8-.5
 cube('Mark x',(x,0,-dep+.001),(.0017,1,.001),grid,.0002)
 cube('Mark y',(0,x,-dep+.001),(1,.0017,.001),grid,.0002)
for s in [-1,1]:
 cube('Rim x',(s*.516,0,-dep/2),(.032,1.065,dep+.023),tank)
 cube('Rim y',(0,s*.516,-dep/2),(1.00,.032,dep+.023),tank)
# Actual normalized modal field. Same q and physical domain.
N=128;u=np.linspace(0,1,N+1);X,Y=np.meshgrid(u,u)
q=np.array(data['systems'][mode]['q_um'][frame])*1e-6/L
B=np.zeros((9,9))
for (m,n),a in zip(data['modes'],q):B[m,n]=a
C=np.cos(np.pi*u[:,None]*np.arange(9));h=C@B.T@C.T
verts=np.column_stack([X.ravel()-.5,Y.ravel()-.5,h.ravel()]).tolist()
faces=[]
for j in range(N):
 for i in range(N):
  k=j*(N+1)+i;faces.append((k,k+1,k+N+2,k+N+1))
# Boundary loop counter-clockwise; separate bottom vertices and planar base.
edge=list(range(N+1))+[j*(N+1)+N for j in range(1,N+1)]+[N*(N+1)+i for i in range(N-1,-1,-1)]+[j*(N+1) for j in range(N-1,0,-1)]
bot=[]
for k in edge:
 x,y,z=verts[k];bot.append(len(verts));verts.append((x,y,-dep+.002))
for i,a in enumerate(edge):
 j=(i+1)%len(edge);faces.append((a,bot[i],bot[j],edge[j]))
faces.append(tuple(reversed(bot)))
mesh=bpy.data.meshes.new('Solved modal liquid mesh');mesh.from_pydata(verts,[],faces);mesh.update()
o=bpy.data.objects.new('Water',mesh);scene.collection.objects.link(o)
for p in mesh.polygons:
 if p.index<N*N:p.use_smooth=True
water=mat('Dielectric water',(.95,.98,1.),0,.012)
p=water.node_tree.nodes.get('Principled BSDF');p.inputs['IOR'].default_value=1.333;p.inputs['Transmission Weight'].default_value=1
# Illustrative tinted absorption (Blender volume node color/density not matched
# exactly to RGB exponent of real-time implementation; native visual comparison).
absorb=water.node_tree.nodes.new('ShaderNodeVolumeAbsorption');absorb.inputs['Color'].default_value=(.25,.72,.93,1);absorb.inputs['Density'].default_value=.9
water.node_tree.links.new(absorb.outputs['Volume'],water.node_tree.nodes.get('Material Output').inputs['Volume'])
o.data.materials.append(water)

def light(name,loc,power,sx,sy,color):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='RECTANGLE';d.size=sx;d.size_y=sy;d.color=color
 x=bpy.data.objects.new(name,d);scene.collection.objects.link(x);x.location=loc
 x.rotation_euler=(0,0,0) # downward -Z
light('Warm key',(-.75,-1.29,1.1),320,1.76,.46,(1.,.88,.68))
light('Cool fill',(-.30,-1.27,.85),190,1.6,.34,(.48,.75,1.))
light('Warm strip',(-.85,-.64,.76),150,1.3,.3,(1.,.65,.38))
light('Studio bounce',(.8,.6,2.2),80,3.,3.,(.75,.86,1.))
bpy.ops.object.camera_add(location=(.7,1.2,.95));cam=bpy.context.object;scene.camera=cam
cam.rotation_euler=(Vector((0,0,-.065))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO';cam.data.ortho_scale=1.58*(840/640)
start=time.monotonic();bpy.ops.render.render(write_still=True)
print('NATIVE_CYCLES_SECONDS',time.monotonic()-start)

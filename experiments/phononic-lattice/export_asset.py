"""Export a static native Blender GLB of the solved t=95 s lattice snapshot.
Illustrative bead geometry, spring coils and rails, no texture dependency.
"""
import bpy,json,sys,math,resource
from pathlib import Path
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:]
e=Path(args[0]);o=Path(args[1]);o.mkdir(parents=True,exist_ok=True)
trajectory=json.loads((e/'trajectory.json').read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(name,col,metal=.6):
 m=bpy.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=(*col,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=.27;return m
blue=mat('steel/cyan',(.20,.42,.58));gold=mat('brass/ochre',(.73,.39,.10));spring=mat('spring',(.30,.43,.52),.85);rail=mat('guide',(.04,.08,.12))
def cube(name,loc,dim,m):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);a=bpy.context.object;a.name=name;a.dimensions=dim;a.data.materials.append(m);return a
def spring_mesh():
 n=132;sides=8;rad=.028;vertices=[];faces=[]
 for i in range(n+1):
  t=i/n;ang=12*math.pi*t;center=Vector((.12+.76*t,.105*math.cos(ang),.105*math.sin(ang)))
  tangent=Vector((.76,-.105*12*math.pi*math.sin(ang),.105*12*math.pi*math.cos(ang))).normalized()
  normal=Vector((0,math.cos(ang),math.sin(ang)));binormal=tangent.cross(normal).normalized()
  for j in range(sides):
   a=2*math.pi*j/sides;v=center+rad*(math.cos(a)*normal+math.sin(a)*binormal);vertices.append(tuple(v))
 for i in range(n):
  for j in range(sides):faces.append((i*sides+j,i*sides+(j+1)%sides,(i+1)*sides+(j+1)%sides,(i+1)*sides+j))
 faces += [tuple(range(sides-1,-1,-1)),tuple(n*sides+j for j in range(sides))]
 me=bpy.data.meshes.new('closed coil');me.from_pydata(vertices,[],faces);me.update();me.materials.append(spring)
 for p in me.polygons:p.use_smooth=len(p.vertices)==4
 return me
coil=spring_mesh();results=[]
for k,kind in enumerate(('uniform','alternating')):
 x0=.18*math.sin(95);u=trajectory[kind]['short']['snapshots'][95];y=2.4 if k==0 else -2.4
 last=-15+x0;cube(kind+' driver',(last,y,0),(.36,.65,.62),gold)
 cube(kind+' guide',(-.5,y,-.45),(29,.58,.08),rail)
 for i in range(28):
  x=i-14+u[i];r=.32 if k==0 else .25 if i%2==0 else .38
  bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,radius=r,location=(x,y,0));a=bpy.context.object;a.name=f'{kind} mass {i+1:02}';a.data.materials.append(blue if k==0 or i%2==0 else gold)
  for p in a.data.polygons:p.use_smooth=True
  sp=bpy.data.objects.new(f'{kind} spring {i+1:02}',coil);bpy.context.collection.objects.link(sp);sp.location=(last,y,0);sp.scale.x=x-last;last=x
  results.append((kind,i+1,x))
# Export mesh nodes only; no camera/light in GLB.
bpy.ops.export_scene.gltf(filepath=str(o/'phononic-lattice.glb'),export_format='GLB',export_cameras=False,export_lights=False)
def aim(a,at):a.rotation_euler=(Vector(at)-a.location).to_track_quat('-Z','Y').to_euler()
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=64;scene.cycles.use_denoising=False;scene.render.resolution_x=1280;scene.render.resolution_y=720;scene.render.resolution_percentage=100
scene.world=bpy.data.worlds.new('studio');scene.world.color=(.1,.1,.1)
floor=mat('stage',(.018,.03,.05),.15);cube('stage',(0,0,-.63),(70,40,.15),floor)
for loc,power,size,col in [((0,-5,9),2500,10,(.65,.83,1)),((-10,6,7),2000,8,(1,.67,.4)),((10,5,6),1700,8,(.45,.72,1))]:
 d=bpy.data.lights.new('area','AREA');d.energy=power;d.shape='DISK';d.size=size;d.color=col;a=bpy.data.objects.new('area',d);scene.collection.objects.link(a);a.location=loc;aim(a,(0,0,0))
c=bpy.data.cameras.new('camera');cam=bpy.data.objects.new('camera',c);scene.collection.objects.link(cam);cam.location=(1,-8,20);aim(cam,(0,0,0));c.type='ORTHO';c.ortho_scale=33;scene.camera=cam
scene.render.filepath=str(o/'native-preview.png');bpy.ops.render.render(write_still=True)
(o/'native.json').write_text(json.dumps({'time_s':95,'mesh_nodes':116,'centers':results,'rss_kib':resource.getrusage(resource.RUSAGE_SELF).ru_maxrss},indent=2))

"""Physical-size closed ideal grating meshes, not exaggerated display relief."""
import bpy,bmesh,math,sys,pathlib,json,resource
out=pathlib.Path(sys.argv[sys.argv.index('--')+1]);out.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
period=20e-6; wavelength=532e-9; n=1.45; root=2.404825557695773
depth=root*wavelength/(2*math.pi*(n-1));span=7*period;thickness=4e-6;N=140
expect={}
for name,dy,center in [('Sinusoidal',0.,-span*.65),('Crossed',.82*depth,span*.65)]:
 v=[];faces=[]
 for j in range(N+1):
  for i in range(N+1):
   x=span*(i/N-.5);y=span*(j/N-.5)
   v.append((x,y,thickness+depth*math.cos(2*math.pi*x/period)+dy*math.cos(2*math.pi*y/period)))
 for j in range(N):
  for i in range(N):
   q=j*(N+1)+i;faces.append((q,q+1,q+N+2,q+N+1))
 # CCW ring, duplicate at bottom and close side walls/fan.
 ring=list(range(N+1))+[j*(N+1)+N for j in range(1,N+1)]+[N*(N+1)+i for i in range(N-1,-1,-1)]+[j*(N+1) for j in range(N-1,0,-1)]
 start=len(v)
 for idx in ring:v.append((v[idx][0],v[idx][1],0))
 c=len(v);v.append((0,0,0))
 for j in range(len(ring)):
  k=(j+1)%len(ring);faces.append((ring[j],start+j,start+k,ring[k]));faces.append((c,start+k,start+j))
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(v,[],faces);mesh.update()
 obj=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(obj);obj.location.x=center
 obj['period_m']=period;obj['relief_x_m']=depth;obj['relief_y_m']=dy;obj['nominal_thickness_m']=thickness
 mat=bpy.data.materials.new(name+' · visual only');mat.diffuse_color=(.18,.42,.55,1);mesh.materials.append(mat)
 expect[name]=span*span*thickness
bpy.ops.export_scene.gltf(filepath=str(out/'Phase-gratings.glb'),export_format='GLB',export_extras=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(out/'Phase-gratings.glb'))
rows=[]
for o in bpy.context.scene.objects:
 if o.type!='MESH':continue
 bm=bmesh.new();bm.from_mesh(o.data)
 # Blender glTF import may split coincident vertices by material/normal.
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=1e-10)
 volume=bm.calc_volume(signed=True)
 row={'name':o.name,'vertices':len(bm.verts),'faces':len(bm.faces),'manifold':all(e.is_manifold for e in bm.edges),'volume_m3':volume,'volume_relative_error':abs(volume-expect[o.name])/expect[o.name],'extent_m':list(o.dimensions),'custom_period_m':o['period_m']}
 assert row['manifold'] and volume>0 and row['volume_relative_error']<2e-5 and abs(o.dimensions.x-span)<1e-10 and abs(o.dimensions.y-span)<1e-10
 rows.append(row);bm.free()
assert len(rows)==2
(out/'asset.json').write_text(json.dumps({'meshes':rows,'rss_kib':resource.getrusage(resource.RUSAGE_SELF).ru_maxrss},indent=2)+'\n')

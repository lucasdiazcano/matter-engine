"""Private exact generated geometry export for future consumer evaluation.
No published or consumer mutation. No textures, lights or camera included."""
import sys,csv
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from mesh import boundary
import bpy
src,out,step,scale=sys.argv[sys.argv.index('--')+1:]
t=int(step);scale=float(scale)
with open(src) as f: cells=[(int(a['q']),int(a['r']),int(a['z'])) for a in csv.DictReader(f) if int(a['birth'])<=t]
v,faces=boundary(cells,scale)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
m=bpy.data.meshes.new('Hexagonal crystal boundary');m.from_pydata(v,[],faces);m.update()
ob=bpy.data.objects.new('Crystal',m);bpy.context.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob;ob.select_set(True)
ob['mesoscopic_attachment_step']=t;ob['cell_count']=len(cells);ob['cell_display_scale']=scale
mat=bpy.data.materials.new('Ice dielectric');mat.use_nodes=True
pr=mat.node_tree.nodes.get('Principled BSDF');pr.inputs['Base Color'].default_value=(.97,.99,1,1);pr.inputs['Transmission Weight'].default_value=.94;pr.inputs['IOR'].default_value=1.31;pr.inputs['Roughness'].default_value=.08
m.materials.append(mat)
bpy.ops.export_scene.gltf(filepath=str(Path(out).resolve()),export_format='GLB',use_selection=True,export_extras=True,export_texcoords=False,export_normals=True)
print('EXPORTED',t,len(cells),len(v),len(faces))

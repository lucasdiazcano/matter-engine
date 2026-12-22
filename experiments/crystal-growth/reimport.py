import sys,bpy
from pathlib import Path
for p in sys.argv[sys.argv.index('--')+1:]:
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 bpy.ops.import_scene.gltf(filepath=str(Path(p).resolve()))
 mesh=[o for o in bpy.context.scene.objects if o.type=='MESH']
 assert len(mesh)==1
 ob=mesh[0];ob.data.calc_loop_triangles()
 pr=ob.data.materials[0].node_tree.nodes.get('Principled BSDF')
 assert abs(pr.inputs['IOR'].default_value-1.31)<1e-5
 assert pr.inputs['Transmission Weight'].default_value>.9
 print('REIMPORT',p,len(ob.data.loop_triangles),ob.get('cell_count'),flush=True)

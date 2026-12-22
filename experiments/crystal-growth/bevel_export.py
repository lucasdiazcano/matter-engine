"""Render-only micro-bevel from exact mesh, bounded to 0.075 lattice unit.
No mutation to solver data. Export evaluated triangles for deterministic optics."""
import sys,csv,struct
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from mesh import boundary
import bpy
source,out,step,scale=sys.argv[sys.argv.index('--')+1:]
step=int(step);scale=float(scale)
with open(source) as f: cells=[(int(a['q']),int(a['r']),int(a['z'])) for a in csv.DictReader(f) if int(a['birth'])<=step]
v,faces=boundary(cells,scale)
me=bpy.data.meshes.new('exact cells');me.from_pydata(v,[],faces);me.update()
ob=bpy.data.objects.new('crystal',me);bpy.context.collection.objects.link(ob)
m=ob.modifiers.new('Sub-cell optical micro-bevel','BEVEL');m.width=scale*.075;m.segments=2;m.limit_method='ANGLE';m.angle_limit=.2;m.use_clamp_overlap=True
ev=ob.evaluated_get(bpy.context.evaluated_depsgraph_get());outme=ev.to_mesh()
outme.calc_loop_triangles()
with open(out,'wb') as f:
 f.write(struct.pack('<II',len(outme.vertices),len(outme.loop_triangles)))
 for x in outme.vertices:f.write(struct.pack('<fff',*x.co))
 for t in outme.loop_triangles:f.write(struct.pack('<III',*t.vertices))
print(f'BEVEL cells={len(cells)} faces_original={len(faces)} triangles={len(outme.loop_triangles)} bound={m.width:g}')
ev.to_mesh_clear()

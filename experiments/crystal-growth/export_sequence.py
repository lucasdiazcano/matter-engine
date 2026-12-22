"""Render-only micro-bevel of a native sequence. Solver occupancy untouched."""
import sys,csv,struct,time
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from mesh import boundary
import bpy
source,out,steps,scale=sys.argv[sys.argv.index('--')+1:]
steps=[int(x) for x in steps.split(',')];scale=float(scale);out=Path(out);out.mkdir(exist_ok=False)
with open(source) as f: rows=[(int(a['q']),int(a['r']),int(a['z']),int(a['birth'])) for a in csv.DictReader(f)]
for i,t in enumerate(steps):
    start=time.perf_counter();cells=[(q,r,z) for q,r,z,b in rows if b<=t]
    v,faces=boundary(cells,scale)
    me=bpy.data.meshes.new('exact cells');me.from_pydata(v,[],faces);me.update()
    ob=bpy.data.objects.new('crystal',me);bpy.context.collection.objects.link(ob)
    m=ob.modifiers.new('Sub-cell optical micro-bevel','BEVEL');m.width=scale*.075;m.segments=2;m.limit_method='ANGLE';m.angle_limit=.2;m.use_clamp_overlap=True
    ev=ob.evaluated_get(bpy.context.evaluated_depsgraph_get());om=ev.to_mesh()
    om.calc_loop_triangles()
    with (out/f'{i:03d}.bin').open('wb') as f:
     f.write(struct.pack('<II',len(om.vertices),len(om.loop_triangles)))
     for x in om.vertices:f.write(struct.pack('<fff',*x.co))
     for tr in om.loop_triangles:f.write(struct.pack('<III',*tr.vertices))
    print(f'FRAME {i} t={t} cells={len(cells)} tris={len(om.loop_triangles)} export_s={time.perf_counter()-start:.4f}',flush=True)
    ev.to_mesh_clear();bpy.data.objects.remove(ob,do_unlink=True);bpy.data.meshes.remove(me)

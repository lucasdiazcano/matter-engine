"""Minimal structural witness (not Khronos validator)."""
import json,struct
from pathlib import Path
out={}
for p in sorted(Path('.').glob('Ice-*.glb')):
 data=p.read_bytes();magic,ver,size=struct.unpack_from('<III',data)
 assert magic==0x46546c67 and ver==2 and size==len(data)
 ln,typ=struct.unpack_from('<II',data,12);assert typ==0x4e4f534a
 a=json.loads(data[20:20+ln]);ext=a['materials'][0]['extensions']
 assert abs(ext['KHR_materials_ior']['ior']-1.31)<1e-5
 assert ext['KHR_materials_transmission']['transmissionFactor']>.9
 assert len(a['meshes'])==1
 prim=a['meshes'][0]['primitives'][0];pos=a['accessors'][prim['attributes']['POSITION']];idx=a['accessors'][prim['indices']]
 assert idx['count']%3==0
 out[p.name]={'bytes':len(data),'vertices':pos['count'],'triangles':idx['count']//3,'min':pos['min'],'max':pos['max'],'extensions':list(ext)}
assert len(out)==2
Path('glb-metrics.json').write_text(json.dumps(out,indent=2));print(out)

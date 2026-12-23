"""Inspect actual binary glTF primitive geometry, not source mesh."""
import json,struct,sys
from collections import Counter
from pathlib import Path
import numpy as np

def audit(path):
 data=Path(path).read_bytes()
 magic,version,length=struct.unpack_from("<4sII",data)
 assert (magic,version,length)==(b"glTF",2,len(data))
 size,fmt=struct.unpack_from("<II",data,12)
 assert fmt==0x4e4f534a
 doc=json.loads(data[20:20+size]);start=20+size
 size,fmt=struct.unpack_from("<II",data,start);assert fmt==0x004e4942
 binary=memoryview(data)[start+8:start+8+size]
 def get(i):
  a=doc["accessors"][i];v=doc["bufferViews"][a["bufferView"]]
  dtype={5126:"<f4",5125:"<u4",5123:"<u2",5121:"u1"}[a["componentType"]]
  components={"SCALAR":1,"VEC2":2,"VEC3":3,"VEC4":4}[a["type"]]
  step=v.get("byteStride",np.dtype(dtype).itemsize*components)
  return np.ndarray((a["count"],components),dtype=dtype,buffer=binary,
     offset=v.get("byteOffset",0)+a.get("byteOffset",0),strides=(step,np.dtype(dtype).itemsize)).copy()
 stats=[]
 for node in doc["nodes"]:
  if not node.get("name","").startswith("Specimen_"):continue
  mesh=doc["meshes"][node["mesh"]];assert len(mesh["primitives"])==1
  p=mesh["primitives"][0];assert p.get("mode",4)==4
  xyz=get(p["attributes"]["POSITION"]).astype(float);faces=get(p["indices"]).reshape(-1,3)
  merged,idx=np.unique(np.round(xyz,6),axis=0,return_inverse=True)
  fs=idx[faces];edges=Counter(tuple(sorted((a,b))) for tri in fs for a,b in zip(tri,np.roll(tri,-1)))
  assert set(edges.values())=={2},Counter(edges.values())
  volume=float(np.sum(np.einsum("ij,ij->i",merged[fs[:,0]],np.cross(merged[fs[:,1]],merged[fs[:,2]])))/6)
  assert volume>0,volume
  stats.append(dict(name=node["name"],vertices=len(merged),triangles=len(fs),volume=volume))
 assert len(stats)==3
 return dict(specimens=stats,animation_count=len(doc.get("animations",[])),node_count=len(doc["nodes"]))
if __name__=="__main__":
 result=audit(sys.argv[1]);print(json.dumps(result,indent=2))

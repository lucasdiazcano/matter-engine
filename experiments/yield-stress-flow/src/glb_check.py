import json,struct, sys, numpy as np,collections
from scipy.spatial import cKDTree
path=sys.argv[1]; source=json.load(open(sys.argv[2]))
buf=open(path,'rb').read();magic,version,total=struct.unpack_from('<4sII',buf);assert (magic,version,total)==(b'glTF',2,len(buf));jlen,jtype=struct.unpack_from('<I4s',buf,12);assert jtype==b'JSON';doc=json.loads(buf[20:20+jlen]);blen,btype=struct.unpack_from('<I4s',buf,20+jlen);assert btype==b'BIN\0';data=memoryview(buf)[28+jlen:28+jlen+blen]
def acc(i):
 a=doc['accessors'][i];v=doc['bufferViews'][a['bufferView']];dt={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];nc={'VEC3':3,'SCALAR':1}[a['type']];off=v.get('byteOffset',0)+a.get('byteOffset',0);stride=v.get('byteStride',nc*np.dtype(dt).itemsize);return np.ndarray((a['count'],nc),dtype=dt,buffer=data,offset=off,strides=(stride,np.dtype(dt).itemsize)).copy()
out=[]
for node in doc['nodes']:
 if 'mesh' not in node:continue
 name=node['name'];src=next(x for x in source['meshes'] if x['name']==name)
 assert all(k not in node for k in ['matrix','translation','rotation','scale']),node
 prim=doc['meshes'][node['mesh']]['primitives'];assert len(prim)==1
 pos=acc(prim[0]['attributes']['POSITION']);tri=acc(prim[0]['indices']).reshape(-1,3)
 # Blender exporter converts coordinates to glTF Y-up.
 expected=np.array(src['positions'])[:,[0,2,1]];expected[:,2]*=-1
 err=cKDTree(expected).query(pos)[0].max()
 w,ind,inv=np.unique(np.round(pos,6),axis=0,return_index=True,return_inverse=True); f=inv[tri];p=pos[ind].astype(float)
 edges=collections.Counter(tuple(sorted((a,b))) for face in f for a,b in zip(face,np.roll(face,-1)))
 vol=np.einsum('ij,ij->i',p[f[:,0]],np.cross(p[f[:,1]],p[f[:,2]])).sum()/6
 assert all(v==2 for v in edges.values()) and vol>0 and err<1e-5 and abs(vol/src['expectedVolume']-1)<.0005
 out.append(dict(name=name,meshVertices=len(pos),weldedVertices=len(w),triangles=len(f),coordinateError=float(err),volume=vol))
assert len(out)==4
print(json.dumps(out,indent=2))

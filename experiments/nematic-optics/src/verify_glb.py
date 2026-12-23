from pathlib import Path
import struct,json,sys
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from collections import Counter

path=Path(sys.argv[1])
blob=path.read_bytes();magic,version,length=struct.unpack_from('<4sII',blob)
assert magic==b'glTF' and version==2 and length==len(blob)
offset=12;chunks={}
while offset<len(blob):
 n,k=struct.unpack_from('<I4s',blob,offset)
 chunks[k]=blob[offset+8:offset+8+n];offset+=8+n
d=json.loads(chunks[b'JSON']);bin=chunks[b'BIN\0']
sizes={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
ct={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}
def access(i):
 a=d['accessors'][i];v=d['bufferViews'][a['bufferView']];dt=np.dtype(ct[a['componentType']]);n=sizes[a['type']]
 return np.ndarray((a['count'],n),dtype=dt,buffer=bin,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',dt.itemsize*n),dt.itemsize)).copy()
glyph=None;primitives=0;faces_checked=0
for node in d['nodes']:
 if 'mesh' not in node:continue
 mesh=d['meshes'][node['mesh']]
 for p in mesh['primitives']:
  primitives+=1
  assert p.get('mode',4)==4
  pos=access(p['attributes']['POSITION'])
  tri=access(p['indices']).ravel().reshape(-1,3)
  assert np.isfinite(pos).all() and tri.max()<len(pos)
  # Blender splits vertices at hard shading; weld exact positions for edge topology.
  _,ix=np.unique(np.round(pos.astype(float),6),axis=0,return_inverse=True)
  t=ix[tri]
  assert np.all(t[:,0]!=t[:,1]) and np.all(t[:,1]!=t[:,2]) and np.all(t[:,2]!=t[:,0])
  e=np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),axis=1)
  _,count=np.unique(e,axis=0,return_counts=True)
  assert np.all(count==2),(node.get('name'),dict(Counter(count)))
  volume=np.einsum('ij,ij->i',pos[tri[:,0]],np.cross(pos[tri[:,1]],pos[tri[:,2]])).sum()/6
  assert volume>0,(node.get('name'),volume)
  faces_checked+=len(tri)
  if '_DIRECTOR_TILT' in p['attributes']:
   a=access(p['attributes']['_DIRECTOR_TILT']).ravel()
   glyph=dict(vertices=len(pos),triangles=len(tri),unique_tilts=np.unique(a).tolist(),
              min=float(a.min()),max=float(a.max()),volume=float(volume))
   assert len(np.unique(a))==5 and a.max()<np.pi/2
   source=json.loads(Path('browser/data.json').read_text())['clips'][40]['cells'][5]['theta'][::2]
   assert np.max(np.abs(np.unique(a)-np.unique(source)))<2e-7
   graph=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(ix.max()+1,ix.max()+1)).tocsr()
   nc,components=connected_components(graph,directed=False)
   assert nc==216,nc
   labels=components[ix];errors=[]
   for i in range(nc):
    v=pos[labels==i].astype(float);tilt=a[labels==i]
    assert np.ptp(tilt)<1e-7
    q=v-v.mean(axis=0);_,vecs=np.linalg.eigh(q.T@q);axis=vecs[:,-1]
    expected=np.array([np.cos(tilt[0]),np.sin(tilt[0]),0.])
    # glTF coordinates are y-up (Blender x,z,-y); headless director sign irrelevant.
    err=np.linalg.norm(np.cross(axis,expected))
    errors.append(err)
   glyph['components']=nc;glyph['max_axis_cross_error']=max(errors)
   assert max(errors)<2e-6
assert glyph is not None
res=dict(meshes=len(d['meshes']),primitives=primitives,closed_positive_triangles=faces_checked,director=glyph,bytes=len(blob))
Path(sys.argv[2]).write_text(json.dumps(res,indent=2));print(res)

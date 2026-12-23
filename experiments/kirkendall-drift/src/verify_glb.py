import collections,json,struct,sys
from pathlib import Path
import numpy as np

root=Path(__file__).resolve().parents[1]
source=json.loads((root/'evidence/trajectories.json').read_text())
buf=(root/'deliver'/'Kirkendall-Specimens.glb').read_bytes()
magic,version,total=struct.unpack_from('<4sII',buf);assert (magic,version,total)==(b'glTF',2,len(buf))
jlen,jtype=struct.unpack_from('<I4s',buf,12);assert jtype==b'JSON'
doc=json.loads(buf[20:20+jlen]);blen,btype=struct.unpack_from('<I4s',buf,20+jlen);assert btype==b'BIN\0'
data=memoryview(buf)[28+jlen:28+jlen+blen]

def acc(i):
    a=doc['accessors'][i];v=doc['bufferViews'][a['bufferView']]
    dt={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']]
    nc={'VEC4':4,'VEC3':3,'VEC2':2,'SCALAR':1}[a['type']]
    off=v.get('byteOffset',0)+a.get('byteOffset',0);stride=v.get('byteStride',nc*np.dtype(dt).itemsize)
    result=np.ndarray((a['count'],nc),dtype=dt,buffer=data,offset=off,strides=(stride,np.dtype(dt).itemsize)).copy()
    if a.get('normalized'):result=result.astype(float)/np.iinfo(dt).max
    return result

def linear(s):
    s=s/255
    return s/12.92 if s<=.04045 else ((s+.055)/1.055)**2.4
A=np.array([linear(x) for x in (181,107,45)])
B=np.array([linear(x) for x in (100,135,165)])
out=[]
for node in doc['nodes']:
    if 'mesh' not in node:continue
    name=node['name'];idx=int(name.rsplit('-',1)[1]);case=source['cases'][idx+1]
    prim=doc['meshes'][node['mesh']]['primitives'];assert len(prim)==1
    at=prim[0]['attributes'];p=acc(at['POSITION']);t=acc(prim[0]['indices']).reshape(-1,3)
    unique,indices,inv=np.unique(np.round(p,6),axis=0,return_index=True,return_inverse=True)
    v=p[indices].astype(float);faces=inv[t]
    edges=collections.Counter(tuple(sorted((a,b))) for f in faces for a,b in zip(f,np.roll(f,-1)))
    volume=np.einsum('ij,ij->i',v[faces[:,0]],np.cross(v[faces[:,1]],v[faces[:,2]])).sum()/6
    assert all(q==2 for q in edges.values()) and volume>0,(name,volume,collections.Counter(edges.values()))
    row=dict(name=name,vertices=len(p),weldedVertices=len(unique),triangles=len(t),signedVolume=float(volume))
    if name.startswith('Specimen'):
        c=acc(at['_MOLE_FRACTION_A']).reshape(-1)
        expected=np.interp(p[:,0]/.8,case['x'],case['c'][-1])
        color=acc(at['COLOR_0'])[:,:3]
        truth=B[None,:]+(A-B)[None,:]*expected[:,None]
        row.update(maxCompositionError=float(np.max(abs(c-expected))),maxLinearColorError=float(np.max(abs(color-truth))))
        assert row['maxCompositionError']<3e-7 and row['maxLinearColorError']<2e-5
    else:
        err=abs(node['translation'][0]-.8*case['markers'][-1]);row['markerXError']=err
        assert err<1e-7
    out.append(row)
assert len(out)==4
print(json.dumps(out,indent=2))
(root/'evidence/glb-check.json').write_text(json.dumps(out,indent=2))

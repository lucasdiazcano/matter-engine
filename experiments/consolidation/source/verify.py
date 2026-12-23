import json,struct, pathlib, hashlib
import numpy as np
root=pathlib.Path(__file__).resolve().parent.parent
data=json.loads((root/'browser/frames.json').read_text())
report={}
# Independent read of exported GLB bytes and per-layer contact geometry.
raw=(root/'deliver/consolidation.glb').read_bytes()
magic,version,size=struct.unpack_from('<4sII',raw)
assert magic==b'glTF' and version==2 and size==len(raw)
size,jtag=struct.unpack_from('<II',raw,12);g=json.loads(raw[20:20+size]);binstart=20+size+8
def accessor(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
    if a['componentType']==5126:dtype='<f4'
    elif a['componentType']==5125:dtype='<u4'
    elif a['componentType']==5123:dtype='<u2'
    else:raise ValueError(a)
    width={'SCALAR':1,'VEC3':3,'VEC2':2}[a['type']]
    return np.frombuffer(raw,dtype=dtype,count=a['count']*width,offset=binstart+v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,width)
errs=[];geom=[];tris=0;closed=0
for n in g['nodes']:
    if 'mesh' not in n:continue
    for prim in g['meshes'][n['mesh']]['primitives']:
        v=accessor(prim['attributes']['POSITION']);faces=accessor(prim['indices']).reshape(-1,3)
        tris+=len(faces); w,inv=np.unique(np.round(v,6),axis=0,return_inverse=True);f=inv[faces]
        edges=np.sort(np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]),axis=1)
        _,c=np.unique(edges,axis=0,return_counts=True)
        volume=np.einsum('ij,ij->i',w[f[:,0]],np.cross(w[f[:,1]],w[f[:,2]])).sum()/6
        assert np.all(c==2) and volume>0,(n['name'],c.min(),c.max(),volume)
        closed+=1
        if n['name'].startswith('Column'):
            j,k=int(n['name'][6]),int(n['name'][-2:]);p=data[96]['columns'][j]['p'][k]
            errs.append(float(np.max(abs(accessor(prim['attributes']['_PRESSURE']).astype(float)-p))))
            z=data[96]['columns'][j]['z'];lo=3.2*(k/16-3*(k/16-z[k]));hi=3.2*((k+1)/16-3*((k+1)/16-z[k+1]))
            geom.append(abs((float(v[:,1].max())-float(v[:,1].min()))-(hi-lo)*.9995))
assert len(errs)==32 and max(errs)<1e-7 and max(geom)<1e-6
report.update(glb_closed=closed,glb_triangles=tris,pressure_error=max(errs),layer_height_error=max(geom))
print(report)
json.dump(report,open(root/'evidence/glb.json','w'),indent=2)

"""Inspect exported GLB geometry, weld seams, verify closed positive volumes."""
from pack_glb import load
import numpy as np,json,sys
from pathlib import Path

def read(j,b,i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];typ={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];width={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
    off=v.get('byteOffset',0)+a.get('byteOffset',0)
    if v.get('byteStride') not in (None,np.dtype(typ).itemsize*width):raise ValueError('unexpected stride')
    return np.frombuffer(b,dtype=typ,count=a['count']*width,offset=off).reshape(-1,width)

def main(path,dest):
    j,b=load(path);res=[]
    for m in j['meshes']:
        assert len(m['primitives'])==1;p=m['primitives'][0];v=read(j,b,p['attributes']['POSITION']);f=read(j,b,p['indices']).reshape(-1,3)
        _,idx,rev=np.unique(np.rint(v.astype(float)*1e5).astype(np.int64),axis=0,return_index=True,return_inverse=True)
        vert=v[idx];faces=rev[f]
        assert not np.any(faces[:,0]==faces[:,1]) and not np.any(faces[:,1]==faces[:,2]) and not np.any(faces[:,2]==faces[:,0])
        edge=np.sort(np.concatenate([faces[:,[0,1]],faces[:,[1,2]],faces[:,[2,0]]]),axis=1);count=np.unique(edge,axis=0,return_counts=True)[1]
        a,c,d=vert[faces[:,0]],vert[faces[:,1]],vert[faces[:,2]];vol=float(np.sum(np.einsum('ij,ij->i',a,np.cross(c,d)))/6)
        assert count.min()==count.max()==2 and 4.15<vol<4.20
        res.append(dict(name=m['name'],vertices=len(v),welded_vertices=len(vert),triangles=len(faces),volume_unit_sphere=vol,closed=True,relative_tessellation_volume_error=abs(vol/(4*np.pi/3)-1)))
    Path(dest).write_text(json.dumps(res,indent=2))
if __name__=='__main__':main(*sys.argv[1:])

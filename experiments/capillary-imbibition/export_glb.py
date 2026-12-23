"""Export an exact-time sharp-front pore bundle as closed GLB meshes in SI metres.
The polygonal cross-section is a display approximation, not the solver mesh.
"""
import struct,json,math
from pathlib import Path
from capillary import Tube, Fluid
import numpy as np

def mesh(t,length,sides=64):
    if length<=0: raise ValueError('empty tube')
    knots=[x for x in t.x if x<length]+[length]
    p=[]
    for x in knots:
        r=t.at_x(x)[3]
        for j in range(sides):
            a=2*math.pi*j/sides;p.append((x,r*math.sin(a),r*math.cos(a)))
    idx=[]
    for k in range(len(knots)-1):
        for j in range(sides):
            a=k*sides+j;b=k*sides+(j+1)%sides;c=a+sides;d=b+sides
            idx += [a,c,b,b,c,d]
    for endpoint,flip in [(0,True),(len(knots)-1,False)]:
        center=len(p);p.append((knots[endpoint],0,0))
        for j in range(sides):
            a=endpoint*sides+j;b=endpoint*sides+(j+1)%sides
            idx += [center,a,b] if flip else [center,b,a]
    P=np.array(p,dtype='<f4');I=np.array(idx,dtype='<u4')
    tri=P.astype('float64')[I.reshape(-1,3)]
    # Orientation sign follows outgoing normal. Sum signed tetra volumes, then abs.
    signed=np.sum(np.einsum('ij,ij->i',tri[:,0],np.cross(tri[:,1],tri[:,2])))/6
    edges={}
    for a,b,c in I.reshape(-1,3):
        for u,v in [(a,b),(b,c),(c,a)]:edges.setdefault(tuple(sorted([int(u),int(v)])),[]).append((int(u),int(v)))
    assert all(len(v)==2 and v[0]==v[1][::-1] for v in edges.values()), 'not closed oriented manifold'
    return P,I,signed

def export(path,time,tubes):
    buf=bytearray();views=[];access=[];meshes=[];nodes=[];errors=[]
    def add(a,target,ctype,typ):
        while len(buf)%4:buf.append(0)
        offset=len(buf);buf.extend(a.tobytes())
        views.append(dict(buffer=0,byteOffset=offset,byteLength=a.nbytes,target=target))
        obj=dict(bufferView=len(views)-1,componentType=ctype,count=len(a),type=typ)
        if typ=='VEC3':obj.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
        access.append(obj);return len(access)-1
    for i,t in enumerate(tubes):
        f=t.front(time)
        if f==0:continue
        P,I,v=mesh(t,f);truth=t.at_x(f)[1];errors.append(abs(abs(v)/truth-1))
        pa=add(P,34962,5126,'VEC3');ia=add(I,34963,5125,'SCALAR')
        meshes.append(dict(name=f'FilledPore{i+1:02d}',primitives=[dict(attributes={'POSITION':pa},indices=ia,material=0)]))
        nodes.append(dict(mesh=len(meshes)-1,name=meshes[-1]['name'],translation=[-.003,(i-5.5)*.00036,(i%2)*.0001-.00005],extras={'front_m':f,'volume_m3':truth}))
    doc=dict(asset={'version':'2.0','generator':'Matter Engine capillary witness'},scene=0,scenes=[{'nodes':list(range(len(nodes)))}],nodes=nodes,meshes=meshes,accessors=access,bufferViews=views,buffers=[dict(byteLength=len(buf))],materials=[dict(name='Illustrative wet liquid',pbrMetallicRoughness=dict(baseColorFactor=[.03,.40,.48,1],metallicFactor=.11,roughnessFactor=.19))],extras={'time_s':time,'model':'independent sharp-front capillaries','units':'m'})
    j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*((-len(j))%4);buf+=b'\0'*((-len(buf))%4)
    path.write_bytes(struct.pack('<4sII',b'glTF',2,12+8+len(j)+8+len(buf))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
    return {'path':str(path),'max_polygon_volume_relative_error':max(errors),'meshes':len(meshes),'source_time_s':time}
if __name__=='__main__':
    d=json.loads(Path('data.json').read_text());t=[Tube([v/1000 for v in d['x_mm']],[v/1000 for v in rs],Fluid(**d['fluid'])) for rs in d['radius_mm']]
    i=max(range(len(d['times'])),key=lambda i:abs(d['saturation'][i]-d['control_saturation'][i]))
    out=Path('../evidence/pore-bundle.glb');m=export(out,d['times'][i],t);print(json.dumps(m));Path('../evidence/glb-metrics.json').write_text(json.dumps(m,indent=2))

"""Closed spherical-cap mesh, adaptive shape-key sampling, metre glTF export."""
import json,struct
from pathlib import Path
import numpy as np
RINGS=40
SECTORS=96

def topology(n=RINGS,m=SECTORS):
    # Top pole, n rings, duplicate bottom rim for flat normals, bottom center.
    f=[]
    for k in range(m):
        f.append((0,1+k,1+(k+1)%m))
    for j in range(n-1):
        for k in range(m):
            a=1+j*m+k;b=1+j*m+(k+1)%m
            f.extend(((a,a+m,b+m),(a,b+m,b)))
    r=1+n*m;center=r+m
    for k in range(m):f.append((center,r+(k+1)%m,r+k))
    return np.array(f,np.uint32)
def positions(row,n=RINGS,m=SECTORS):
    # millimetres, z-up; normals independent of the radius.
    R,h,a=row['R'],row['h'],row['a'];theta=np.radians(row['theta'])
    phi=np.arange(1,n+1)*theta/n;az=np.arange(m)*2*np.pi/m
    x=np.sin(phi)[:,None]*np.cos(az);y=np.sin(phi)[:,None]*np.sin(az);z=np.broadcast_to(np.cos(phi)[:,None],x.shape)
    N=np.stack((x,y,z),-1).reshape(-1,3);P=R*N+np.array([0,0,h-R]);P[-m:,2]=0
    # Exact matching duplicated rim, including all morph deltas.
    P[-m:,:2]=a*np.column_stack((np.cos(az),np.sin(az)))
    p=np.concatenate([[[0,0,h]],P,P[-m:],[[0,0,0]]])
    normals=np.concatenate([[[0,0,1]],N,np.tile([0,0,-1],(m+1,1))])
    return p,normals

def volume(p,f):
    a,b,c=p[f[:,0]],p[f[:,1]],p[f[:,2]]
    return float(np.sum(np.einsum("ij,ij->i",a,np.cross(b,c)))/6)
def select_keys(poses,volumes=None,faces=None,tolerance_mm=.00045,volume_tolerance=.002):
    """Split at the worst sampled coordinate OR enclosed-volume error."""
    if not 0<tolerance_mm<.01 or len(poses)>1000 or len(poses)<2 or not 0<volume_tolerance<.01:raise ValueError("invalid budget")
    if volumes is not None and (faces is None or len(volumes)!=len(poses) or min(volumes)<=0):raise ValueError("invalid volume targets")
    keys={0,len(poses)-1}
    def split(a,b):
        if b-a<2:return
        errors=[]
        for i in range(a+1,b):
            u=(i-a)/(b-a);v=poses[a]*(1-u)+poses[b]*u
            error=float(np.max(np.linalg.norm(v-poses[i],axis=1)))/tolerance_mm
            if volumes is not None:error=max(error,abs(volume(v,faces)/volumes[i]-1)/volume_tolerance)
            errors.append(error)
        j=int(np.argmax(errors))
        if errors[j]>1:
            k=a+1+j;keys.add(k);split(a,k);split(k,b)
    split(0,len(poses)-1);return sorted(keys)

def gltf_axis(p):return p[:,[0,2,1]]*np.array([1,1,-1])

def build(data,out):
    f=topology();binary=bytearray();doc=dict(asset=dict(version="2.0",generator="Matter Engine local analytic cap witness",extras={"length_unit":"metre","model":"quasistatic spherical cap with prescribed volume and contact-angle hysteresis"}),scene=0,scenes=[dict(nodes=[0,1])],nodes=[],meshes=[],materials=[],bufferViews=[],accessors=[],animations=[],extensionsUsed=["KHR_materials_transmission","KHR_materials_ior"])
    def acc(x,kind,target=None,extrema=False):
        x=np.ascontiguousarray(x);off=len(binary);raw=x.tobytes();binary.extend(raw);binary.extend(b'\0'*(-len(binary)%4))
        v=dict(buffer=0,byteOffset=off,byteLength=len(raw))
        if target:v["target"]=target
        doc["bufferViews"].append(v)
        comp={np.dtype('float32'):5126,np.dtype('uint32'):5125}[x.dtype]
        a=dict(bufferView=len(doc["bufferViews"])-1,componentType=comp,count=len(x),type=kind)
        if extrema:
            xx=x.reshape(len(x),-1);a["min"]=xx.min(0).tolist();a["max"]=xx.max(0).tolist()
        doc["accessors"].append(a);return len(doc["accessors"])-1
    idx=acc(f.reshape(-1).astype('uint32'),"SCALAR",34963)
    animation=dict(name="Wetting_memory",samplers=[],channels=[]);stats=[]
    for j in range(2):
        pairs=[positions(x['rows'][j]) for x in data["frames"]];poses=[x[0] for x in pairs];norm=[x[1] for x in pairs]
        keys=select_keys(poses,[x["volume"] for x in data["frames"]],f);base=gltf_axis(poses[0])*.001;bn=gltf_axis(norm[0])
        ip=acc(base.astype('float32'),"VEC3",34962,True);inn=acc(bn.astype('float32'),"VEC3",34962)
        targets=[]
        for k in keys[1:]:
            dp=(gltf_axis(poses[k])*.001-base).astype('float32')
            dn=(gltf_axis(norm[k])-bn).astype('float32')
            targets.append(dict(POSITION=acc(dp,"VEC3",34962,True),NORMAL=acc(dn,"VEC3",34962)))
        name=["Ideal_mobile","Pinned_hysteresis"][j]
        doc["materials"].append(dict(name="Clear liquid IOR 1.333",pbrMetallicRoughness=dict(baseColorFactor=[.98,.99,1,1],metallicFactor=0,roughnessFactor=.055),extensions={"KHR_materials_transmission":{"transmissionFactor":1},"KHR_materials_ior":{"ior":1.333}}))
        doc["meshes"].append(dict(name=name,primitives=[dict(attributes=dict(POSITION=ip,NORMAL=inn),indices=idx,material=j,targets=targets)],weights=[0.]*(len(keys)-1)))
        doc["nodes"].append(dict(name=name,mesh=j,translation=[(-.00088 if j==0 else .00088),0,0]))
        weights=np.zeros((len(keys),len(keys)-1),np.float32)
        for k in range(1,len(keys)):weights[k,k-1]=1
        times=np.array([data["frames"][k]["t"] for k in keys],np.float32)
        animation["samplers"].append(dict(input=acc(times,"SCALAR",extrema=True),output=acc(weights.ravel(),"SCALAR"),interpolation="LINEAR"))
        animation["channels"].append(dict(sampler=j,target=dict(node=j,path="weights")))
        mx=mv=baseErr=0.;prev=0
        for i,row in enumerate(data['frames']):
            while prev+1<len(keys)-1 and i>keys[prev+1]:prev+=1
            a,b=keys[prev],keys[prev+1];u=(i-a)/(b-a)
            v=poses[a]*(1-u)+poses[b]*u
            actual=volume(v,f);v0=volume(poses[i],f);want=row['volume']
            assert actual>0 and v0>0
            mx=max(mx,float(np.max(np.linalg.norm(v-poses[i],axis=-1))))
            mv=max(mv,abs(actual/want-1));baseErr=max(baseErr,abs(v0/want-1))
        assert mx<.000451 and mv<.00201,(mx,mv)
        stats.append(dict(name=name,keys=keys,vertices=len(base),triangles=len(f),max_interpolation_mm=mx,max_volume_error=mv,direct_mesh_volume_error=baseErr))
    doc["animations"]=[animation];doc["buffers"]=[dict(byteLength=len(binary))]
    js=json.dumps(doc,separators=(",",":"),ensure_ascii=True).encode();js+=b" "*(-len(js)%4)
    b=struct.pack("<4sII",b"glTF",2,12+8+len(js)+8+len(binary))+struct.pack("<II",len(js),0x4e4f534a)+js+struct.pack("<II",len(binary),0x004e4942)+binary
    Path(out).write_bytes(b);return stats

if __name__=="__main__":
    import sys
    data=json.loads(Path("data.json").read_text());stats=build(data,sys.argv[1])
    Path(sys.argv[2]).write_text(json.dumps(stats,indent=2)+"\n");print(stats)

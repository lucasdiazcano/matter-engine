"""Pack this experiment's verified Blender scene export to one 8s clip.
Reject unknown layouts; preserve geometry buffers and scale tracks.
"""
import hashlib,json,struct,sys
from pathlib import Path
import numpy as np

def load(path):
    b=Path(path).read_bytes();magic,version,size=struct.unpack_from('<4sII',b)
    if magic!=b'glTF' or version!=2 or size!=len(b):raise ValueError('invalid GLB')
    n,typ=struct.unpack_from('<I4s',b,12)
    if typ!=b'JSON':raise ValueError('missing JSON')
    j=json.loads(b[20:20+n]);offset=20+n;length,t=struct.unpack_from('<I4s',b,offset)
    if t!=b'BIN\0' or offset+8+length!=len(b):raise ValueError('invalid BIN')
    return j,b[offset+8:]

def write(path,j,bin):
    a=json.dumps(j,separators=(',',':')).encode();a+=b' '*((-len(a))%4);bin+=b'\0'*((-len(bin))%4)
    b=struct.pack('<4sII',b'glTF',2,12+8+len(a)+8+len(bin))+struct.pack('<I4s',len(a),b'JSON')+a+struct.pack('<I4s',len(bin),b'BIN\0')+bin
    Path(path).write_bytes(b)

def pack(source,dest,meta_path,report_path):
    j,bin=load(source);meta=json.loads(Path(meta_path).read_text());clips=j['animations'];targets={};times=None
    if j.get('extensionsUsed') or len(j['buffers'])!=1 or len(clips)!=4:raise ValueError('unexpected export layout')
    anim_acc=set()
    def array(i,width):
        ac=j['accessors'][i];v=j['bufferViews'][ac['bufferView']]
        if ac['componentType']!=5126 or ac['type']!=('SCALAR' if width==1 else 'VEC3') or ac.get('byteOffset',0) or v.get('byteStride') or v['buffer']!=0:
            raise ValueError('unexpected animation accessor')
        return np.frombuffer(bin,dtype='<f4',count=ac['count']*width,offset=v.get('byteOffset',0)).reshape(-1,width).copy()
    for clip in clips:
        if len(clip['channels'])!=1 or len(clip['samplers'])!=1:raise ValueError('unexpected track count')
        channel=clip['channels'][0];s=clip['samplers'][0];node=channel['target']['node'];name=j['nodes'][node]['name']
        if channel['target']['path']!='scale' or channel['sampler']!=0 or s.get('interpolation')!='LINEAR' or node in targets or name not in meta['export_keys']:raise ValueError('invalid scale track')
        t=array(s['input'],1).ravel();v=array(s['output'],3)
        if len(t)!=193 or len(v)!=193 or not np.isfinite(v).all() or np.any(v<=0) or np.max(np.abs(t-np.arange(1,194)/24))>1e-6:raise ValueError('unexpected sampled clock')
        if times is not None and not np.array_equal(t,times):raise ValueError('nonmatching clocks')
        times=t;keys=meta['export_keys'][name];targets[node]=(name,v,keys);anim_acc.update([s['input'],s['output']])
    # Blender puts animation accessors/views last in this simple file. No
    # shared geometry references or extensions; prove that before removing.
    first=min(anim_acc)
    if anim_acc!=set(range(first,len(j['accessors']))):raise ValueError('animation accessors must be a dedicated tail')
    if set(j['accessors'][i]['bufferView'] for i in anim_acc)!=set(range(first,len(j['bufferViews']))):raise ValueError('animation views must be a dedicated tail')
    for mesh in j['meshes']:
        for p in mesh['primitives']:
            if not(p['indices']<first and all(i<first for i in p['attributes'].values()) and not p.get('targets')):raise ValueError('geometry references animation tail')
    if not all(x['bufferView']<first for x in j['accessors'][:first]):raise ValueError('shared animation view')
    offset=j['bufferViews'][first]['byteOffset'];geometry=bin[:offset];new=bytearray(geometry)
    for v in j['bufferViews'][:first]:
        if v.get('byteOffset',0)+v['byteLength']>offset:raise ValueError('overlapping geometry and animation')
    j['accessors']=j['accessors'][:first];j['bufferViews']=j['bufferViews'][:first]
    def put(a,typ):
        a=np.ascontiguousarray(a,dtype='<f4');view=len(j['bufferViews']);idx=len(j['accessors'])
        if len(new)%4:raise ValueError('unaligned buffer')
        j['bufferViews'].append(dict(buffer=0,byteOffset=len(new),byteLength=a.nbytes));new.extend(a.tobytes())
        ac=dict(bufferView=view,componentType=5126,count=len(a),type=typ)
        if typ=='SCALAR':ac.update(min=[float(a.min())],max=[float(a.max())])
        j['accessors'].append(ac);return idx
    channels=[];samplers=[];clocks={};checks=[]
    for node,(name,values,keys) in sorted(targets.items()):
        if keys[0]!=0 or keys[-1]!=192 or 167 not in keys or keys!=sorted(set(keys)):raise ValueError('invalid keys')
        chosen=values[keys];pred=np.column_stack([np.interp(np.arange(193),keys,chosen[:,i]) for i in range(3)])
        err=float(np.max(np.abs(pred-values)/values))
        # Samples came from sparse linear Blender curves. Do not discard other motion.
        if err>2e-6:raise ValueError('sampled track is not reconstructible from planned keys')
        k=tuple(keys)
        if k not in clocks:clocks[k]=put(np.asarray(keys)/24,'SCALAR')
        output=put(chosen,'VEC3');samplers.append(dict(input=clocks[k],output=output,interpolation='LINEAR'))
        channels.append(dict(sampler=len(samplers)-1,target=dict(node=node,path='scale')))
        checks.append(dict(name=name,keys=len(keys),relative_resample_error=err))
    j['animations']=[dict(name='Heat diffusion: 0–1.2 s (8 s presentation)',channels=channels,samplers=samplers)];j['buffers'][0]['byteLength']=len(new)
    write(dest,j,bytes(new));j2,b2=load(dest)
    if b2[:offset]!=geometry:raise ValueError('geometry changed during packing')
    report={'geometry_sha256':hashlib.sha256(geometry).hexdigest(),'geometry_prefix_bytes':offset,'old_bytes':Path(source).stat().st_size,'new_bytes':Path(dest).stat().st_size,'old_total_keys':772,'new_total_keys':sum(x['keys'] for x in checks),'tracks':checks}
    Path(report_path).write_text(json.dumps(report,indent=2))
if __name__=='__main__':pack(*sys.argv[1:])

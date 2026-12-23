import json,struct,subprocess,collections
from pathlib import Path
import numpy as np
from verify import reference
e=Path('../evidence');d=Path('../deliver')
model=json.loads((e/'model.json').read_text());f,events=reference(model['q'],18)
browser=json.loads((e/'final/browser.json').read_text())
b=(d/'Ripening-inclusions.glb').read_bytes();magic,version,total,ln,typ=struct.unpack_from('<4sIIII',b)
assert (magic,version,total,typ)==(b'glTF',2,len(b),0x4e4f534a)
g=json.loads(b[20:20+ln]);binary=b[20+ln+8:]
def accessor(i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
 dtype={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']]
 n={'SCALAR':1,'VEC3':3}[a['type']]
 return np.frombuffer(binary,dtype=dtype,count=a['count']*n,offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,n)
a,c=next((a,b) for a,b in zip(model['sim']['frames'],model['sim']['frames'][1:]) if a['t']<=.6<=b['t'])
u=(.6-a['t'])/(c['t']-a['t']);q=np.array(a['q'])*(1-u)+np.array(c['q'])*u
nodes=[n for n in g['nodes'] if 'mesh' in n]
assert len(nodes)==sum(q>0)
errors=[];volerr=[];volumes=[]
for node in nodes:
 i=int(node['name'].split('_')[-1]);expected=np.array(model['pos'][i])[[0,2,1]]*[1,1,-1]
 errors.append(np.max(abs(np.array(node['translation'])-expected)))
 for prim in g['meshes'][node['mesh']]['primitives']:
  pos=accessor(prim['attributes']['POSITION']).astype(float);ix=accessor(prim['indices']).ravel().reshape(-1,3)
  _,inv=np.unique(np.round(pos*1e6).astype(np.int64),axis=0,return_inverse=True)
  edges=collections.Counter(tuple(sorted((a,b))) for x in inv[ix] for a,b in zip(x,np.roll(x,1)))
  vol=np.einsum('ij,ij->i',pos[ix[:,0]],np.cross(pos[ix[:,1]],pos[ix[:,2]])).sum()/6
  assert all(n==2 for n in edges.values()) and vol>0
  volumes.append(vol);volerr.append(abs(vol/(4*np.pi*q[i]/3)-1))
assert max(errors)<2e-6 and max(volerr)<.006
out={'glb_nodes':len(nodes),'welded_closed_primitives':len(volumes),'min_signed_volume':min(volumes),'max_position_error':max(errors),'max_tessellation_volume_error':max(volerr),'browser':[]}
for report in browser:
 err=0;ind=0
 for probe in report['probes']:
  for c in probe["positions"]["centers"]:assert np.max(abs(np.array(c["xyz"])-model["pos"][c["i"]]))<2e-6
  a=np.array(probe['positions']['actual']);b=np.array(probe['positions']['expected']);err=max(err,np.max(abs(a-b)));ind=max(ind,np.max(abs(a-np.cbrt(f(probe['t'])))))
 assert err<2e-6 and ind<.025,(err,ind)
 out['browser'].append(dict(name=report['name'],frames=report['frames'],medianCaptureMs=report['medianCaptureMs'],stats=report['layout']['state']['stats'],max_matrix_error=float(err),max_independent_radius_error=float(ind)))
for name,w,h,crop in [('H',1920,1080,'1180:610:370:240'),('V',1080,1920,'830:1220:120:290')]:
 file=d/f'Ripening-{name}.mp4'
 meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(file)]))['streams']
 assert len(meta)==1 and (meta[0]['width'],meta[0]['height'],meta[0]['nb_frames'],meta[0]['duration'])==(w,h,'240','10.000000')
 def hashes(vf=None):
  arg=['ffmpeg','-v','error','-i',str(file)]
  if vf:arg+=['-vf',vf]
  return [x.rsplit(',',1)[-1].strip() for x in subprocess.check_output(arg+['-f','framemd5','-']).decode().splitlines() if not x.startswith('#')]
 allh=hashes();roi=hashes('crop='+crop);changed=sum(a!=b for a,b in zip(roi,roi[1:]));assert len(allh)==240 and changed>=225 and len(set(allh))>=235,(len(set(allh)),changed)
 p=e/f'ssim-{name}.log'
 subprocess.run(['ffmpeg','-v','error','-threads','2','-i',str(file),'-framerate','24','-i',str(e/'final'/name/'%04d.png'),'-filter_complex',f'[0:v][1:v]ssim=stats_file={p}','-f','null','-'],check=True)
 scores=[float(line.split('All:')[1].split()[0]) for line in p.read_text().splitlines()];assert len(scores)==240 and min(scores)>.985
 out[name]=dict(unique=len(set(allh)),motion_roi_changes=changed,frames=len(allh),min_ssim=min(scores))
 subprocess.run(['ffmpeg','-v','error','-y','-i',str(file),'-vf','fps=1,scale=360:-1,tile=5x2','-frames:v','1',str(e/f'contact-{name}.png')],check=True)
print(json.dumps(out,indent=2));(e/'render-audit.json').write_text(json.dumps(out,indent=2)+'\n')

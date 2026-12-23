"""Verify browser render witness, actual instance transforms, GLB nodes and video."""
import sys,json,struct,subprocess,math,collections
from pathlib import Path
import numpy as np
from scipy.integrate import solve_ivp
e=Path(sys.argv[1]);d=Path(sys.argv[2]);browser=json.loads((e/'final/browser.json').read_text());N=96
native=json.loads((d/'native.json').read_text())
b=(d/'phononic-lattice.glb').read_bytes();magic,version,total,ln,typ=struct.unpack_from('<4sIIII',b)
assert (magic,version,total,typ)==(b'glTF',2,len(b),0x4e4f534a)
g=json.loads(b[20:20+ln]);assert sum('mesh' in n for n in g['nodes'])==116
binary=b[20+ln+8:]
def accessor(i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
 dtype={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']]
 n={'SCALAR':1,'VEC3':3}[a['type']]
 return np.frombuffer(binary,dtype=dtype,count=a['count']*n,offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,n)
volumes=[]
for mesh in g['meshes']:
 for prim in mesh['primitives']:
  pos=accessor(prim['attributes']['POSITION']).astype(float)
  ix=accessor(prim['indices']).ravel().reshape(-1,3)
  _,inv=np.unique(np.round(pos*1e6).astype(np.int64),axis=0,return_inverse=True)
  edges=collections.Counter(tuple(sorted((a,b))) for x in inv[ix] for a,b in zip(x,np.roll(x,1)))
  vol=np.einsum('ij,ij->i',pos[ix[:,0]],np.cross(pos[ix[:,1]],pos[ix[:,2]])).sum()/6
  assert all(n==2 for n in edges.values()) and vol>0
  volumes.append(float(vol))
nodes={n.get('name'):n for n in g['nodes']}
errs=[]
for kind,i,x in native['centers']:
 n=nodes[f'{kind} mass {i:02}'];errs.append(abs(n['translation'][0]-x))
assert max(errs)<2e-6
out={'glb_mesh_nodes':116,'welded_closed_primitives':len(volumes),'minimum_signed_local_volume':min(volumes),'glb_max_x_error':max(errs),'browser':[]}
for report in browser:
 max_matrix=0;max_independent=0
 for idx,kind in enumerate(('uniform','alternating')):
  m=np.full(N,2.5) if idx==0 else np.tile([1.,4.],N//2)
  c=.9*np.maximum(0,(np.arange(N)-(N-24))/23)**3
  def f(t,s):
   u=s[:N];v=s[N:];q=np.clip(t/24,0,1);x=.18*q**3*(10-15*q+6*q*q)*np.sin(t)
   return np.r_[v,(np.r_[x,u[:-1]]+np.r_[u[1:],0]-2*u-c*v)/m]
  ts=np.array([p['t'] for p in report['probes']]);sol=solve_ivp(f,[0,max(ts)],np.zeros(N*2),rtol=2e-10,atol=2e-12,t_eval=ts,method='DOP853')
  for j,p in enumerate(report['probes']):
   pts=p['positions'][idx];a=np.array(pts['actual']);ex=np.array(pts['expected'])
   max_matrix=max(max_matrix,float(np.max(abs(a-ex))))
   max_independent=max(max_independent,float(np.max(abs(a-sol.y[:28,j]))))
 assert max_matrix<2e-6 and max_independent<.0006,(max_matrix,max_independent)
 out['browser'].append(dict(name=report['name'],frames=report['frames'],medianCaptureMs=report['medianCaptureMs'],stats=report['layout']['state']['stats'],max_matrix_error=max_matrix,max_independent_error=max_independent))
for name,w,h,crop in [('H',1920,1080,'1600:590:120:340'),('V',1080,1920,'680:1390:180:330')]:
 f=d/f'phonon-{name}.mp4'
 meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(f)]))['streams']
 assert len(meta)==1 and (meta[0]['width'],meta[0]['height'],meta[0]['nb_frames'],meta[0]['duration'])==(w,h,'288','12.000000')
 def hashes(vf=None):
  arg=['ffmpeg','-v','error','-i',str(f)]
  if vf:arg+=['-vf',vf]
  return [x.rsplit(',',1)[-1].strip() for x in subprocess.check_output(arg+['-f','framemd5','-']).decode().splitlines() if not x.startswith('#')]
 allh=hashes();roi=hashes('crop='+crop);changed=sum(a!=b for a,b in zip(roi,roi[1:]))
 assert len(allh)==len(set(allh))==288 and changed>=280
 stats=e/f'ssim-{name}.log'
 subprocess.run(['ffmpeg','-v','error','-threads','2','-i',str(f),'-framerate','24','-i',str(e/'final'/name/'%04d.png'),'-filter_complex',f'[0:v][1:v]ssim=stats_file={stats}','-f','null','-'],check=True)
 scores=[float(line.split('All:')[1].split()[0]) for line in stats.read_text().splitlines()]
 assert len(scores)==288 and min(scores)>.985
 out[name]=dict(unique=len(set(allh)),motion_roi_changes=changed,frames=len(allh),min_ssim=min(scores))
 subprocess.run(['ffmpeg','-v','error','-y','-i',str(f),'-vf','fps=1,scale=360:-1,tile=4x3','-frames:v','1',str(d/f'contact-{name}.png')],check=True)
print(json.dumps(out,indent=2));(e/'render-audit.json').write_text(json.dumps(out,indent=2)+'\n')

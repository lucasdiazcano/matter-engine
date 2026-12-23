"""Compare pointwise trilinear reconstruction to independently backtraced concentrations."""
import numpy as np,json,pathlib,time
from scipy.ndimage import map_coordinates
from ygb import advect,concentrations
D=pathlib.Path('data');m=json.loads((D/'manifest.json').read_text());n=m['grid'];rng=np.random.default_rng(1138)
# Uniform sphere samples and outer shell strata, not cherry-picked by either renderer.
def points(count,inner=0):
 p=rng.normal(size=(count,3));p/=np.linalg.norm(p,axis=1)[:,None]
 r=np.cbrt(rng.uniform(inner**3,1,count))
 return p*r[:,None]
p=np.concatenate([points(20000),points(20000,.90)],axis=0)
out={}
for j in [0,60,120]:
 t=j/120*m['tau'];q=advect(p,-t,1024) if j else p
 truth=concentrations(q)
 coords=((p[:,::-1]+1)*n/2-.5).T
 err={}
 for tag in ['data','filtered']:
  z=np.fromfile(pathlib.Path(tag)/f'{j:03d}.bin','uint8').reshape(n,n,n,2).astype(np.float32)/255.
  v=np.stack([map_coordinates(z[...,k],coords,order=1,mode='constant',cval=0.,prefilter=False) for k in range(2)],axis=1)
  diff=v-truth
  err[tag]={'rmse':np.sqrt(np.mean(diff*diff,axis=0)).tolist(),'mae':np.mean(abs(diff),axis=0).tolist(),
           'active_rmse':np.sqrt(np.mean(diff[np.max(truth,axis=1)>.025]**2,axis=0)).tolist()}
 out[str(j)]=err
pathlib.Path('reconstruction-metrics.json').write_text(json.dumps(out,indent=2)+'\n');print(json.dumps(out,indent=2))

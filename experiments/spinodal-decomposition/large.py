from solver import Model
import numpy as np, json, time, resource
from pathlib import Path
out=Path('output');res={}
for mean,name in [(0.,'symmetric'),(-.45,'minority')]:
 m=Model(n=96,length=48,mean=mean);f,s,meta=m.run(m.initial(),.5,180,frame_count=73)
 np.savez_compressed(out/f'{name}.npz',fields=f)
 res[name]=dict(stats=s,**meta,n=96,length=48)
 print(name,meta,s[0],s[-1],flush=True)
 # same seed on 128^3, compare long-time projected samples at t80 and t180 (no false convergence)
 hi=Model(n=128,length=48,mean=mean)
 hf,hs,hm=hi.run(hi.initial(),.5,180,frame_count=3)
 from scipy.signal import resample
 def shrink(a):
  for axis in range(3): a=resample(a,48,axis=axis)
  return a
 res[name]['grid_refine']=[dict(t=hs[j]['t'],rmse=float(np.sqrt(np.mean((shrink(hf[j])-shrink(f[36*j]))**2))),coarse_energy=s[36*j]['energy'],fine_energy=hs[j]['energy']) for j in [1,2]]
 res[name]['fine_run']=hm
 json.dump(res,open(out/'results.json','w'),indent=2)
 print(name,'refine',res[name]['grid_refine'],flush=True)
print('rss',resource.getrusage(resource.RUSAGE_SELF).ru_maxrss)

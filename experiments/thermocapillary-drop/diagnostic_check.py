"""Independent CPU check for actual shader readback of analytical slice."""
import numpy as np,json,pathlib
from ygb import advect,concentrations
m=json.loads(pathlib.Path('data/manifest.json').read_text());n=256
ax=(np.arange(n)+.5)*2/n-1
X,Z=np.meshgrid(ax,ax,indexing='xy');p=np.stack([X,np.zeros_like(X),Z],axis=-1)
mask=X*X+Z*Z<1;idx=np.flatnonzero(mask)
# Independent stratified fixed random pixel sample; analytic trace reference.
rng=np.random.default_rng(220)
sel=rng.choice(idx,12000,replace=False)
pts=p.reshape(-1,3)[sel]
out={}
for j in [0,60,120]:
 t=m['tau']*j/120;q=advect(pts,-t,2048) if j else pts
 truth=concentrations(q)
 a=np.fromfile(f'diagnostic-{j}.rgba',np.uint8).reshape(n*n,4)[sel,:2].astype(float)/255
 e=abs(a-truth)
 out[str(j)]={'samples':len(sel),'max_abs':e.max(axis=0).tolist(),'p95_abs':np.percentile(e,95,axis=0).tolist(),'rmse':np.sqrt(np.mean(e*e,axis=0)).tolist()}
 # Near boundary a few pixels can be sensitive; RMS must be under 2/255.
 print(j,out[str(j)],flush=True)
 assert np.max(np.sqrt(np.mean(e*e,axis=0)))<2/255
pathlib.Path('diagnostic-metrics.json').write_text(json.dumps(out,indent=2)+'\n')
print(json.dumps(out,indent=2))

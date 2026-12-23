"""Measure actual encoded display peak locations against grating angles."""
import pathlib,sys,json
from PIL import Image
import numpy as np
p=pathlib.Path(sys.argv[1]);rows=json.loads((p/'probe.json').read_text());out=[]
for row in rows:
 d=row['dpr'];b=row['bounds'];cx=(b['x']+b['w']/2)*d;cy=(b['y']+b['h']/2)*d
 scale=min(b['w'],b['h'])*d/.23
 im=np.asarray(Image.open(p/(row['name']+'-'+row['mode']+'.png')).convert('RGB'),dtype=float)
 if row['mode']=='mono':cases=[(532,k,0,1) for k in [-3,-2,-1,1,2,3]]
 else:cases=[(l,i,j,c) for l,c in [(450,2),(532,1),(633,0)] for i,j in [(-1,-1),(-1,1),(1,-1),(1,1)]]
 for l,i,j,c in cases:
  x=cx+scale*i*l*1e-9/20e-6;y=cy-scale*j*l*1e-9/20e-6
  r=4; x0=int(round(x))-r;y0=int(round(y))-r
  patch=im[y0:y0+2*r+1,x0:x0+2*r+1,:]
  # Color contrast removes gray base and rejects neighboring laser lines.
  weight=np.maximum(patch[:,:,c]-.5*(patch[:,:,(c+1)%3]+patch[:,:,(c+2)%3]),0)
  yy,xx=np.mgrid[y0:y0+patch.shape[0],x0:x0+patch.shape[1]]
  if weight.sum()<1e-8:raise RuntimeError('no observed peak')
  mx=float((weight*(xx+.5)).sum()/weight.sum());my=float((weight*(yy+.5)).sum()/weight.sum())
  out.append({'format':row['name'],'mode':row['mode'],'lambda_nm':l,'order':[i,j],'expected_px':[x,y],'observed_px':[mx,my],'error_px':float(np.hypot(mx-x,my-y))})
maxerr=max(x['error_px'] for x in out)
print('max',maxerr,'median',np.median([x['error_px'] for x in out]))
assert maxerr<1.65
(p/'pixel-orders.json').write_text(json.dumps({'count':len(out),'maximum_error_px':maxerr,'median_error_px':float(np.median([x['error_px'] for x in out])),'probes':out},indent=2)+'\n')

"""Validate interpolation at sampled midpoints, not just stored keyframes."""
from transport import *
meta=json.loads((P/'meta.json').read_text());N=meta['N'];n=meta['M']
tex=np.fromfile(P/'density.rg8',np.uint8).reshape(N,N,N,2).astype(np.float32)*meta['scale']/255
a,b=tex[...,0],tex[...,1];mass=np.array([a.sum(),b.sum()])
maps=np.fromfile(P/'maps.rgba16f','<f2').reshape(meta['frames'],n,n,n,4)
X=grid(N,endpoint=True);stats=[]
for k in range(len(maps)-1):
 A=(maps[k].astype(np.float32)+maps[k+1].astype(np.float32))*.5
 dis=A[...,:3].transpose(3,0,1,2)[::-1];det=det_map(dis)
 if det.min()<=0:raise ValueError('fold at interpolated midpoint')
 rho=np.array(reconstruct(a,b,dis))*interp(A[...,3],X,n)
 m=(rho.sum(axis=(1,2,3))/mass-1).tolist()
 stats.append({'index':k+.5,'mass_error':m,'det_min':float(det.min()),'det_max':float(det.max())})
assert max(abs(v) for x in stats for v in x['mass_error'])<.01
(P/'midpoints.json').write_text(json.dumps(stats,indent=2))
print('midpoints',len(stats),'max mass error',max(abs(v) for x in stats for v in x['mass_error']),'min det',min(x['det_min'] for x in stats))

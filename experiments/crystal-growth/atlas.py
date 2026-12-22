from snow import *
from scipy.ndimage import gaussian_filter
N=512;frames=48;results=json.loads((P/'growth.json').read_text())
for variant in (0,1):
 birth=np.load(P/f'birth-{variant}.npy');r=raster(birth,N)
 end=results[variant]['iterations'];start=max(1,int(.08*end))
 values=np.linspace(start,end,frames).astype(int);data=[];count=[]
 for t in values:
  m=(r>=0)&(r<=t)
  dist=(distance_transform_edt(~m)-distance_transform_edt(m)).astype(np.float32)*(2/(N-1))
  age=np.where(m,np.clip((t-r)/max(1,end*.33),0,1),0).astype(np.float32)
  # Mild subpixel regularization of signed geometry, not a change to the
  # growth computation. Reject if the footprint overlap is too low.
  sm=gaussian_filter(dist,.55)-.0008
  grown=sm<0;overlap=np.count_nonzero(grown&m)/max(1,np.count_nonzero(grown|m))
  if overlap<.90:raise ValueError(f'footprint lost: {overlap}')
  dist=sm
  age=gaussian_filter(age,.8)/np.maximum(gaussian_filter(m.astype(np.float32),.8),1e-4)
  # texture stores the 2D growth footprint and a presentation-only age field.
  data.append(np.stack([dist,age],axis=-1).astype('<f2'));count.append(int(m.sum()))
 assert all(a<=b for a,b in zip(count,count[1:]))
 np.stack(data).tofile(P/f'ice-{variant}.rg16f')
 print(variant,count[0],count[-1],flush=True)
(P/'meta.json').write_text(json.dumps({'N':N,'frames':frames,'variants':[0,1]},indent=2))

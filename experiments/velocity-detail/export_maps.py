from blockmap import *
if __name__=='__main__':
 meta=json.loads((P/'velocity.json').read_text());v=np.fromfile(P/'velocity.f32',dtype='<f4').reshape(meta['steps']+1,meta['n'],meta['n'],meta['n'],3)
 seed=np.load(P/'initial.npz');a,b=seed['a'],seed['b'];N=len(a);n=56
 scale=float(max(a.max(),b.max()));tex=np.rint(np.stack([a,b],axis=-1)/scale*255).astype(np.uint8);tex.tofile(P/'density.rg8');a,b=tex[...,0].astype(np.float32)*scale/255,tex[...,1].astype(np.float32)*scale/255
 mass=np.array([a.sum(),b.sum()])
 U=np.stack([velocities(s,n)[0] for s in v]);stats=[];frames=[]
 for k,dis in make_map(U,meta['dt'],block=12,output_every=3):
  det=det_map(dis)
  if det.min()<=0:raise ValueError('fold in flow map')
  # Texture xyz order; displacement in normalized [0,1] coords, alpha
  # approximates inverse-map Jacobian. Half-float quantization tested below.
  texmap=np.stack((dis[2],dis[1],dis[0],det),axis=-1).astype('<f2');frames.append(texmap)
  quant=texmap.astype(np.float32);dq=quant[...,:3].transpose(3,0,1,2)[::-1]
  X=grid(N,endpoint=True);raw=np.array(reconstruct(a,b,dq));J=interp(quant[...,3],X,n)
  corr=raw*J
  rec={'step':k,'raw_mass_error':(raw.sum(axis=(1,2,3))/mass-1).tolist(),'corrected_mass_error':(corr.sum(axis=(1,2,3))/mass-1).tolist(),'min_jac':float(J.min()),'max_jac':float(J.max())}
  stats.append(rec)
  if k%18==0:print(rec,flush=True)
 np.stack(frames).tofile(P/'maps.rgba16f')
 (P/'meta.json').write_text(json.dumps({'N':N,'scale':scale,'M':n,'frames':len(frames),'dt':meta['dt']*3,'stats':stats},indent=2))

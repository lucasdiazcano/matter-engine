from blockmap import *
if __name__=='__main__':
 meta=json.loads((P/'velocity.json').read_text());v=np.fromfile(P/'velocity.f32',dtype='<f4').reshape(meta['steps']+1,meta['n'],meta['n'],meta['n'],3)
 seed=np.load(P/'initial.npz');a,b=seed['a'],seed['b'];mass=np.array([a.sum(),b.sum()]);n=40
 U=np.stack([velocities(s,n)[0] for s in v])
 out=[]
 for k,disp in make_map(U,meta['dt'],block=12,output_every=6):
  if k%18:continue
  raw,corr,det=reconstruct_with_jacobian(a,b,disp)
  mr=(np.sum(raw,axis=(1,2,3))/mass-1).tolist();mc=(np.sum(corr,axis=(1,2,3))/mass-1).tolist()
  rec={'step':k,'raw':mr,'mass_density_pushforward':mc,'det_min':float(det.min()),'det_max':float(det.max())}
  print(rec,flush=True);out.append(rec)
  if k==72:render(corr[0],corr[1],'sculpt').save(P/'corrected-final.png')
 (P/'corrected.json').write_text(json.dumps(out,indent=2))

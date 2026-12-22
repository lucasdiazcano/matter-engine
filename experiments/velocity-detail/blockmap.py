"""Short backward characteristics and periodic displacement submap composition."""
from transport import *
from scipy.ndimage import spline_filter
import subprocess
def make_map(U,dt,block=12,output_every=2):
 n=U.shape[-1];X=grid(n);base=np.zeros_like(X);anchor=0
 # Cubic velocity sampling uses prefiltered coefficients once per time slice.
 coeff=np.array([spline_filter(s,order=3,mode='grid-wrap',output=np.float32) for snap in U for s in snap]).reshape(U.shape)
 def sample(co,c):
  return np.array([map_coordinates(co[i],c*n,order=3,mode='grid-wrap',prefilter=False) for i in range(3)])
 for k in range(0,len(U),output_every):
  if k==0:yield 0,base;continue
  p=X.copy()
  for j in range(k,anchor,-1):
   w=sample(coeff[j],p);mid=p-.5*dt*w
   vel=sample(.5*(coeff[j]+coeff[j-1]),mid)
   p-=dt*vel
  dis=p-X+np.array([interp(base[c],p,n,order=3) for c in range(3)])
  if k-anchor>=block:
   anchor=k;base=dis
  yield k,dis
if __name__=='__main__':
 meta=json.loads((P/'velocity.json').read_text());v=np.fromfile(P/'velocity.f32',dtype='<f4').reshape(meta['steps']+1,meta['n'],meta['n'],meta['n'],3)
 seed=np.load(P/'initial.npz');a,b=seed['a'],seed['b'];mass=np.array([a.sum(),b.sum()]);N=len(a)
 report={}
 for n in [40,56]:
  tag=f'block-{n}';start=time.perf_counter();u=[];pro=[];records=[]
  for snap in v:
   x,r,d=velocities(snap,n);u.append(x);pro.append((r,d))
  U=np.stack(u);out=P/tag;out.mkdir(exist_ok=True)
  for k,disp in make_map(U,meta['dt'],block=12,output_every=6):
   aa,bb=reconstruct(a,b,disp);det=det_map(disp);den=aa+bb
   boundary=sum(float(q.sum()) for q in (den[0],den[-1],den[:,0],den[:,-1],den[:,:,0],den[:,:,-1]))/float(den.sum())
   r={'step':k,'mass_relative':(np.array([aa.sum(),bb.sum()])/mass-1).tolist(),'det_min':float(det.min()),'det_max':float(det.max()),'det_rms':float(np.sqrt(np.mean((det-1)**2))),'fold_fraction':float(np.mean(det<=0)),'boundary_fraction':boundary}
   records.append(r)
   if k%18==0:
    print(tag,r,flush=True);render(aa,bb,'sculpt').save(out/f'{k:03d}.png')
  report[tag]={'seconds':time.perf_counter()-start,'max_modal_adjustment':float(np.max(np.array(pro)[:,0])),'frames':records}
 (P/'blockmap.json').write_text(json.dumps(report,indent=2))

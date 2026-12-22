"""Reconstruct a projected MAC velocity and carry the authored detail.
This is a one-way detail witness, not bidirectional circulation-preserving
fluid simulation. Periodic flow maps carry an unwrapped displacement field.
"""
import numpy as np
from scipy.ndimage import map_coordinates
from scipy.signal import resample
from pathlib import Path
import sys,json,time
P=Path(__file__).parent
sys.path.insert(0,str(P.parent/'advected-billow'))
from flowmap import render
def grid(n,endpoint=False):
 a=np.linspace(0,1,n,endpoint=endpoint,dtype=np.float32)
 return np.array(np.meshgrid(a,a,a,indexing='ij'))
def interp(field,coords,n,order=1):
 return map_coordinates(field,coords*n,order=order,mode='grid-wrap',prefilter=order>1)
def velocities(v,m):
 """MAC positive face phase shift to cell centers, remove even Nyquist
 modes, project with continuous Fourier wavevector and spectrally resample.
 Return z,y,x components aligned with array indexing."""
 n=v.shape[0];k=np.fft.fftfreq(n)*n
 K=np.array(np.meshgrid(k,k,k,indexing='ij'))
 F=np.fft.fftn(v.transpose(3,0,1,2)[::-1],axes=(1,2,3))
 for c in range(3):F[c]*=np.exp(-1j*np.pi*K[c]/n)
 if n%2==0:
  # staggered samples cannot recover even Nyquist phase unambiguously.
  F[:,np.any(np.abs(K)==n//2,axis=0)]=0
 dot=np.sum(K*F,axis=0);k2=np.sum(K*K,axis=0)
 eps=np.where(k2>0,k2,1)
 projected=F-K*dot/eps
 ratio=np.sqrt(np.sum(np.abs(F-projected)**2)/max(1e-20,np.sum(np.abs(F)**2)))
 # quantifiable continuous divergence residual in the modal representation.
 residual=np.sqrt(np.sum(np.abs(np.sum(K*projected,axis=0))**2))/n**3
 u=np.fft.ifftn(projected,axes=(1,2,3)).real
 for axis in (1,2,3):u=resample(u,m,axis=axis)
 return np.asarray(u,dtype=np.float32),float(ratio),float(residual)
def det_map(displacement):
 n=displacement.shape[1];j=np.empty((3,3,n,n,n),np.float32)
 for c in range(3):
  for a in range(3):j[c,a]=(.5*n)*(np.roll(displacement[c],-1,a)-np.roll(displacement[c],1,a))+(a==c)
 a,b,c=j[0];d,e,f=j[1];g,h,i=j[2]
 return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
def evolve(U,n,dt,order=1):
 X=grid(n);disp=np.zeros_like(X)
 for k in range(len(U)):
  if k:
   # midpoint backward characteristic from x(t_k) to x(t_{k-1}).
   middle=X-.5*dt*U[k]
   midvel=np.array([interp((U[k,c]+U[k-1,c])*.5,middle,n) for c in range(3)])
   delta=-dt*midvel;prev=X+delta
   disp=delta+np.array([interp(disp[c],prev,n,order=order) for c in range(3)])
  yield k,disp
def reconstruct(a,b,disp):
 n=disp.shape[1];N=len(a);X=grid(N,endpoint=True)
 q=(X+np.array([interp(disp[c],X,n) for c in range(3)]))%1
 return [map_coordinates(x,q*(N-1),order=1,mode='constant',cval=0,prefilter=False) for x in (a,b)]
def run():
 meta=json.loads((P/'velocity.json').read_text());v=np.fromfile(P/'velocity.f32',dtype='<f4').reshape(meta['steps']+1,meta['n'],meta['n'],meta['n'],3)
 seed=np.load(P/'initial.npz');a,b=seed['a'],seed['b'];mass=np.array([a.sum(),b.sum()])
 report={}
 for n,order in [(32,1),(48,1),(48,3)]:
  tag=f'{n}-order{order}';start=time.perf_counter();u=[];projection=[];records=[]
  for snap in v:
   x,r,d=velocities(snap,n);u.append(x);projection.append((r,d))
  U=np.stack(u);out=P/tag;out.mkdir(exist_ok=True)
  for k,dis in evolve(U,n,meta['dt'],order):
   if k in [0,18,36,54,72]:
    aa,bb=reconstruct(a,b,dis);det=det_map(dis)
    m=np.array([aa.sum(),bb.sum()])
    r={'step':k,'mass_relative':(m/mass-1).tolist(),'det_min':float(det.min()),'det_max':float(det.max()),'det_rms':float(np.sqrt(np.mean((det-1)**2))),'fold_fraction':float(np.mean(det<=0))}
    records.append(r);print(tag,r,flush=True)
    render(aa,bb,'sculpt').save(out/f'{k:03d}.png')
  report[tag]={'seconds':time.perf_counter()-start,'max_modal_adjustment':float(np.max(np.array(projection)[:,0])),'max_modal_divergence':float(np.max(np.array(projection)[:,1])),'frames':records}
 (P/'transport.json').write_text(json.dumps(report,indent=2))
if __name__=='__main__':run()

def reconstruct_with_jacobian(a,b,disp):
 """Mass-density pushforward under an approximate invertible map.
 This does NOT restore a divergence-free velocity or conserve a passive
 scalar value along its path; the Jacobian factor compensates local
 volume change in the reconstructed pigment mass density."""
 n=disp.shape[1];N=len(a);X=grid(N,endpoint=True)
 delta=np.array([interp(disp[c],X,n) for c in range(3)])
 q=(X+delta)%1
 raw=np.array([map_coordinates(x,q*(N-1),order=1,mode='constant',cval=0,prefilter=False) for x in (a,b)])
 jac=np.empty((3,3,N,N,N),np.float32)
 for i in range(3):
  for j in range(3):
   jac[i,j]=np.gradient(delta[i],1/(N-1),axis=j,edge_order=2)+(i==j)
 a0,b0,c0=jac[0];d,e,f=jac[1];g,h,i=jac[2]
 det=a0*(e*i-f*h)-b0*(d*i-f*g)+c0*(d*h-e*g)
 if not np.isfinite(det).all() or np.any(det<=0):raise ValueError('nonpositive inverse-map Jacobian')
 return raw,raw*det,det

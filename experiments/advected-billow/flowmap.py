"""Exact volume-preserving shear maps of an authored multiscale density field.
Visual approximation; not a pressure-velocity Navier-Stokes integration.
"""
import numpy as np
from scipy.ndimage import zoom,map_coordinates,distance_transform_edt
from pathlib import Path
from PIL import Image
import time,json
O=Path(__file__).parent
def noise(N,seed):
 rng=np.random.default_rng(seed)
 f=np.zeros((N,N,N),np.float32)
 for k,w in [(6,.46),(12,.27),(25,.15),(50,.08),(96,.04)]:
  a=rng.random((k,k,k),dtype=np.float32)
  b=zoom(a,(N/k,)*3,order=1,mode='reflect',prefilter=False)[:N,:N,:N]
  f+=w*b
 return np.clip(f,0,1)
def worley(N,seed):
 rng=np.random.default_rng(seed);out=np.zeros((N,N,N),np.float32)
 for g,w in [(10,.52),(20,.30),(40,.18)]:
  q=np.ones((N,N,N),bool)
  xyz=np.indices((g,g,g)).reshape(3,-1).T
  ijk=np.minimum(N-1,((xyz+rng.uniform(.1,.9,xyz.shape))*N/g).astype(int))
  q[tuple(ijk.T)]=False
  d=distance_transform_edt(q).astype(np.float32)
  out+=w*(1-np.clip(d/(.88*N/g),0,1))
 return out
def initial(N,seed=44):
 x=np.linspace(-1.,1.,N,dtype=np.float32);Z,Y,X=np.meshgrid(x,x,x,indexing='ij')
 n=noise(N,seed);fine=noise(N,seed+11);puff=worley(N,seed+33)
 X*=1.18;Y*=1.18;Z*=1.18
 # SDF-like conservative ellipsoid distance, smooth union. Broad irregular
 # layered envelope with several upper domes and a low curled tail.
 d=np.full(X.shape,10,np.float32)
 for cx,cy,cz,rx,ry,rz in [
  (-.15,.07,.02,.52,.45,.43),(.28,.1,-.16,.34,.36,.36),(-.50,.16,.12,.31,.30,.26),
  (-.10,.42,-.08,.24,.28,.26),(.24,.38,.13,.21,.23,.24),(.53,.16,.15,.22,.22,.24),
  (-.22,-.26,-.13,.45,.20,.29),(.08,-.33,.16,.28,.23,.30),(-.62,-.12,.02,.22,.22,.23),
  (.46,-.14,-.04,.27,.18,.23)
 ]:
  a=(np.sqrt(((X-cx)/rx)**2+((Y-cy)/ry)**2+((Z-cz)/rz)**2)-1)*min(rx,ry,rz)
  k=.12;h=np.maximum(k-np.abs(d-a),0)/k;d=np.minimum(d,a)-k*h**3/6
 # Space-filling multiscale internal detail, deliberately correlated in time
 # because these values are generated once and transported by inverse map.
 d-=.28*(n-.48)+.35*(puff-.42)+.11*(fine-.5)
 shell=np.clip((-d+.01)/.075,0,1);shell=shell*shell*(3-2*shell)
 density=shell*(.15+.60*n+1.25*puff+.28*fine)
 # Erosion affects primarily the translucent skirt, not the dense core.
 lace=np.maximum(0,(fine-.42)*2.5)*np.exp(-np.abs(d)*23)*.20
 density+=lace*.58
 density*=np.clip((.99-np.sqrt((X/1.05)**2+(Y/.96)**2+(Z/.92)**2))*8,0,1)
 seam=X+.15*np.sin(8*Y+4*Z)+.11*np.sin(15*Y-8*Z)+(n-.5)*.38
 c=.5+.5*np.tanh(7*seam)
 return density*(1-c),density*c
def inverse_coords(N,t):
 # Each shear has determinant +1 exactly; inverse in reverse composition order.
 x=np.linspace(-1.,1.,N,dtype=np.float32);z,y,x=np.meshgrid(x,x,x,indexing='ij')
 for k in reversed(range(3)):
  a=.035*(k+1)*np.sin(t*(.7+.13*k))
  b=.045*np.sin(t*(1.1-.15*k));c=.05*np.sin(t*(.55+.18*k))
  z-=c*np.sin((4.2+3*k)*x +(3+2*k)*y+.6*k)
  y-=b*np.sin((4+2*k)*x-(3.1+2*k)*z+1.4*k)
  x-=a*np.sin((4.5+2*k)*y+(3+3*k)*z+.5*k)
 return np.array([(z+1)*(N-1)*.5,(y+1)*(N-1)*.5,(x+1)*(N-1)*.5],np.float32)
def frame(a,b,t):
 coords=inverse_coords(a.shape[0],t)
 return (map_coordinates(a,coords,order=1,mode='constant',cval=0,prefilter=False),map_coordinates(b,coords,order=1,mode='constant',cval=0,prefilter=False))
def render(a,b,mode='balanced'):
 N=len(a);den=a+b
 w=den*(2/N)*12.6
 tau=np.zeros_like(w);ac=np.zeros((N,N),np.float32)
 for y in range(N-1,-1,-1):
  nxt=np.zeros_like(ac);nxt[:,1:]=ac[:,:-1]
  ac=w[:,y,:]*np.sqrt(2)+nxt;tau[:,y,:]=ac-w[:,y,:]*.70710678
 back=np.cumsum(w[::-1],axis=0)[::-1]-.5*w
 front=np.cumsum(w,axis=0)-.5*w
 # Key illumination + bounded two-order scattering proxy and weaker fill
 # (not a full multiple-scattering solution).
 if mode=='sculpt': light=.055+3.1*np.exp(-tau)+.20*np.exp(-front)+.6*np.exp(-back)+.22*np.exp(-.4*tau)
 elif mode=='rim': light=.03+1.1*np.exp(-tau)+.17*np.exp(-front)+2.8*np.exp(-back)+.22*np.exp(-.4*tau)
 else:light=.04+2.2*np.exp(-tau)+.25*np.exp(-front)+1.35*np.exp(-back)+.27*np.exp(-.4*tau)
 rgb=np.zeros((N,N,3),np.float32);T=np.ones((N,N),np.float32)
 ca=np.array([.91,.18,.39],np.float32);cb=np.array([.075,.51,.92],np.float32)
 for z in range(N):
  c=(a[z,...,None]*ca+b[z,...,None]*cb)/(a[z,...,None]+b[z,...,None]+1.e-10)
  # subtle whitening of directly lit crest via neutral scatter, same optical weights
  c=c*.83+.17*np.minimum(1.,light[z,...,None]/2.8)
  al=-np.expm1(-w[z])
  rgb+=T[...,None]*al[...,None]*c*light[z,...,None];T*=1-al
 rgb+=T[...,None]*np.array([.0009,.0018,.005],np.float32)
 rgb=rgb/(1+rgb);rgb=np.where(rgb<.0031308,12.92*rgb,1.055*rgb**(1/2.4)-.055)
 return Image.fromarray(np.uint8(np.clip(rgb[::-1]*255,0,255))).resize((720,720),Image.Resampling.LANCZOS)
if __name__=='__main__':
 N=224;start=time.perf_counter();a,b=initial(N);m=[float(a.sum()),float(b.sum())]
 out=[]
 for t in [0,.65,1.3,2.0]:
  aa,bb=frame(a,b,t)
  for mode in ('sculpt','rim','balanced'):render(aa,bb,mode).save(O/f'billow-{mode}-{t:.2f}.png')
  out.append({'t':t,'mass_relative':[float(aa.sum()/m[0]-1),float(bb.sum()/m[1]-1)]})
  print(out[-1],flush=True)
 (O/'billow-mass.json').write_text(json.dumps({'N':N,'elapsed':time.perf_counter()-start,'frames':out}))

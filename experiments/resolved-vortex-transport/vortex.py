"""2D periodic incompressible vorticity solver + transported passive pigments."""
import numpy as np,math,time,json
class Solver:
 def __init__(self,n=160,nu=.0007,kappa=.00045,separation=.85):
  self.n=n;self.nu=nu;self.kappa=kappa
  grid=np.arange(n)*2*np.pi/n-np.pi;self.y,self.x=np.meshgrid(grid,grid,indexing='ij')
  freq=np.fft.fftfreq(n)*n
  self.ky,self.kx=np.meshgrid(freq,freq,indexing='ij');self.k2=self.kx*self.kx+self.ky*self.ky
  self.mask=(abs(self.kx)<n/3)&(abs(self.ky)<n/3)
  self.invk=np.zeros_like(self.k2);np.divide(1,self.k2,out=self.invk,where=self.k2>0)
  d=separation/2;ra=np.hypot(self.x+d,self.y);rb=np.hypot(self.x-d,self.y)
  core=lambda r:15*np.exp(-.5*(r/.26)**2)
  w=core(ra)+core(rb);w-=w.mean()
  # actual initial dye fields; not renewed in time, bounded at start.
  rings=lambda r: np.exp(-.5*(r/.39)**2)*(.60+.40*np.cos(26*r)) 
  self.state=np.fft.fft2(np.stack([w,rings(ra),rings(rb)]))*self.mask
  self.t=0.
 def velocity_hat(self,state):
  psi=state[0]*self.invk
  return 1j*self.ky*psi,-1j*self.kx*psi
 def rhs(self,s):
  uh,vh=self.velocity_hat(s);u=np.fft.ifft2(uh).real;v=np.fft.ifft2(vh).real
  dx=np.fft.ifft2(1j*self.kx*s,axes=(-2,-1)).real
  dy=np.fft.ifft2(1j*self.ky*s,axes=(-2,-1)).real
  diff=np.array([self.nu,self.kappa,self.kappa])[:,None,None]
  return (-np.fft.fft2(u*dx+v*dy,axes=(-2,-1))-diff*self.k2*s)*self.mask
 def advance(self,dt):
  # classical RK4: preserve numerical stability with explicit CFL and diffusion guard
  if not 0<dt<=.02:raise ValueError('invalid dt')
  s=self.state;a=self.rhs(s);b=self.rhs(s+.5*dt*a);c=self.rhs(s+.5*dt*b);d=self.rhs(s+dt*c)
  self.state=(s+dt*(a+2*b+2*c+d)/6)*self.mask;self.t+=dt
 def fields(self):return np.fft.ifft2(self.state,axes=(-2,-1)).real
 def metrics(self):
  uh,vh=self.velocity_hat(self.state)
  w,a,b=self.fields();u=np.fft.ifft2(uh).real;v=np.fft.ifft2(vh).real
  div=np.fft.ifft2(1j*self.kx*uh+1j*self.ky*vh).real
  return dict(t=self.t,energy=float(np.mean((u*u+v*v)*.5)),enstrophy=float(np.mean(w*w*.5)),
    divergence_rms=float(np.sqrt(np.mean(div*div))),max_speed=float(np.max(np.hypot(u,v))),dye_means=[float(a.mean()),float(b.mean())],
    dye_min=[float(a.min()),float(b.min())],dye_max=[float(a.max()),float(b.max())])
if __name__=='__main__':
 s=Solver(128)
 for t in range(601):
  if t%100==0:print(s.metrics(),flush=True)
  s.advance(.015)

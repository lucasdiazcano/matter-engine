"""Resolved periodic 2D Navier-Stokes flow, positive conservative tracer transport."""
import numpy as np,math
from vortex import Solver

def minmod(a,b,c):
 return np.where((a*b>0)&(b*c>0),np.sign(a)*np.minimum(np.minimum(abs(a),abs(b)),abs(c)),0.)

def flux_rhs(q,ux,vy,dx,kappa,limited):
 out=np.zeros_like(q)
 for axis,vel in [(-1,ux),(-2,vy)]:
  nxt=np.roll(q,-1,axis=axis);prv=np.roll(q,1,axis=axis)
  if limited:
   m=minmod(2*(q-prv),.5*(nxt-prv),2*(nxt-q))
   a=q+.5*m;b=np.roll(q-.5*m,-1,axis=axis)
  else:a=q;b=nxt
  flux=np.where(vel>=0,vel*a,vel*b)-kappa*(nxt-q)/dx
  out-=(flux-np.roll(flux,1,axis=axis))/dx
 return out

class Model(Solver):
 def __init__(self,n=160,nu=.0007,kappa=.00045,separation=.85):
  super().__init__(n,nu,kappa,separation)
  # use untruncated analytic, nonnegative pigment fields
  d=separation/2
  def rings(r):return np.exp(-.5*(r/.39)**2)*(.6+.4*np.cos(26*r))
  q=np.stack([rings(np.hypot(self.x+d,self.y)),rings(np.hypot(self.x-d,self.y))])
  self.states=np.stack([q.copy(),q.copy()]) # donor, MC
  self.state=self.state[:1]
  self.dx=2*np.pi/n;self.shift=np.exp(1j*(self.kx+self.ky)*self.dx/2)
  self.max_cfl=0.;self.min_value=0.;self.div_max=0.
 def rhs(self,s):
  uh,vh=self.velocity_hat(s);u=np.fft.ifft2(uh).real;v=np.fft.ifft2(vh).real
  dx=np.fft.ifft2(1j*self.kx*s[0]).real;dy=np.fft.ifft2(1j*self.ky*s[0]).real
  return ((-np.fft.fft2(u*dx+v*dy)-self.nu*self.k2*s[0])*self.mask)[None]
 def faces(self,s):
  psi=np.fft.ifft2(s[0]*self.invk*self.shift).real
  return (psi-np.roll(psi,1,0))/self.dx,-(psi-np.roll(psi,1,1))/self.dx
 def advance(self,dt):
  if not 0<dt<=.02:raise ValueError('invalid dt')
  old=self.state.copy();super().advance(dt)
  ux,vy=self.faces((old+self.state)/2.)
  div=(ux-np.roll(ux,1,-1)+vy-np.roll(vy,1,-2))/self.dx
  self.div_max=max(self.div_max,float(np.max(abs(div))))
  maxout=np.max(np.maximum(ux,0)+np.maximum(-np.roll(ux,1,-1),0)+np.maximum(vy,0)+np.maximum(-np.roll(vy,1,-2),0))
  bound=2*maxout/self.dx+4*self.kappa/self.dx**2
  nsub=max(1,math.ceil(dt*bound/.90));h=dt/nsub
  self.max_cfl=max(self.max_cfl,float(h*bound))
  for k in range(nsub):
   for i in range(2):
    q=self.states[i];a=q+h*flux_rhs(q,ux,vy,self.dx,self.kappa,i==1)
    self.states[i]=.5*q+.5*(a+h*flux_rhs(a,ux,vy,self.dx,self.kappa,i==1))
  self.min_value=min(self.min_value,float(self.states.min()))
  if self.min_value<-1e-10:raise AssertionError('tracer lost nonnegativity')
 def metrics(self):
  uh,vh=self.velocity_hat(self.state);w=np.fft.ifft2(self.state[0]).real
  u=np.fft.ifft2(uh).real;v=np.fft.ifft2(vh).real
  return dict(t=self.t,energy=float(np.mean((u*u+v*v)*.5)),enstrophy=float(np.mean(w*w*.5)),
   div_max=self.div_max,max_speed=float(np.max(np.hypot(u,v))),mass=self.states.sum(axis=(-2,-1)).tolist(),
   variance=self.states.var(axis=(-2,-1)).tolist(),peaks=self.states.max(axis=(-2,-1)).tolist(),min_value=self.min_value,max_cfl=self.max_cfl)

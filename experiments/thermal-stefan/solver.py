"""Conservative finite-volume isothermal enthalpy model (dimensionless).
Equal phase density, conductivity and sensible heat capacity; no advection.
H = T + L*f, T_m = 0. Cell-average energy flux on each interior face.
"""
import numpy as np
from scipy.optimize import brentq
from scipy.special import erf

def temperature(h, latent):
    return np.where(h < 0, h, np.maximum(h-latent, 0))

def liquid_fraction(h, latent):
    return np.clip(h/latent, 0, 1)

def neumann_front(time, latent, wall=1.):
    if not (latent>0 and wall>0 and time>=0):
        raise ValueError('positive latent heat, wall temperature; nonnegative time')
    a=brentq(lambda x: x*np.exp(x*x)*erf(x)-wall/(latent*np.sqrt(np.pi)), 1e-12, 5)
    return 2*a*np.sqrt(time)

class Enthalpy:
    def __init__(self,n,dim,latent,walls,initial=None):
        if type(dim) is not int or type(n) is not int or dim not in (1,2,3) or n<4 or not np.isfinite(latent) or latent<0:
            raise ValueError('invalid grid')
        self.n=n; self.dim=dim; self.dx=1/n; self.latent=latent
        self.h=np.zeros((n,)*dim) if initial is None else np.broadcast_to(np.asarray(initial,dtype=float),(n,)*dim).copy()
        if not np.all(np.isfinite(self.h)):raise ValueError("invalid initial enthalpy")
        self.initial_energy=float(self.h.mean())
        self.walls={}
        for (axis,side),value in walls.items():
            a=np.asarray(value,dtype=float)
            if axis not in range(dim) or side not in (0,-1) or not np.all(np.isfinite(a)) or np.min(a)<0:
                raise ValueError('invalid heating boundary')
            self.walls[axis,side]=np.broadcast_to(a,(n,)*(dim-1))
        self.time=0.;self.influx=0.;self.max_residual=0.
    def step(self,dt):
        if not 0<dt<=self.dx**2/(2*self.dim+sum(any(a==i for a,s in self.walls) for i in range(self.dim))):
            raise ValueError('explicit stability bound')
        temp=temperature(self.h,self.latent)
        change=np.zeros_like(self.h); input_rate=0.
        for axis in range(self.dim):
            a=[slice(None)]*self.dim;b=a.copy()
            a[axis]=slice(0,-1);b[axis]=slice(1,None)
            a,b=tuple(a),tuple(b)
            flux=temp[b]-temp[a]
            change[a]+=flux;change[b]-=flux
            for side in (0,-1):
                if (axis,side) in self.walls:
                    p=[slice(None)]*self.dim;p[axis]=side;p=tuple(p)
                    flux=2*(self.walls[axis,side]-temp[p])
                    change[p]+=flux;input_rate+=float(flux.sum())*self.dx**(self.dim-2)
        self.h+=dt/self.dx**2*change
        self.time+=dt;self.influx+=dt*input_rate
        self.max_residual=max(self.max_residual,abs(float(self.h.mean())-self.initial_energy-self.influx))
    def advance(self,end):
        if not np.isfinite(end) or end<self.time:raise ValueError('invalid time')
        limit=.90*self.dx**2/(3*self.dim)
        while self.time < end:
            self.step(min(limit,end-self.time))
    def fraction(self):
        if self.latent<=0:raise ValueError('no physical phase in zero-latent control')
        return liquid_fraction(self.h,self.latent)

def walls(n,mode):
    x=(np.arange(n)+.5)/n
    a,b=np.meshgrid(x,x,indexing='ij')
    if mode=='uniform':return {(i,s):1. for i in range(3) for s in (0,-1)}
    if mode=='asymmetric':
        # Fixed wall temperatures, rest insulated. Smooth spot on +z,
        # broader side heater on +x, weaker baseline on -y.
        return {(2,-1):.20+1.8*np.exp(-((a-.64)**2+(b-.44)**2)/.11),
                (0,-1):.15+1.25*np.exp(-((a-.4)**2+(b-.60)**2)/.18),
                (1,0):.22}
    raise ValueError('unknown fixture')

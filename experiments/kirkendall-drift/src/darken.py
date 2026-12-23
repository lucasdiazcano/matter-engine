"""Isothermal, constant-volume ideal binary interdiffusion (Darken frame).
A and B have prescribed positive constant intrinsic diffusivities. The
lattice marker velocity follows from zero laboratory volume flux. No
vacancy supersaturation, void generation, grain boundaries or real alloy
calibration.
"""
from dataclasses import dataclass
import math
import numpy as np

@dataclass(frozen=True)
class Model:
    da: float
    db: float
    half_width: float=4.0
    smooth: float=.12

    def __post_init__(self):
        for x in (self.da,self.db,self.half_width,self.smooth):
            if isinstance(x,bool) or not isinstance(x,(float,int)) or not math.isfinite(x) or x<=0:
                raise ValueError("positive finite parameters required")
        if self.smooth>self.half_width:
            raise ValueError("initial transition wider than domain")

    def grid(self,n):
        if isinstance(n,bool) or not isinstance(n,int) or not 16<=n<=4096:
            raise ValueError("grid size 16..4096 required")
        dx=2*self.half_width/n
        return -self.half_width+(np.arange(n)+.5)*dx,dx

    def initial(self,x):
        return .5-.4*np.tanh(x/self.smooth)

    def diffusivity(self,c):
        return self.da*(1-c)+self.db*c

    def potential(self,c):
        return self.da*c+.5*(self.db-self.da)*c*c

    def flux(self,c,dx):
        # Exact composition-integrated interdiffusivity across each face.
        # Boundary faces have zero flux (closed couple).
        q=np.zeros(len(c)+1)
        q[1:-1]=-self.diffusivity(.5*(c[:-1]+c[1:]))*np.diff(c)/dx
        return q

    def rhs(self,c,dx):
        return -np.diff(self.flux(c,dx))/dx

    def marker_velocity(self,c,x,dx,marker):
        # Center derivative with reflecting boundary ghost values.
        pad=np.pad(c,1,mode="edge")
        grad=(pad[2:]-pad[:-2])/(2*dx)
        return (self.da-self.db)*np.interp(marker,x,grad,left=0.,right=0.)

    def step(self,c,markers,x,dx,h):
        if not 0<h<=.45*dx*dx/max(self.da,self.db):
            raise ValueError("unsafe explicit diffusion timestep")
        g=self.rhs(c,dx)
        v=self.marker_velocity(c,x,dx,markers)
        c1=c+h*g
        m1=markers+h*v
        return .5*(c+c1+h*self.rhs(c1,dx)), .5*(markers+m1+h*self.marker_velocity(c1,x,dx,m1))

    def simulate(self,n,times,markers=(0.,),initial=None):
        x,dx=self.grid(n)
        times=np.asarray(times,dtype=float)
        if times.ndim!=1 or not 1<=len(times)<=4096 or times[0]!=0 or not np.isfinite(times).all() or np.any(np.diff(times)<=0):
            raise ValueError("strict finite times starting at zero")
        dt=.45*dx*dx/max(self.da,self.db)
        if times[-1]/dt>2_000_000:
            raise ValueError("step budget exceeded")
        c=self.initial(x) if initial is None else np.array(initial,dtype=float,copy=True)
        m=np.asarray(markers,dtype=float).copy()
        if c.shape!=(n,) or not np.isfinite(c).all() or c.min()<0 or c.max()>1:
            raise ValueError("composition must be in [0,1]")
        if m.ndim!=1 or not 1<=m.size<=4096 or not np.isfinite(m).all() or np.max(abs(m))>=self.half_width:
            raise ValueError("invalid marker coordinates")
        cs=[c.copy()]; ms=[m.copy()]; t=0.; steps=0
        low,high=float(c.min()),float(c.max());mass=float(c.sum()*dx)
        for target in times[1:]:
            count=max(1,math.ceil((target-t)/dt))
            h=(target-t)/count
            for _ in range(count):
                c,m=self.step(c,m,x,dx,h)
                steps+=1
            t=target
            if c.min()<low-2e-12 or c.max()>high+2e-12 or abs(c.sum()*dx-mass)>1e-10*max(1.,mass):
                raise ArithmeticError("conservation or maximum principle violated")
            if not np.isfinite(m).all() or np.max(abs(m))>=self.half_width:
                raise ArithmeticError("marker left closed domain")
            cs.append(c.copy());ms.append(m.copy())
        return dict(x=x,c=np.asarray(cs),markers=np.asarray(ms),steps=steps,times=times)

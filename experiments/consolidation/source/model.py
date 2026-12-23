"""Terzaghi 1-D linear consolidation, constant storage, fixed reference domain.
Excess pressure normalized to initial load; x=0 bottom, x=1 top.
"""
from dataclasses import dataclass
import numpy as np
from scipy.linalg import eigh_tridiagonal

@dataclass
class Column:
    cells: int
    diffusivity: float | np.ndarray = 1.
    bottom_drained: bool = False
    def __post_init__(self):
        if not isinstance(self.cells,int) or not 4 <= self.cells <= 4096:
            raise ValueError("cells must be 4..4096")
        self.dx=1/self.cells
        d=np.broadcast_to(np.asarray(self.diffusivity,dtype=float),(self.cells,)).copy()
        if not np.all(np.isfinite(d)) or np.any(d<=0):
            raise ValueError("positive finite diffusivity required")
        self.face=np.r_[2*d[0] if self.bottom_drained else 0.,2/(1/d[:-1]+1/d[1:]),2*d[-1]]
        self.diag=-(self.face[:-1]+self.face[1:])/self.dx**2
        self.off=self.face[1:-1]/self.dx**2
        self.lam,self.vec=eigh_tridiagonal(self.diag,self.off)
        self.initial=self.vec.T@np.ones(self.cells)
    def pressure(self,t):
        if not np.isfinite(t) or t<0: raise ValueError("nonnegative finite time")
        if t==0: return np.ones(self.cells)
        return self.vec@(np.exp(self.lam*t)*self.initial)
    def drainage(self,t):
        # exact time integral of each boundary flux in the semidiscrete model
        if not np.isfinite(t) or t<0: raise ValueError("nonnegative finite time")
        integral=self.vec@((np.expm1(self.lam*t)/self.lam)*self.initial)
        return np.array([self.face[0]*integral[0],self.face[-1]*integral[-1]])/self.dx
    def geometry(self,t,strain=.04):
        if not 0<=strain<.1: raise ValueError("small strain required")
        u=self.pressure(t)
        # effective stress increases as excess pressure dissipates.
        # reference coordinate map, positive thickness of every layer.
        return np.r_[0,np.cumsum(self.dx*(1-strain*(1-u)))]

def analytical(n,t,double=False):
    """Exact cell averages from sine series, u(0)=u0; top drain."""
    if t==0: return np.ones(n)
    # single drain insulating bottom: cos((m+1/2) pi x)
    # double drain: sin((2m+1) pi x).
    x=np.linspace(0,1,n+1); j=np.arange(2048)
    if double:
        k=(2*j+1)*np.pi
        avg=(np.cos(k[:,None]*x[:-1])-np.cos(k[:,None]*x[1:]))*n/k[:,None]
        a=4/k
    else:
        k=(j+.5)*np.pi
        avg=(np.sin(k[:,None]*x[1:])-np.sin(k[:,None]*x[:-1]))*n/k[:,None]
        a=2*(-1.)**j/k
    return (a*np.exp(-k*k*t))@avg

def explicit_euler(c,t,steps):
    u=np.ones(c.cells);h=t/steps
    for _ in range(steps):
        du=c.diag*u
        du[:-1]+=c.off*u[1:];du[1:]+=c.off*u[:-1]
        u+=h*du
    return u

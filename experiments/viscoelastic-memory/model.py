"""Exact linear-ramp update for a standard linear solid in stress control.

Parallel equilibrium spring E_eq and Maxwell branch (E_m, eta). Units
must be consistent; no finite-strain, inertial or spatial solution.
"""
from dataclasses import dataclass
from math import expm1, isfinite
from bisect import bisect_right

def finite(v):
    if isinstance(v,bool) or not isinstance(v,(int,float)) or not isfinite(v):
        raise ValueError("finite real required")
    return float(v)

def phi(x):
    """(1-exp(-x))/x, (x-1+exp(-x))/x², stable at x=0."""
    if x < 0.001:
        return (1+x*(-.5+x*(1/6+x*(-1/24+x/120))),
                .5+x*(-1/6+x*(1/24+x*(-1/120+x/720))))
    a=-expm1(-x)
    return a/x,(x-a)/(x*x)

@dataclass(frozen=True)
class Solid:
    e_eq: float
    e_m: float
    eta: float

    def __post_init__(self):
        e,m,h=map(finite,(self.e_eq,self.e_m,self.eta))
        if e<0 or m<0 or e+m<=0 or h<=0:
            raise ValueError("nonnegative moduli, positive total and viscosity")
    @property
    def e0(self): return self.e_eq+self.e_m
    @property
    def b(self): return (self.e_m/self.e0)/self.eta
    @property
    def a(self): return self.b*self.e_eq
    def ramp(self,z,s0,s1,dt):
        z,s0,s1,dt=map(finite,(z,s0,s1,dt))
        if dt<0: raise ValueError("negative duration")
        if dt==0:
            if s0!=s1: raise ValueError("use continuous load segments")
            return z
        p,q=phi(self.a*dt)
        result=z+dt*((self.b*s0-self.a*z)*p+self.b*(s1-s0)*q)
        return finite(result)
    def strain(self,z,s):
        return (s+self.e_m*z)/self.e0
    def state(self,z,s,ds=0):
        e=self.strain(z,s)
        dz=self.b*s-self.a*z
        return e,z,(ds+self.e_m*dz)/self.e0,self.eta*dz*dz, .5*(self.e_eq*e*e+self.e_m*(e-z)**2)

class History:
    def __init__(self,solid,knots,z0=0):
        self.solid=solid
        self.knots=tuple((finite(t),finite(s)) for t,s in knots)
        if len(self.knots)<2 or any(b[0]<=a[0] for a,b in zip(self.knots,self.knots[1:])):
            raise ValueError("strictly increasing time knots")
        self.times=tuple(t for t,s in self.knots)
        self.z=[finite(z0)]
        for ((t0,s0),(t1,s1)) in zip(self.knots,self.knots[1:]):
            self.z.append(solid.ramp(self.z[-1],s0,s1,t1-t0))
    def sample(self,t):
        t=finite(t)
        if not self.times[0]<=t<=self.times[-1]:
            raise ValueError("time outside history")
        i=min(bisect_right(self.times,t)-1,len(self.times)-2)
        t0,s0=self.knots[i]; t1,s1=self.knots[i+1]
        slope=(s1-s0)/(t1-t0); s=s0+slope*(t-t0)
        return s,*self.solid.state(self.solid.ramp(self.z[i],s0,s,t-t0),s,slope)

LOAD=((0,0),(.8,.026),(3.6,.026),(4.4,0),(8,0))
MATERIALS=(Solid(1,0,1.4),Solid(.35,.65,.91),Solid(0,1,1.4))
NAMES=("Elastic reference","Standard linear solid","Maxwell fluid")

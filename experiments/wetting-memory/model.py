"""Quasi-static axisymmetric contact-angle hysteresis, SI units internally.
Prescribed positive volume history; no contact-line kinetics or flow solver.
"""
from math import pi,tan,atan,sinh,asinh,sin,cos,isfinite
from dataclasses import dataclass
from bisect import bisect_right

def real(x):
    if isinstance(x,bool) or not isinstance(x,(int,float)) or not isfinite(x):
        raise ValueError("finite real scalar required")
    return float(x)
def positive(x):
    x=real(x)
    if x<=0:raise ValueError("positive value required")
    return x

def factor(theta):
    theta=real(theta)
    if not 1e-4<=theta<=pi-1e-4:raise ValueError("angle out of range")
    u=tan(theta/2)
    return pi*u*(3+u*u)/6

def radius(volume,theta):return (positive(volume)/factor(theta))**(1/3)
def height(volume,a):
    v=positive(volume);a=positive(a)
    return 2*a*sinh(asinh(3*v/(pi*a**3))/3)
@dataclass(frozen=True)
class Cap:
    volume:float
    a:float
    h:float
    theta:float
    R:float
    @property
    def area_wet(self):return pi*self.a**2
    @property
    def area_free(self):return pi*(self.a**2+self.h**2)
    def pressure(self,gamma):return 2*positive(gamma)/self.R
    def energy(self,gamma,young):
        factor(young)
        return positive(gamma)*(self.area_free-cos(young)*self.area_wet)
def cap(volume,a):
    h=height(volume,a);return Cap(volume,a,h,2*atan(h/a),(a*a+h*h)/(2*h))

class Wetting:
    def __init__(self,receding,young,advancing):
        for x in (receding,young,advancing):factor(x)
        if not receding<=young<=advancing:raise ValueError("inconsistent contact angles")
        self.receding,self.young,self.advancing=receding,young,advancing
    def project(self,volume,previous_radius):
        v=positive(volume);a=positive(previous_radius)
        lo=radius(v,self.advancing);hi=radius(v,self.receding)
        return cap(v,max(lo,min(hi,a)))
    def history(self,knots,initial_radius=None):
        return History(self,knots,initial_radius)
class History:
    def __init__(self,model,knots,initial_radius=None):
        self.model=model
        self.knots=tuple((real(t),positive(v)) for t,v in knots)
        self.times=tuple(t for t,v in self.knots)
        if len(self.times)<2 or any(b<=a for a,b in zip(self.times,self.times[1:])):
            raise ValueError("increasing time required")
        v=self.knots[0][1];a=radius(v,model.young) if initial_radius is None else positive(initial_radius)
        p=model.project(v,a)
        if abs(p.a-a)>1e-10*a:raise ValueError("initial radius infeasible")
        self.states=[p]
        for t,v in self.knots[1:]:self.states.append(model.project(v,self.states[-1].a))
    def sample(self,t):
        t=real(t)
        if not self.times[0]<=t<=self.times[-1]:raise ValueError("time outside history")
        i=min(bisect_right(self.times,t)-1,len(self.times)-2)
        t0,v0=self.knots[i];t1,v1=self.knots[i+1]
        u=(t-t0)/(t1-t0);v=v0+(v1-v0)*u
        q=self.model.project(v,self.states[i].a)
        # Distinguish exact sticking from movement, with no frame-step memory.
        delta=q.a-self.states[i].a
        state="ADVANCING" if delta>1e-12*q.a else "RECEDING" if delta<-1e-12*q.a else "PINNED"
        return q,state

Y=70*pi/180
MODELS=(Wetting(Y,Y,Y),Wetting(45*pi/180,Y,100*pi/180))
# mm^3 = microlitre; SI cubic metres below.
LOAD=((0,.08e-9),(3.6,.36e-9),(4.4,.36e-9),(7.5,.08e-9),(8,.08e-9))
GAMMA=.072

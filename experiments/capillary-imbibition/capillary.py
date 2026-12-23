"""Quasi-steady, horizontal, vented, rigid circular capillary bundle.
Independent pores, Newtonian liquid, constant contact angle; no inertia,
meniscus pinning, junction/entrance loss, air resistance or inter-pore crossflow.
r(x) piecewise linear; exact hydraulic resistance, pore volume and arrival time.
"""
from dataclasses import dataclass
import math
from bisect import bisect_right

@dataclass(frozen=True)
class Fluid:
    viscosity: float = .05
    tension: float = .035
    angle_deg: float = 30.
    def __post_init__(self):
        if not (math.isfinite(self.viscosity) and self.viscosity > 0 and math.isfinite(self.tension) and self.tension > 0 and 0 <= self.angle_deg < 90):
            raise ValueError("positive wetting parameters required")
    @property
    def drive(self):
        return self.tension * math.cos(math.radians(self.angle_deg))

class Tube:
    def __init__(self, x, r, fluid=Fluid()):
        self.x, self.r = tuple(map(float,x)), tuple(map(float,r))
        if len(self.x)!=len(self.r) or len(self.x)<2 or self.x[0]!=0 or not all(math.isfinite(v) for v in (*self.x,*self.r)) or any(b<=a for a,b in zip(self.x,self.x[1:])) or min(self.r)<=0:
            raise ValueError("finite ordered axial knots and positive radii required")
        self.fluid=fluid
        self.I=[0.]; self.V=[0.]; self.T=[0.]
        for i in range(len(self.x)-1):
            resistance, volume, time, _ = self._partial(i, 1.)
            self.I.append(resistance);self.V.append(volume);self.T.append(time)
    def _partial(self,i,u):
        a=self.r[i]; d=self.r[i+1]-a; b=a+d*u; L=self.x[i+1]-self.x[i]; s=L*u
        I=self.I[i]+s*(a*a+a*b+b*b)/(3*a**3*b**3)
        V=self.V[i]+math.pi*s*(a*a+a*b+b*b)/3
        # ∫r^3 I dx: exact polynomial even when d=0, cancellation-free resistance.
        M=L*u*(a**3+a*a*b+a*b*b+b**3)/4
        J=L*L*u*u*(1.5*a*a+a*d*u+d*d*u*u/4)/(3*a**3)
        T=self.T[i]+4*self.fluid.viscosity/self.fluid.drive*(self.I[i]*M+J)
        return I,V,T,b
    def at_x(self,x):
        if not math.isfinite(x) or not 0<=x<=self.x[-1]:raise ValueError("position outside tube")
        i=min(bisect_right(self.x,x)-1,len(self.x)-2)
        return self._partial(i,(x-self.x[i])/(self.x[i+1]-self.x[i]))
    def front(self,t):
        if not math.isfinite(t) or t<0:raise ValueError("invalid time")
        if t>=self.T[-1]:return self.x[-1]
        if t==0:return 0.
        i=bisect_right(self.T,t)-1
        a,b=0.,1.
        for _ in range(45):
            m=(a+b)/2
            if self._partial(i,m)[2]<t:a=m
            else:b=m
        return self.x[i]+(a+b)/2*(self.x[i+1]-self.x[i])
    def flux(self,x):
        I,V,T,r=self.at_x(x)
        if I==0:raise ValueError("initial Washburn singularity; inertia omitted")
        return math.pi*self.fluid.drive/(4*self.fluid.viscosity*r*I)
    def uniform_volume_control(self):
        r=math.sqrt(self.V[-1]/(math.pi*self.x[-1]))
        return Tube((0,self.x[-1]),(r,r),self.fluid)

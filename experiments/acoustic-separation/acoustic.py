"""Dilute Rayleigh spheres in an imposed plane standing pressure wave (SI).
Inviscid scattering + overdamped Stokes drag. No streaming, wall corrections,
multiple scattering, interactions, or nonlinear wave solve.
"""
from dataclasses import dataclass
import math
import numpy as np

@dataclass(frozen=True)
class Medium:
    density: float = 1000.
    sound_speed: float = 1500.
    viscosity: float = .001
    frequency: float = 1e6
    pressure: float = 180e3
    def __post_init__(self):
        if not all(math.isfinite(v) and v>0 for k,v in vars(self).items() if k!="pressure") or not math.isfinite(self.pressure) or self.pressure<0:
            raise ValueError("positive medium constants and nonnegative pressure required")
    @property
    def k(self): return 2*math.pi*self.frequency/self.sound_speed
    @property
    def compressibility(self): return 1/(self.density*self.sound_speed**2)
    @property
    def energy(self): return self.compressibility*self.pressure**2/4

@dataclass(frozen=True)
class Sphere:
    radius: float
    density: float
    compressibility: float
    def __post_init__(self):
        if not all(math.isfinite(v) and v>0 for v in vars(self).values()):
            raise ValueError("positive finite sphere constants required")

def contrast(m, p):
    r=p.density/m.density
    return (1-p.compressibility/m.compressibility)/3+(r-1)/(2*r+1)

def speed(m,p):
    if m.k*p.radius > .1: raise ValueError("outside small-sphere Rayleigh guard")
    return 2*p.radius**2*m.k*m.energy*contrast(m,p)/(3*m.viscosity)

def velocity(x,m,p): return speed(m,p)*np.sin(2*m.k*np.asarray(x))
def potential(x,m,p):
    return 2*math.pi*p.radius**3*m.energy*contrast(m,p)*np.cos(2*m.k*np.asarray(x))

def exact(x,t,m,p):
    """Closed form via tan(kx), with half-period interval identity preserved."""
    if not math.isfinite(t) or t<0: raise ValueError("nonnegative finite t required")
    x=np.asarray(x,dtype=float)
    if not np.isfinite(x).all(): raise ValueError("finite initial positions required")
    if t==0: return x.copy()
    q=m.k*x
    j=np.floor(q/math.pi+.5)
    a=q-j*math.pi
    v=speed(m,p)
    if v == 0: return x.copy()
    # Stable at both infinite and zero time; don't overflow exponent.
    e=2*m.k*v*t
    if e>=0: b=np.arctan2(np.sin(a),np.cos(a)*np.exp(-e))
    else: b=np.arctan2(np.sin(a)*np.exp(e),np.cos(a))
    out=(j*math.pi+b)/m.k
    fixed=np.abs(np.sin(2*q))<1e-14
    return np.where(fixed,x,out)

def integrate(x,t,m,p,n):
    if n<1 or not math.isfinite(t) or t<0: raise ValueError("invalid step count or time")
    h=t/n; x=np.array(x,dtype=float)
    for _ in range(n):
        a=velocity(x,m,p); b=velocity(x+h*a/2,m,p)
        c=velocity(x+h*b/2,m,p); d=velocity(x+h*c,m,p)
        x+=h*(a+2*b+2*c+d)/6
    return x

def fixture():
    m=Medium()
    return m,(Sphere(8e-6,1000,.4*m.compressibility),Sphere(8e-6,1000,1.6*m.compressibility))

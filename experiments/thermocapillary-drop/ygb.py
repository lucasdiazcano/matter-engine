"""Analytic creeping-flow Young–Goldstein–Block spherical-drop model."""
from __future__ import annotations
from dataclasses import dataclass
import math
import numpy as np

@dataclass(frozen=True)
class Drop:
    radius: float = .0005
    viscosity_ext: float = .1
    viscosity_int: float = .1
    conductivity_ext: float = .15
    conductivity_int: float = .15
    thermal_diffusivity: float = 1e-7
    density: float = 1000.
    sigma: float = .025
    sigma_T: float = -1e-4
    gradient: float = 100.
    def __post_init__(self):
        for name in ('radius','viscosity_ext','viscosity_int','conductivity_ext','conductivity_int','thermal_diffusivity','density','sigma'):
            v=getattr(self,name)
            if isinstance(v,bool) or not math.isfinite(v) or v<=0:raise ValueError(name)
        if isinstance(self.sigma_T,bool) or isinstance(self.gradient,bool) or not math.isfinite(self.sigma_T) or not math.isfinite(self.gradient):raise ValueError("thermal data")
    @property
    def speed(self):
        return -2*self.sigma_T*self.gradient*self.radius*self.conductivity_ext/((2*self.viscosity_ext+3*self.viscosity_int)*(2*self.conductivity_ext+self.conductivity_int))
    @property
    def dimensionless(self):
        U=abs(self.speed);r=self.radius
        return dict(Re=self.density*U*r/self.viscosity_ext,Pe=U*r/self.thermal_diffusivity,Ca=self.viscosity_ext*U/self.sigma)

def inner(p):
    """Nondimensional translating frame, lengths R, velocities U. z hot."""
    p=np.asarray(p,dtype=np.float64)
    x,y,z=np.moveaxis(p,-1,0)
    out=np.empty_like(p)
    out[...,0]=1.5*x*z;out[...,1]=1.5*y*z
    out[...,2]=1.5*(1.-2*(x*x+y*y)-z*z)
    return out

def outer(p):
    """Nondimensional translating frame outside the drop. Lab u=outer+ez."""
    p=np.asarray(p,dtype=np.float64);r2=np.sum(p*p,axis=-1);r3=r2**1.5
    if np.any(r2==0):raise ValueError("outside field undefined at origin")
    out=1.5*p*(p[...,2]/(r3*r2))[...,None]
    out[...,2]-=1.+.5/r3
    return out

def streamfunction(p):
    x,y,z=np.moveaxis(np.asarray(p),-1,0)
    rho2=x*x+y*y
    return .75*rho2*(1-rho2-z*z)

def rk4(p,h,velocity=inner):
    a=velocity(p);b=velocity(p+.5*h*a);c=velocity(p+.5*h*b);d=velocity(p+h*c)
    return p+h*(a+2*b+2*c+d)/6

def advect(p,t,steps,velocity=inner):
    if not isinstance(steps,int) or steps<=0 or not math.isfinite(t):raise ValueError("bad integrator input")
    q=np.array(p,dtype=np.float64,copy=True)
    for _ in range(steps):q=rk4(q,t/steps,velocity)
    return q

def concentrations(p):
    """Two unitless initial dye concentrations; passive, no diffusion/source."""
    x,y,z=np.moveaxis(p,-1,0);rho=np.sqrt(x*x+y*y);r2=rho*rho+z*z
    # A lower cyan disk and a displaced warm upper torus; smoothly tapered
    # near the interface to avoid a voxel-dependent abrupt dye cutoff.
    taper=np.clip((1-r2)/.13,0,1);taper=taper*taper*(3-2*taper)
    # Smooth initial pigment sheets with finite spatial detail. The same
    # material coordinates are advected; no frame-wise noise or new dye.
    az=np.arctan2(y,x)
    zblue=-.46-.10*x+.055*np.sin(7*x+3*y)+.021*np.sin(13*y-8*x)
    blue=np.exp(-((z-zblue)/.084)**2-((rho-.24)/.31)**2)
    blue*=.58+.23*np.cos(13*x+4*y)+.16*np.cos(8*y-3*x)
    zgold=.34-.12*y+.065*np.sin(3*az)+.031*np.sin(9*az+4*rho)
    rgold=.57+.045*np.cos(5*az)
    gold=np.exp(-((z-zgold)/.078)**2-((rho-rgold)/.135)**2)*(.75+.22*np.cos(7*az+8*rho))
    return np.stack([blue*taper,gold*taper],axis=-1)

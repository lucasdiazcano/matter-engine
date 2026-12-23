"""3D constant-tensor heat diffusion on a cubic periodic domain (mm, seconds).

Odd grids deliberately avoid ambiguous mixed derivatives at the Nyquist
mode. Exact temporal propagation of the represented Fourier modes;
spatial truncation can cause ringing for nonsmooth input.
"""
from __future__ import annotations
import numpy as np


def tensor(value):
    a=np.asarray(value,dtype=np.float64)
    if a.shape!=(3,3) or not np.isfinite(a).all() or not np.allclose(a,a.T,rtol=0.,atol=1e-13):
        raise ValueError("finite symmetric 3x3 tensor required")
    a=(a+a.T)*.5
    eig=np.linalg.eigvalsh(a)
    if eig[0]<=0:raise ValueError("positive definite tensor required")
    return a


def validate_time(t):
    if isinstance(t,(bool,np.bool_)) or not np.isfinite(t) or t<0:raise ValueError("finite nonnegative time required")
    return float(t)


class PeriodicHeat:
    """Reusable cached spectral generator for arbitrary real initial data."""
    def __init__(self,n,length,diffusivity):
        if type(n) is not int or n<3 or n%2==0 or n>257:raise ValueError("odd grid 3..257 required")
        if isinstance(length,bool) or not np.isfinite(length) or length<=0:raise ValueError("positive domain length required")
        self.n=n;self.length=float(length);self.D=tensor(diffusivity)
        k=2*np.pi*np.fft.fftfreq(n,d=length/n)
        kz=2*np.pi*np.fft.rfftfreq(n,d=length/n)
        x,y,z=k[:,None,None],k[None,:,None],kz[None,None,:]
        d=self.D
        self.rate=d[0,0]*x*x+d[1,1]*y*y+d[2,2]*z*z+2*(d[0,1]*x*y+d[0,2]*x*z+d[1,2]*y*z)
        if not np.isfinite(self.rate).all() or np.min(self.rate)<0:raise ValueError("invalid spectral generator")
        self.rate.setflags(write=False)

    def prepare(self,initial):
        a=np.asarray(initial)
        if a.shape!=(self.n,)*3 or a.dtype.kind not in "fiu" or not np.isfinite(a).all():
            raise ValueError("finite real field matching grid required")
        f=np.fft.rfftn(a.astype(np.float64),axes=(0,1,2))
        f.setflags(write=False)
        return f

    def at(self,initial_spectrum,t):
        t=validate_time(t)
        f=np.asarray(initial_spectrum)
        if f.shape!=self.rate.shape or f.dtype.kind!="c" or not np.isfinite(f).all():
            raise ValueError("invalid initial spectrum")
        return np.fft.irfftn(f*np.exp(-self.rate*t),s=(self.n,)*3,axes=(0,1,2))

    def evolve(self,initial,t):
        return self.at(self.prepare(initial),t)


def covariance(initial_sigma,diffusivity,t):
    if isinstance(initial_sigma,bool) or not np.isfinite(initial_sigma) or initial_sigma<=0:
        raise ValueError("positive initial sigma required")
    return np.eye(3)*float(initial_sigma)**2+2*validate_time(t)*tensor(diffusivity)


def gaussian(points, cov, heat=1.):
    """Infinite-space Gaussian-excess heat density; integral equals heat."""
    C=tensor(cov);p=np.asarray(points,dtype=float)
    if p.ndim==0 or p.shape[-1]!=3 or not np.isfinite(p).all() or not np.isfinite(heat) or heat<=0:
        raise ValueError("finite points and positive heat required")
    L=np.linalg.cholesky(C);u=np.linalg.solve(L,p.reshape(-1,3).T).T
    return (heat/(2*np.pi)**1.5/np.prod(np.diag(L))*np.exp(-.5*np.sum(u*u,axis=1))).reshape(p.shape[:-1])


def demo():
    # A synthetic anisotropic material, not a calibrated named crystal.
    # Fixed rotations about z and y: tilted fastest conduction axis.
    a,b=np.radians([34.,-23.])
    Rz=np.array([[np.cos(a),-np.sin(a),0],[np.sin(a),np.cos(a),0],[0,0,1.]])
    Ry=np.array([[np.cos(b),0,np.sin(b)],[0,1.,0],[-np.sin(b),0,np.cos(b)]])
    R=Rz@Ry
    eigen=np.array([.28,.065,.018])
    D=R@np.diag(eigen)@R.T
    return dict(sigma=.25,heat=1.,length=6.,end=1.2,axes=R,eigen=eigen,anis=D,iso=np.eye(3)*eigen.mean())

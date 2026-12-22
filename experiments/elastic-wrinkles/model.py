"""Reduced periodic plate-on-local-foundation wrinkling model.

Dimensionless, overdamped scalar normal displacement. No in-plane solution,
contact, delamination, substrate continuum, or deep-postbuckling calibration.
"""
from dataclasses import dataclass
import math
import numpy as np


@dataclass(frozen=True)
class Plate:
    n: int = 128
    length: float = 16 * math.pi
    bending: float = 1.
    foundation: float = 1.
    nx: float = 2.5
    ny: float = 2.5
    cubic: float = 8.
    mobility: float = 1.

    def __post_init__(self):
        if type(self.n) is not int or self.n < 16 or self.n > 512 or self.n % 4:
            raise ValueError('n must be a multiple of four in 16..512')
        for name in ('length','bending','foundation','nx','ny','cubic','mobility'):
            val=getattr(self,name)
            if type(val) not in (int,float) or not math.isfinite(val):
                raise ValueError(f'invalid {name}')
        if not (1 <= self.length <= 1000 and 0 < self.bending <= 100 and
                0 < self.foundation <= 100 and 0 <= self.nx <= 100 and
                0 <= self.ny <= 100 and 0 <= self.cubic <= 100 and
                0 < self.mobility <= 100):
            raise ValueError('parameter outside bounded domain')

    @property
    def critical_compression(self):
        return 2*math.sqrt(self.bending*self.foundation)

    @property
    def fastest_radial_wavenumber(self):
        return math.sqrt(max(self.nx,self.ny)/(2*self.bending))

    @property
    def fastest_growth(self):
        return self.mobility*(max(self.nx,self.ny)**2/(4*self.bending)-self.foundation)


class SpectralPlate:
    def __init__(self, p: Plate, dt=.04):
        if type(dt) not in (int,float) or not math.isfinite(dt) or not 0 < dt <= .5:
            raise ValueError('invalid time step')
        self.p,self.dt=p,float(dt)
        m=np.fft.fftfreq(p.n)*p.n
        ky,kx=np.meshgrid(2*np.pi*m/p.length,2*np.pi*m/p.length,indexing='ij')
        self.kx,self.ky=kx,ky
        self.k2=kx*kx+ky*ky
        self.linear=p.mobility*(-p.bending*self.k2**2+p.nx*kx*kx+p.ny*ky*ky-p.foundation)
        # Strict half-Nyquist passband for cubic pseudospectral products.
        # Exact local nonlinear splitting has higher powers; projection plus
        # resolution/time convergence, not exact de-aliasing of the exponential.
        self.keep=(np.abs(m[:,None])<p.n/4)&(np.abs(m[None,:])<p.n/4)
        if self.dt*float(np.max(self.linear))>=math.log(np.finfo(float).max)-1:
            raise ValueError("linear exponential would overflow; reduce time step")
        self.half=np.exp(.5*self.dt*self.linear)
        self.full=self.half**2

    def _validate(self,u):
        u=np.asarray(u)
        if u.shape!=(self.p.n,self.p.n) or u.dtype.kind!='f' or not np.isfinite(u).all():
            raise ValueError('expected finite real field with configured dimensions')
        return u

    def project(self,u):
        return np.fft.ifft2(np.fft.fft2(self._validate(u))*self.keep).real

    def step(self,u):
        """Strang split: exact linear Fourier half-steps, exact cubic local flow."""
        v=np.fft.ifft2(np.fft.fft2(self._validate(u))*self.keep*self.half).real
        v=v/np.sqrt(1+2*self.p.mobility*self.p.cubic*self.dt*v*v)
        v=np.fft.ifft2(np.fft.fft2(v)*self.keep*self.half).real
        if not np.isfinite(v).all():
            raise FloatingPointError('nonfinite update')
        return v

    def step_imex(self,u):
        """First-order comparator: exact linear, forward nonlinear Euler."""
        v=self._validate(u)
        y=v-self.p.mobility*self.p.cubic*self.dt*v**3
        return np.fft.ifft2(np.fft.fft2(y)*self.keep*self.full).real

    def derivatives(self,u):
        f=np.fft.fft2(self._validate(u))
        return (np.fft.ifft2(1j*self.kx*f).real,
                np.fft.ifft2(1j*self.ky*f).real,
                np.fft.ifft2(-self.k2*f).real)

    def energy(self,u):
        p=self.p
        u=self._validate(u)
        ux,uy,lap=self.derivatives(u)
        return float(np.mean(.5*p.bending*lap**2-.5*p.nx*ux**2-.5*p.ny*uy**2
                             +.5*p.foundation*u**2+.25*p.cubic*u**4))

    def spectrum(self,u):
        f=np.fft.fft2(self._validate(u))
        power=np.abs(f)**2
        power[0,0]=0
        k=np.sqrt(self.k2)
        total=float(power.sum())
        if total==0:return {'mean_k':0.,'peak_k':0.,'anisotropy':0.}
        # A=1 means k exclusively x; A=-1 means exclusively y.
        an=np.divide(self.kx**2-self.ky**2,self.k2,out=np.zeros_like(k),where=self.k2>0)
        peak=np.unravel_index(np.argmax(power),power.shape)
        return {'mean_k':float((k*power).sum()/total),'peak_k':float(k[peak]),
                'anisotropy':float((an*power).sum()/total)}

    def initial(self,seed=31,rms=.025):
        """Resolution-invariant band-limited perturbation, same continuous modes.

        Common coefficients are generated from a fixed small spectral lattice
        independent of n, then analytically evaluated on the grid.
        """
        if type(seed) is not int or not 0<=seed<=2**32-1:
            raise ValueError('invalid seed')
        if type(rms) not in (int,float) or not math.isfinite(rms) or not 0<rms<=.2:
            raise ValueError('invalid amplitude')
        r=np.random.default_rng(seed)
        n=self.p.n
        coord=np.arange(n)*2*np.pi/n
        y,x=np.meshgrid(coord,coord,indexing='ij')
        u=np.zeros((n,n))
        # Modes in a narrow annulus: perturbation, not final patterned geometry.
        for iy in range(0,13):
            for ix in range(-12,13):
                if iy==0 and ix<=0:continue
                k=2*np.pi*math.hypot(ix,iy)/self.p.length
                if .5<=k<=1.55:
                    a,b=r.normal(size=2)
                    phase=ix*x+iy*y
                    weight=math.exp(-((k-1.)/.36)**2)
                    u+=weight*(a*np.cos(phase)+b*np.sin(phase))
        u=self.project(u)
        amplitude=float(np.sqrt(np.mean(u*u)))
        if amplitude==0 or not math.isfinite(amplitude):
            raise ValueError("seed band unresolved on this domain/grid; provide authored initial field")
        return u*(rms/amplitude)

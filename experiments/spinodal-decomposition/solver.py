"""Periodic nondimensional Cahn–Hilliard Model B, constant mobility.
u_t = Δ(u³-u-κΔu). No flow, temperature equation or calibrated material.
Trigonometric Galerkin truncation: retain |index| < N/4; cubic alias-free
on the retained band (3K + K < N). ETD2 around conserved mean.
"""
import numpy as np
from scipy.fft import rfftn, irfftn, fftfreq, rfftfreq
from dataclasses import dataclass
import time

@dataclass
class Model:
    n:int=64
    length:float=32.
    kappa:float=1.
    mean:float=0.
    def __post_init__(self):
        if type(self.n) is not int or not 16<=self.n<=128 or self.n%4 or not np.all(np.isfinite([self.length,self.kappa,self.mean])) or self.length<=0 or self.kappa<=0 or abs(self.mean)>=1: raise ValueError("invalid grid/constants")
        i=fftfreq(self.n)*self.n; j=rfftfreq(self.n)*self.n
        x,y,z=np.meshgrid(i,i,j,indexing="ij",sparse=True)
        self.mask=(abs(x)<self.n/4)&(abs(y)<self.n/4)&(abs(z)<self.n/4)
        self.k2=(2*np.pi/self.length)**2*(x*x+y*y+z*z)
        self.linear=self.k2*(1-3*self.mean**2-self.kappa*self.k2)
        self.shape=(self.n,)*3
        self.reverse=(-np.arange(self.n))%self.n
        self.w=np.full(self.n//2+1,2.);self.w[[0,-1]]=1
    def fft(self,u): return rfftn(u,workers=2)*self.mask
    def inv(self,h): return irfftn(h,s=self.shape,workers=2)
    def initial(self,seed=2026,amplitude=.09):
        # Same finite real Fourier polynomial on any grid; deterministic physical initial condition.
        rng=np.random.default_rng(seed)
        limit=round(self.length*5/32)
        if not 1<=limit<self.n/4:raise ValueError("initial spectrum outside retained band")
        idx=np.array([(a,b,c) for a in range(-limit,limit+1) for b in range(-limit,limit+1) for c in range(0,limit+1) if 0<a*a+b*b+c*c<=limit*limit and (c>0 or b>0 or (b==0 and a>0))])
        coeff=rng.normal(size=(len(idx),2))*np.exp(-np.sum(idx*idx,axis=1)[:,None]/(30*(limit/5)**2))
        coeff*=amplitude/np.sqrt(np.sum(coeff**2)/2)
        h=np.zeros((self.n,self.n,self.n//2+1),complex)
        for (a,b,c),(r,s) in zip(idx,coeff):
            v=(r-1j*s)*self.n**3/2
            h[a%self.n,b%self.n,c]=v
            if c==0:h[-a%self.n,-b%self.n,0]=v.conjugate()
        return h*self.mask
    def nonlinear(self,h):
        v=self.inv(h)
        return -self.k2*self.fft(v*v*(v+3*self.mean))
    def coeff(self,dt):
        z=self.linear*dt
        e=np.exp(z);p1=np.ones_like(z);p2=np.full_like(z,.5)
        m=abs(z)>1e-4;p1[m]=np.expm1(z[m])/z[m];p2[m]=(p1[m]-1)/z[m]
        s=z[~m];p1[~m]=1+s/2+s*s/6+s**3/24;p2[~m]=.5+s/6+s*s/24+s**3/120
        return e,dt*p1,dt*p2
    def step(self,h,dt,method="etd2",coeff=None):
        if method=="etd2":
            e,p1,p2=self.coeff(dt) if coeff is None else coeff
            n0=self.nonlinear(h); stage=e*h+p1*n0
            out=stage+p2*(self.nonlinear(stage)-n0)
        elif method=="stabilized":
            # Linear stabilization S=2; first order. Not unconditional energy claim.
            s=2.
            out=(h+dt*(self.nonlinear(h)+(1-3*self.mean**2+s)*self.k2*h))/(1+dt*self.k2*(s+self.kappa*self.k2))
        else: raise ValueError("method")
        out[0,0,0]=h[0,0,0]
        # Enforce exact conjugate symmetry on self-conjugate rFFT plane.
        # Otherwise unstable linear modes amplify floating-point antisymmetric drift.
        plane=out[:,:,0]; plane[:]=.5*(plane+plane[np.ix_(self.reverse,self.reverse)].conj())
        return out*self.mask
    def stats(self,h):
        u=self.inv(h)+self.mean
        power=abs(h)**2*self.w/self.n**6
        variance=power.sum()
        energy=np.mean((u*u-1)**2)/4+self.kappa/2*np.sum(self.k2*power)
        kmean=np.sum(np.sqrt(self.k2)*power)/max(variance,1e-30)
        return dict(mean=float(u.mean()),energy=float(energy),std=float(np.sqrt(variance)),length=float(2*np.pi/max(kmean,1e-30)),minimum=float(u.min()),maximum=float(u.max()),positive=float(np.mean(u>0)))
    def run(self,h,dt,stop,method="etd2",frame_count=60):
        if not np.isfinite(dt) or not np.isfinite(stop) or not 0<dt<=10 or not 0<stop<=1000 or type(frame_count) is not int or not 2<=frame_count<=240:raise ValueError("invalid simulation clock")
        if h.shape!=self.k2.shape or not np.isfinite(h).all():raise ValueError("invalid field")
        targets=np.linspace(0,stop,frame_count); out=[]; stats=[]; t=0.; rejected=0; steps=0; max_rise=0.; ts=time.perf_counter()
        prev=self.stats(h)["energy"]; cs={}
        for target in targets:
            while t<target-1e-10:
                d=min(dt,target-t)
                while True:
                    key=round(d,12)
                    if key not in cs:cs[key]=self.coeff(d)
                    candidate=self.step(h,d,method,cs[key]); e=self.stats(candidate)["energy"]
                    if np.isfinite(e) and e<=prev+1e-12:break
                    rejected+=1;d*=.5
                    if d<1e-6:raise RuntimeError(f"energy gate exhausted t={t} e={e} prev={prev} d={d}")
                max_rise=max(max_rise,e-prev);prev=e;h=candidate;t+=d;steps+=1
            out.append((self.inv(h)+self.mean).astype(np.float32));stats.append(dict(t=float(target),**self.stats(h)))
        return np.asarray(out),stats,dict(seconds=time.perf_counter()-ts,steps=steps,rejected=rejected,max_rise=max_rise)

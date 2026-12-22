"""Rayleigh–Lamb l=2 weak-viscosity mode and exact ellipsoid optics."""
import math
from dataclasses import dataclass
import numpy as np

@dataclass(frozen=True)
class Drop:
    radius: float = 1.8e-3
    rho: float = 1000.
    sigma: float = .072
    mu: float = .001
    amplitude: float = .14
    def __post_init__(self):
        values=(self.radius,self.rho,self.sigma,self.mu,self.amplitude)
        if not all(math.isfinite(v) for v in values) or min(self.radius,self.rho,self.sigma)<=0 or self.mu<0 or not 0<=self.amplitude<=.2:
            raise ValueError("invalid physical parameters")
        if self.oh>=.1:raise ValueError("outside weak-viscosity regime")
    @property
    def oh(self):return self.mu/math.sqrt(self.rho*self.sigma*self.radius)
    @property
    def omega0(self):return math.sqrt(8*self.sigma/(self.rho*self.radius**3))
    @property
    def beta(self):return 5*self.mu/(self.rho*self.radius**2)
    @property
    def omega(self):return math.sqrt(self.omega0**2-self.beta**2)
    def mode(self,t):
        # a(0)=a0, a'(0)=0 via exact solution of weak-viscosity oscillator
        if not math.isfinite(t) or t<0:raise ValueError("time must be nonnegative and finite")
        w,b=self.omega,self.beta
        return self.amplitude*math.exp(-b*t)*(math.cos(w*t)+b/w*math.sin(w*t))
    def axes(self,t):
        a=self.mode(t)
        return np.exp(np.array([-a/2,a,-a/2]))

def norm(v):return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-12)
def dot(a,b):return np.sum(a*b,axis=-1,keepdims=True)
def refract(d,n,eta):
    c=-dot(d,n);k=1-eta*eta*(1-c*c)
    return norm(eta*d+(eta*c-np.sqrt(np.maximum(0,k)))*n), k>=0
def fresnel(c,n1,n2):
    c=np.clip(c,0,1);s2=(n1/n2)**2*(1-c*c);ct=np.sqrt(np.maximum(0,1-s2))
    rs=(n1*c-n2*ct)/np.maximum(1e-9,n1*c+n2*ct)
    rp=(n2*c-n1*ct)/np.maximum(1e-9,n2*c+n1*ct)
    return np.where(s2>=1,1,(rs*rs+rp*rp)*.5)
def boundary(p,d,axes):
    pa=p/axes;da=d/axes
    return -2*dot(pa,da)/np.maximum(dot(da,da),1e-12)
def bg(x,y):
    # lighting environment: controlled dark optical bench and illuminated slit pattern
    gradient=np.exp(-((x-.15)**2+(y+.25)**2)*.48)
    base=np.array([.0035,.008,.017])+gradient[...,None]*np.array([.009,.021,.043])
    lines=np.exp(-((np.mod(x+.3, .65)-.325)/.055)**2)*np.exp(-y*y*.18)
    return base+lines[...,None]*np.array([.04,.12,.22])
def env(d,p):
    # background screen and three broad rectangular studio luminaires; direction dependent
    dz=d[...,2]; coords=p+d*((3-p[...,2:3])/np.maximum(d[...,2:3],.06))
    out=bg(coords[...,0],coords[...,1])*(dz>0)[...,None]+(np.array([.018,.032,.065])+np.maximum(0,d[...,1:2])*np.array([.10,.15,.24]))*(dz<=0)[...,None]
    for dir_,col,wx,wy in [(np.array([-.6,.75,-.4]),[4.4,4.6,4.8],.24,.42),(np.array([.75,.39,-.55]),[3.6,1.9,.75],.16,.32),(np.array([-.15,-.85,-.5]),[.32,1.25,2.8],.27,.13)]:
        axis=norm(dir_);u=norm(np.cross(axis,[0,1,0]));v=norm(np.cross(axis,u))
        e=np.exp(-((dot(d,u)/wx)**4+(dot(d,v)/wy)**4))*np.maximum(0,dot(d,axis))**3
        out+=e*np.array(col)
    return out
def render(axes,size=320,ior=1.333):
    y,x=np.mgrid[:size,:size].astype(np.float32)
    x=(x-(size-1)/2)/(size/2)*1.44;y=((size-1)/2-y)/(size/2)*1.44
    pix=bg(x,y);rad=1-(x/axes[0])**2-(y/axes[1])**2
    inside=rad>0
    p=np.stack([x[inside],y[inside],-axes[2]*np.sqrt(rad[inside])],axis=-1)
    d=np.broadcast_to(np.array([0.,0.,1.]),p.shape)
    n=norm(p/(axes**2));f=fresnel(-dot(d,n),1,ior)
    r=d-2*dot(d,n)*n;reflection=env(r,p)
    din,_=refract(d,n,1/ior)
    chord=boundary(p,din,axes);q=p+din*chord;nn=norm(q/(axes**2))
    dout,ok=refract(din,-nn,ior);f2=fresnel(dot(din,nn),ior,1)
    # account for the first internal reflection including TIR; omitted higher orders disclosed
    dr=din-2*dot(din,nn)*nn;chord2=boundary(q,dr,axes);q2=q+dr*chord2;nn2=norm(q2/(axes**2))
    dout2,ok2=refract(dr,-nn2,ior);f3=fresnel(dot(dr,nn2),ior,1)
    absorb=np.array([.14,.045,.018]);tr=np.exp(-chord*absorb)
    light=f*reflection+(1-f)*tr*((1-f2)*env(dout,q)*ok+f2*np.exp(-chord2*absorb)*(1-f3)*env(dout2,q2)*ok2)
    # simple global photographic exposure; energy computation above linear
    pix[inside]=light
    out=1-np.exp(-1.5*pix)
    srgb=np.where(out<.0031308,12.92*out,1.055*out**(1/2.4)-.055)
    return (np.clip(srgb,0,1)*255+.5).astype(np.uint8)

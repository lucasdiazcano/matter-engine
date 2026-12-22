"""Lossless dielectric thin film spectral witness. Pure numpy, no network."""
import numpy as np
from scipy.ndimage import map_coordinates
from numpy.polynomial.hermite import hermgauss

def cmf(w):
    # Analytic fit to CIE 1931 by Wyman et al. 2013, Eq. 4.
    def g(center,l,r):
        return np.exp(-.5*((w-center)*np.where(w<center,l,r))**2)
    return np.stack([.362*g(442,.0624,.0374)+1.056*g(599.8,.0264,.0323)-.065*g(501.1,.049,.0382),
      .821*g(568.8,.0213,.0247)+.286*g(530.9,.0613,.0322),
      1.217*g(437,.0845,.0278)+.681*g(459,.0385,.0725)],axis=-1)
M=np.array([[3.2404542,-1.5371385,-.4985314],[-.969266,1.8760108,.041556],[.0556434,-.2040259,1.0572252]])
def weights(w):
    # Equal-energy illumination, normalized to white display via diagonal XYZ to D65.
    c=cmf(w); c=c/c.sum(axis=0)*[.95047,1,1.08883]
    return c@M.T

def airy(mu,d,w,nf=1.337,n0=1.,n2=1.):
    """Unpolarized coherent intensity. All thicknesses/wavelengths in nm."""
    mu=np.asarray(mu)[...,None]; d=np.asarray(d)[...,None]; w=np.asarray(w)
    mf=np.sqrt(1-(n0/nf)**2*(1-mu*mu))
    m2=np.sqrt(1-(n0/n2)**2*(1-mu*mu))
    rs0=(n0*mu-nf*mf)/(n0*mu+nf*mf); rs1=(nf*mf-n2*m2)/(nf*mf+n2*m2)
    rp0=(nf*mu-n0*mf)/(nf*mu+n0*mf); rp1=(n2*mf-nf*m2)/(n2*mf+nf*m2)
    c=np.cos(4*np.pi*nf*mf*d/w)
    def refl(a,b):
        ab=a*b; return (a*a+b*b+2*ab*c)/np.maximum(1+ab*ab+2*ab*c,1e-30)
    return .5*(refl(rs0,rs1)+refl(rp0,rp1))

def spectral(mu,d,step=2,sigma=0):
    w=np.arange(380,781,step,dtype=float); W=weights(w)
    if not sigma: return airy(mu,d,w)@W
    # Thickness distribution averaged as incoherent spatial footprint, not roughness model.
    nodes,ws=hermgauss(9)
    return sum(a*(airy(mu,np.maximum(0,d+np.sqrt(2)*sigma*x),w)@W) for x,a in zip(nodes,ws))/np.sqrt(np.pi)

def lut(sigma=0,nt=641,nm=193,power=1.5):
    d=(1600*np.linspace(0,1,nt)**power)[None,:]; mu=(.001+.999*np.linspace(0,1,nm)**power)[:,None]
    # bounded memory, rows
    return np.concatenate([spectral(mu[i:i+4],d,.25 if mu[i,0]<.06 else 1,sigma) for i in range(0,nm,4)],axis=0).astype('float32')

def lookup(table,mu,d,power=1.5):
    coords=np.array([((np.clip(mu,.001,1)-.001)/.999)**(1/power)*(table.shape[0]-1),(np.clip(d,0,1600)/1600)**(1/power)*(table.shape[1]-1)])
    return np.stack([map_coordinates(table[...,i],coords,order=1,mode='nearest') for i in range(3)],axis=-1)

def rgb3(mu,d):
    return airy(mu,d,np.array([610.,550.,460.]))

"""Bounded 3D finite-volume passive scalar transport driven by resolved velocity.
Face projection matches the discrete backward divergence and forward gradient.
No scalar clipping, renormalization or material noise added each step.
"""
import numpy as np
from scipy import fft
def faces(u):
    n=u.shape[1]; dx=2*np.pi/n
    f=np.stack([.5*(u[i]+np.roll(u[i],-1,axis=i)) for i in range(3)])
    div=sum((f[i]-np.roll(f[i],1,axis=i))/dx for i in range(3))
    k=fft.fftfreq(n)*n; kz=fft.rfftfreq(n)*n
    lap=-4/dx**2*(np.sin(np.pi*k[:,None,None]/n)**2+np.sin(np.pi*k[None,:,None]/n)**2+np.sin(np.pi*kz[None,None,:]/n)**2)
    a=fft.rfftn(div); p=fft.irfftn(np.divide(a,lap,out=np.zeros_like(a),where=lap!=0),s=div.shape,axes=(0,1,2))
    return np.stack([f[i]-(np.roll(p,-1,axis=i)-p)/dx for i in range(3)])
def divergence(f):
    dx=2*np.pi/f.shape[1]
    return sum((f[i]-np.roll(f[i],1,axis=i))/dx for i in range(3))
def mc(a,b): return np.where(a*b>0,np.sign(a)*np.minimum(np.minimum(2*abs(a),2*abs(b)),.5*abs(a+b)),0.)
def rhs(q,f,diff,limited):
    dx=2*np.pi/f.shape[1]; result=np.zeros_like(q)
    for i in range(3):
        axis=i+1; right=np.roll(q,-1,axis=axis); left=np.roll(q,1,axis=axis)
        slope=mc(q-left,right-q) if limited else np.zeros_like(q)
        flux=np.maximum(f[i],0)*(q+.5*slope)+np.minimum(f[i],0)*(right-.5*np.roll(slope,-1,axis=axis))-diff*(right-q)/dx
        result-=(flux-np.roll(flux,1,axis=axis))/dx
    return result
def step(q,f,dt,diff,limited=True):
    dx=2*np.pi/f.shape[1]
    out=sum(np.maximum(f[i],0)+np.maximum(-np.roll(f[i],1,axis=i),0) for i in range(3))
    bound=2*out.max()/dx+6*diff/dx**2
    count=max(1,int(np.ceil(dt*bound/.88)))
    h=dt/count
    for _ in range(count):
        a=q+h*rhs(q,f,diff,limited)
        q=.5*(q+a+h*rhs(a,f,diff,limited))
    return q

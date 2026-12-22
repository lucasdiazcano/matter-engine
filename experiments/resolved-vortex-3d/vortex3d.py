"""Periodic 3-D incompressible Navier-Stokes, rotational form, RK4.
Nondimensional Taylor-Green witness (not high-Re DNS certification).
"""
import numpy as np
from scipy import fft
class Vortex:
    def __init__(self,n=48,nu=.01,workers=2):
        self.n,self.nu,self.workers=n,nu,workers
        k=fft.fftfreq(n)*n; z=fft.rfftfreq(n)*n
        self.k=np.array(np.broadcast_arrays(k[:,None,None],k[None,:,None],z[None,None,:]))
        self.k2=np.sum(self.k**2,axis=0)
        self.inv=np.divide(1,self.k2,out=np.zeros_like(self.k2),where=self.k2>0)
        self.mask=np.max(abs(self.k),axis=0)<n/3
        x,y,z=np.meshgrid(*(np.arange(n)*2*np.pi/n,)*3,indexing='ij')
        self.u=self.forward(np.array([np.sin(x)*np.cos(y)*np.cos(z),-np.cos(x)*np.sin(y)*np.cos(z),np.zeros_like(x)]))
    def forward(self,u): return fft.rfftn(u,axes=(-3,-2,-1),workers=self.workers)
    def inverse(self,u): return fft.irfftn(u,s=(self.n,)*3,axes=(-3,-2,-1),workers=self.workers)
    @staticmethod
    def cross(a,b): return np.cross(a,b,axisa=0,axisb=0,axisc=0)
    def project(self,u):
        return (u-self.k*np.sum(self.k*u,axis=0)*self.inv)*self.mask
    def curl(self,u): return 1j*self.cross(self.k,u)
    def rhs(self,u):
        velocity=self.inverse(u); omega=self.inverse(self.curl(u))
        return self.project(self.forward(self.cross(velocity,omega)))-self.nu*self.k2*u
    def step(self,dt):
        a=self.u; k1=self.rhs(a); k2=self.rhs(a+dt*k1/2); k3=self.rhs(a+dt*k2/2); k4=self.rhs(a+dt*k3)
        self.u=self.project(a+dt/6*(k1+2*k2+2*k3+k4))
    def stats(self):
        u=self.inverse(self.u); w=self.inverse(self.curl(self.u))
        energy=.5*np.mean(np.sum(u*u,axis=0)); enstrophy=.5*np.mean(np.sum(w*w,axis=0))
        stretching=0.
        for i in range(3):
            derivative=self.inverse(1j*self.k[i]*self.u)
            stretching+=np.mean(w[i]*np.sum(w*derivative,axis=0))
        return dict(energy=float(energy),enstrophy=float(enstrophy),dissipation=float(2*self.nu*enstrophy),stretching=float(stretching),divergence=float(np.max(np.abs(self.inverse(1j*np.sum(self.k*self.u,axis=0)[None])))),uz_rms=float(np.sqrt(np.mean(u[2]**2))),max_vorticity=float(np.max(np.linalg.norm(w,axis=0))))

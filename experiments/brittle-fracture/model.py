"""Dimensionless triangular central-force spring lattice, mode-I opening.
A reduced discrete material, not a calibrated glass constitutive solver.
"""
from __future__ import annotations
import numpy as np
from dataclasses import dataclass

@dataclass(frozen=True)
class Config:
    nx: int = 84
    ny: int = 48
    seed: int = 32
    stiffness: float = 1.
    mass: float = 1.
    critical_stretch: float = .065
    disorder: float = .05
    damping: float = .10
    dt: float = .02
    duration: float = 240.
    ramp_duration: float = 120.
    opening: float = 1.5
    notch_fraction: float = .22
    frames: int = 144
    slip_grips: bool = True

def lattice(c):
    ny,nx=c.ny,c.nx
    if nx<6 or ny<6 or ny%2: raise ValueError("even ny >=6 and nx >=6 required")
    y,x=np.indices((ny,nx)); p=np.column_stack(((x+.5*(y%2)).ravel(),(y*np.sqrt(3)/2).ravel()))
    idx=np.arange(nx*ny).reshape(ny,nx)
    e=np.concatenate([np.column_stack((idx[:,:-1].ravel(),idx[:,1:].ravel())), np.column_stack((idx[:-1,:].ravel(),idx[1:,:].ravel())), np.column_stack((idx[:-1:2,1:].ravel(),idx[1::2,:-1].ravel())), np.column_stack((idx[1:-1:2,:-1].ravel(),idx[2::2,1:].ravel()))])
    e=np.sort(e,axis=1)
    assert np.allclose(np.linalg.norm(p[e[:,1]]-p[e[:,0]],axis=1),1)
    # two triangles per cell, parity-dependent diagonal
    a,b,d,f=idx[:-1,:-1],idx[:-1,1:],idx[1:,:-1],idx[1:,1:]
    even=np.arange(ny-1)%2==0
    tris=np.concatenate([np.column_stack((a[even].ravel(),b[even].ravel(),d[even].ravel())),np.column_stack((b[even].ravel(),f[even].ravel(),d[even].ravel())),np.column_stack((a[~even].ravel(),b[~even].ravel(),f[~even].ravel())),np.column_stack((a[~even].ravel(),f[~even].ravel(),d[~even].ravel()))])
    p -= (p.min(0)+p.max(0))/2
    return p,e,tris

def spring_state(pos,edges,live,stiffness=1.):
    # Pair forces from U = k/2 sum_alive (length - 1)^2.
    i,j=edges.T; n=len(pos); de=pos[j]-pos[i]
    length=np.linalg.norm(de,axis=1); direction=de/np.maximum(length[:,None],1e-12)
    extension=length-1
    pair=direction*(stiffness*extension*live)[:,None]
    f=np.stack([np.bincount(i,weights=pair[:,k],minlength=n)-np.bincount(j,weights=pair[:,k],minlength=n) for k in range(2)],axis=1)
    return extension,f

def run(c:Config):
    values=[c.dt,c.stiffness,c.mass,c.critical_stretch,c.disorder,c.damping,c.opening,c.duration,c.ramp_duration,c.notch_fraction]
    if not all(np.isfinite(values)) or c.stiffness<=0 or c.mass<=0 or not 0<=c.notch_fraction<1:raise ValueError("nonphysical configuration")
    if not (0<c.dt*np.sqrt(c.stiffness/c.mass)<.25 and c.frames>=2 and c.duration>0 and c.ramp_duration>0 and 0<=c.disorder<1 and c.critical_stretch>0 and c.damping>=0 and c.opening>=0): raise ValueError("invalid or unstable configuration")
    p,e,tri=lattice(c); i,j=e.T; n=len(p)
    bottom=np.arange(c.nx); top=np.arange(n-c.nx,n); fixed=np.r_[bottom,top]; free=np.ones((n,2),bool);free[fixed,1]=False
    if not c.slip_grips: free[fixed,0]=False
    cross=(p[i,1]*p[j,1]<0)
    xmid=(p[i,0]+p[j,0])/2
    live=~(cross & (xmid < p[:,0].min()+c.notch_fraction*np.ptp(p[:,0])))
    original=live.copy(); pos=p.copy(); v=np.zeros_like(p)
    threshold=c.critical_stretch*(1+c.disorder*np.random.default_rng(c.seed).uniform(-1,1,len(e)))
    def evaluate(pos,v,live):
        return spring_state(pos,e,live,c.stiffness)
    t=0.; diss=0.; removed=0.; work=0.; rupture_step=np.full(len(e),-1,np.int32);rupture_step[~live]=0; rupture_stretch=np.zeros(len(e)); steps=round(c.duration/c.dt);
    if steps<c.frames-1: raise ValueError("more snapshots than simulated steps")
    select=np.round(np.linspace(0,steps,c.frames)).astype(int); frames=[]; masks=[]; energies=[]; times=[]; tips=[]
    def sample(step):
        ext,f=evaluate(pos,v,live); elastic=.5*c.stiffness*np.sum(ext[live]**2); kinetic=.5*c.mass*np.sum(v[free]**2)
        frames.append(pos.copy());masks.append(live.copy());energies.append([elastic,kinetic,diss,removed,work,int(np.count_nonzero(original&~live)),float(np.max(np.abs(f.sum(0))))]);times.append(step*c.dt);tips.append(float(np.max(xmid[~live])))
    sample(0); next_frame=1
    for step in range(1,steps+1):
        t=step*c.dt; u=min(t/c.ramp_duration,1); amount=c.opening*(u*u*(3-2*u))*.5
        ext,f=evaluate(pos,v,live)
        v[free]=(v[free]+c.dt*f[free]/c.mass)/(1+c.dt*c.damping/c.mass)
        diss+=c.dt*c.damping*np.sum(v[free]**2)
        pos[free]+=c.dt*v[free]
        old=pos[fixed,1].copy(); pos[bottom,1]=p[bottom,1]-amount;pos[top,1]=p[top,1]+amount
        # Integrate approximate external work by trapezoidal reaction at moving boundaries.
        ext2,f2=evaluate(pos,v,live)
        work-=float(np.dot((f[fixed,1]+f2[fixed,1])*.5,pos[fixed,1]-old))
        broken=live & (ext2>threshold)
        removed+=.5*c.stiffness*np.sum(ext2[broken]**2)
        rupture_step[broken]=step
        rupture_stretch[broken]=ext2[broken]
        live[broken]=False
        if next_frame<len(select) and step==select[next_frame]: sample(step);next_frame+=1
    return dict(rest=p,edges=e,tri=tri,positions=np.array(frames),alive=np.array(masks),time=np.array(times),ledger=np.array(energies),tip=np.array(tips),threshold=threshold,initial_alive=original,rupture_step=rupture_step,rupture_stretch=rupture_stretch)

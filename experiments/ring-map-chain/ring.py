"""Localized periodic vortex-ring experiment using the prior NS solver.

The vorticity is an axisymmetric Gaussian-core ring with small radius,
and the passive dye has independent material detail. Nondimensional,
viscous, periodic, not an exact steady ring or turbulent DNS.
"""
from __future__ import annotations
import numpy as np
from scipy.ndimage import map_coordinates, spline_filter
from pathlib import Path
import sys
# Reuse the exact existing private laboratory solvers.
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"resolved-vortex-3d"))
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"advected-billow"))
from vortex3d import Vortex
from tracer3d import faces, step as fv_step, divergence
from flowmap import noise, worley, render
from PIL import Image,ImageDraw
import time,json

L=2*np.pi

def grid(n):
    r=np.arange(n,dtype=np.float32)*np.float32(L/n)
    return np.array(np.meshgrid(r,r,r,indexing='ij'),dtype=np.float32)

def initial_velocity(n=48,nu=.008):
    v=Vortex(n,nu,workers=2)
    x,y,z=grid(n)-np.float32(np.pi)
    y=y+.9
    r=np.sqrt(x*x+z*z)
    # Smooth core; r times azimuthal vector makes the axis nonsingular.
    g=np.exp(-((r-.92)**2+y*y)/.34**2)
    omega=np.array([z*g,np.zeros_like(g),-x*g],np.float64)
    om=v.project(v.forward(omega))
    v.u=v.project(1j*v.cross(v.k,om)*v.inv)
    u=v.inverse(v.u)
    v.u*=1.25/np.max(np.linalg.norm(u,axis=0))
    return v

def initial_dye(n):
    x,y,z=grid(n)-np.float32(np.pi)
    r=np.sqrt(x*x+z*z);y=y+.9
    phi=np.arctan2(z,x);a=np.arctan2(y,r-.92)
    f=noise(n,319);w=worley(n,92);f2=noise(n,703)
    # Fine density pre-seeded once; texture is illustrative, not velocity.
    radius=.94+.055*np.sin(5*phi+.4)+.05*np.cos(7*phi-1.8*a)
    core=np.sqrt(((r-radius)/.42)**2+(y/.38)**2)
    edge=core+.33*(.45-w)+.20*(.5-f)
    shell=np.clip((1.08-edge)/.32,0,1)
    shell=shell*shell*(3-2*shell)
    q=shell*(.28+.74*w+.5*f+.15*f2)
    # A second trailing skirt, still within same advected initial state.
    tail=np.exp(-((r-.68)/.35)**2-((y+.36)/.42)**2)*.25*(.2+.8*w)
    tail*=np.clip(1.2-abs(y),0,1)*np.clip((1.4-r)*3,0,1)
    q+=tail
    blend=.5+.5*np.tanh((x+.18*np.sin(4*z+2*y)+.18*np.sin(3*phi))/.20)
    return np.array([q*(1-blend),q*blend],np.float32)

def prefilter(u):
    return np.array([spline_filter(c,order=3,mode='grid-wrap',output=np.float32) for c in u])

def sample(u,x,order=3,prefiltered=True):
    n=u.shape[-1]
    return np.array([map_coordinates(c,x*(n/L),order=order,mode='grid-wrap',prefilter=not prefiltered)
                     for c in u],dtype=np.float32)

def depart(co0,co1,where,dt):
    w=sample(co1,where)
    mid=where-.5*dt*w
    return where-dt*sample(.5*(co0+co1),mid)

def jacobian(disp,points=None):
    n=disp.shape[-1]
    # periodic derivative of unwrapped displacement; independent central difference
    J=np.empty((3,3,n,n,n),np.float32)
    for i in range(3):
        for j in range(3):
            J[i,j]=(np.roll(disp[i],-1,j)-np.roll(disp[i],1,j))/(2*L/n)+(i==j)
    a,b,c=J
    det=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
    return det

def backmap(coeff,k,anchor,base,x,dt):
    p=x.copy()
    for j in range(k,anchor,-1):
        p=depart(coeff[j-1],coeff[j],p,dt)
    if anchor:
        p+=sample(prefilter(base),p)
    return p-x

def reconstruct(q,disp,x):
    # map sampling once, then linear positive density reconstruction once.
    coord=x+sample(prefilter(disp),x)
    return sample(q,coord,order=1,prefiltered=True)

def coarse_to_fine(q,x):
    return sample(q,x,order=1,prefiltered=True)

def diagnostic(q,mass):
    # finite-difference gradient energy, no clipping of scalar values.
    n=q.shape[-1]
    return {'mass_error':((q.mean(axis=(1,2,3),dtype=np.float64)-mass)/mass).tolist(),
            'min':float(q.min()),'variance':float(q.var(axis=(1,2,3)).sum()),
            'gradient_energy':float(sum(np.mean(((np.roll(q,-1,axis=i)-q)/(L/n))**2) for i in (1,2,3))),
            'center_y':float(np.sum((q.sum(axis=0))*np.arange(n)[None,:,None]*L/n)/q.sum()-np.pi)}

def camera(q,angle=24,view=128):
    # Orthographic, same fixed camera for all variants, no following center.
    # render() expects [ray depth, up, right], old shape code in different axes.
    xx=np.linspace(-2.0,2.0,view,dtype=np.float32)
    yy=np.linspace(-2.3,2.0,view,dtype=np.float32)
    zz=np.linspace(-2.2,2.2,view,dtype=np.float32)
    Z,Y,X=np.meshgrid(zz,yy,xx,indexing='ij')
    a=np.deg2rad(angle)
    x=X+np.pi
    y=Y*np.cos(a)-Z*np.sin(a)+np.pi
    z=Y*np.sin(a)+Z*np.cos(a)+np.pi
    a,b=sample(q,np.array([x,y,z]),order=1,prefiltered=True)
    # Taper outside camera cube, avoid artificial body cutting through boundary.
    return render(a,b,'sculpt').resize((500,500),Image.Resampling.LANCZOS)

def run(n=48,fine=96,m=56,dt=.04,steps=60,output_every=3,block=9):
    out=Path('renders');out.mkdir(exist_ok=True)
    now=time.perf_counter();v=initial_velocity(n);coeff=[]
    diagnostics=[];energy=[];u0=v.inverse(v.u)
    # Coarse FV and fine candidates originate in the same initial field.
    Q=initial_dye(fine); mass=Q.mean(axis=(1,2,3),dtype=np.float64)
    coarse=Q.reshape(2,n,fine//n,n,fine//n,n,fine//n).mean(axis=(2,4,6)).astype(np.float64)
    fine_sl=Q.copy();xf=grid(fine);xm=grid(m);base=np.zeros_like(xm);anchor=0;f_prev=faces(u0)
    coeff.append(prefilter(u0))
    for k in range(steps+1):
        if k:
            v.step(dt);u=v.inverse(v.u);co=prefilter(u);coeff.append(co)
            f=faces(u)
            coarse=fv_step(coarse,.5*(f_prev+f),dt,0.,True)
            f_prev=f
            # True repeated fine-grid advection using the same midpoint integrator.
            p=depart(coeff[k-1],co,xf,dt)
            fine_sl=sample(fine_sl,p,order=1,prefiltered=True)
        if k%output_every:continue
        d=backmap(coeff,k,anchor,base,xm,dt) if k else base
        if k-anchor>=block:
            base=d;anchor=k
        jac=jacobian(d)
        mapped=reconstruct(Q,d,xf)
        # Both coarse and fine SL fields are sampled at identical display frame.
        cq=coarse_to_fine(coarse,xf)
        stats={'step':k,'time':k*dt,'coarse_fv':diagnostic(cq,mass),'fine_sl':diagnostic(fine_sl,mass),'backmap':diagnostic(mapped,mass),
               'coarse_conserved_mass_error':((coarse.mean(axis=(1,2,3))-mass)/mass).tolist(),
               'map_det_min':float(jac.min()),'map_det_rms':float(np.sqrt(np.mean((jac-1)**2))),
               'fold_fraction':float(np.mean(jac<=0)),'velocity':v.stats()}
        diagnostics.append(stats)
        if k==0 or k%15==0:
            print(k,stats['fine_sl']['mass_error'],stats['backmap']['mass_error'],stats['map_det_min'],stats['backmap']['center_y'],flush=True)
        panels=[camera(q) for q in (cq,fine_sl,mapped)]
        image=Image.new('RGB',(1500,520),(4,8,15));draw=ImageDraw.Draw(image)
        for j,p in enumerate(panels):
            image.paste(p,(500*j,20))
            draw.text((500*j+12,4),('Coarse conservative FV','Fine repeated interpolation','Fine material backmap')[j],fill=(230,235,243))
        image.save(out/f'{k//output_every:03d}.png')
    # Direct trajectories for independent sampled map error (not exact physics).
    rng=np.random.default_rng(193);pts=rng.uniform(0,L,size=(3,8000)).astype(np.float32)
    pp=pts.copy()
    for j in range(steps,0,-1):pp=depart(coeff[j-1],coeff[j],pp,dt)
    md=sample(prefilter(d),pts)
    err=np.linalg.norm((pts+md)-pp,axis=0)
    result={'n':n,'fine':fine,'map_n':m,'dt':dt,'steps':steps,'elapsed_s':time.perf_counter()-now,
            'direct_characteristic_error_rms':float(np.sqrt(np.mean(err**2))),
            'direct_characteristic_error_p99':float(np.quantile(err,.99)),
            'frames':diagnostics}
    Path('ring-metrics.json').write_text(json.dumps(result,indent=2))
    print('DONE',result['elapsed_s'],result['direct_characteristic_error_rms'],flush=True)
if __name__=='__main__':run()

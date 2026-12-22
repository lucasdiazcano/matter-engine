"""Reduced diffusion/eigenstrain beam, not a coupled finite-strain gel solver.

Dimensionless reference thickness z in [0,1], Fourier clock tau=D*t/h².
One side wet: no flux at z=0; both sides wet: c(0)=1. c(1)=1.
The free beam minimizes small elastic axial strain energy for solved c(z).
"""
from __future__ import annotations
import argparse,json,time
from pathlib import Path
import numpy as np
from scipy.linalg import solve_banded

def validate(n,dt,times,boundary):
    if type(n) is not int or not 4<=n<=2048 or not np.isfinite(dt) or dt<=0:
        raise ValueError("finite bounded spatial and temporal resolution required")
    if boundary not in ("one","both"):
        raise ValueError("boundary must be one or both")
    times=np.asarray(times,dtype=np.float64)
    if (times.ndim!=1 or not 1<=len(times)<=2000 or not np.isfinite(times).all() or
        times[0]!=0 or np.any(np.diff(times)<=0) or times[-1]>10 or times[-1]/dt>2e6):
        raise ValueError("ordered bounded clock starting at zero required")
    return times

def operator(n,boundary):
    dx=1/n;diag=np.full(n,-2.)
    diag[0]=-1 if boundary=="one" else -3
    diag[-1]=-3
    b=np.zeros(n);b[-1]=2
    if boundary=="both":b[0]=2
    return diag/dx**2,b/dx**2,1/dx**2

def flux(c,boundary):
    n=len(c)
    return 2*n*((1-c[-1])+(1-c[0] if boundary=="both" else 0))

def integrate(n,dt,times,boundary,method="be",initial=None):
    times=validate(n,dt,times,boundary)
    if method not in ("be","cn","rannacher"):
        raise ValueError("unknown integrator")
    c=np.zeros(n) if initial is None else np.array(initial,dtype=np.float64,copy=True)
    if c.shape!=(n,) or not np.isfinite(c).all() or c.min()<0 or c.max()>1:
        raise ValueError("invalid initial solvent fraction")
    diag,b,off=operator(n,boundary);c0=c.mean();mass=0.;steps=0;max_res=0.;min_c=c.min();max_c=c.max();max_reverse=0.
    states=[c.copy()];ledger=[0.];t0=time.perf_counter()
    def step(c,h,theta):
        rhs=c+(1-theta)*h*diag*c+h*b
        rhs[1:]+=(1-theta)*h*off*c[:-1];rhs[:-1]+=(1-theta)*h*off*c[1:]
        band=np.zeros((3,n));band[1]=1-theta*h*diag;band[0,1:]=-theta*h*off;band[2,:-1]=-theta*h*off
        new=solve_banded((1,1),band,rhs,overwrite_ab=True,overwrite_b=True,check_finite=False)
        return new,h*((1-theta)*flux(c,boundary)+theta*flux(new,boundary))
    for a,z in zip(times,times[1:]):
        m=int(np.ceil((z-a)/dt));h=(z-a)/m
        for i in range(m):
            startup=(method=="rannacher" and steps==0)
            substeps=[(h/2,1.),(h/2,1.)] if startup else [(h,1. if method=="be" else .5)]
            for dh,theta in substeps:
                oldmean=c.mean()
                c,added=step(c,dh,theta);steps+=1;mass+=added
                max_reverse=max(max_reverse,oldmean-c.mean())
                max_res=max(max_res,abs(c.mean()-c0-mass));min_c=min(min_c,c.min());max_c=max(max_c,c.max())
        states.append(c.copy());ledger.append(mass)
    return np.array(states),dict(steps=steps,wall_s=time.perf_counter()-t0,mass_residual=max_res,
                                min_c=float(min_c),max_c=float(max_c),max_reverse_mean=float(max_reverse),ledger=ledger)

def analytic(n,t,boundary,terms=4096):
    """Exact series cell averages of initially dry slab; t>0."""
    if t==0:return np.zeros(n)
    edges=np.linspace(0,1,n+1);j=np.arange(terms,dtype=np.float64)
    if boundary=="one":
        k=(j+.5)*np.pi;coefficient=2*(-1.)**j/k
        # Average of cos(k*z) over each control volume.
        basis=np.diff(np.sin(k[:,None]*edges),axis=1)*n/k[:,None]
    elif boundary=="both":
        k=(2*j+1)*np.pi;coefficient=4/k
        basis=-np.diff(np.cos(k[:,None]*edges),axis=1)*n/k[:,None]
    else:raise ValueError("unknown boundary")
    return 1-(coefficient*np.exp(-k*k*t))@basis

def spectral_profile(n,t,boundary,tail_log=36.):
    """Selected exact-modal solution and analytical first/second moments.

    tail_log controls the exponential cutoff, not an empirical shape fit.
    At t=0 impose the dry bulk initial condition exactly.
    """
    if type(n) is not int or not 4<=n<=2048 or not np.isfinite(t) or t<0 or t>10 or boundary not in ("one","both") or not 12<=tail_log<=64:
        raise ValueError("invalid spectral inputs")
    if t==0:return np.zeros(n),0.,0.,0.,0
    count=max(32,int(np.ceil(np.sqrt(tail_log/t)/np.pi))+8)
    if count>16384:raise ValueError("requested time below bounded series support")
    j=np.arange(count,dtype=float)
    if boundary=="one":
        k=(j+.5)*np.pi;coef=2*(-1.)**j/k
        e=np.exp(-k*k*t);wmean=np.sum(2*e/k**2)
        wmoment=np.sum(e*(1/k**2-2*(-1.)**j/k**3))
    else:
        k=(2*j+1)*np.pi;coef=4/k
        e=np.exp(-k*k*t);wmean=np.sum(8*e/k**2);wmoment=0.
    mean=1-wmean;moment=-wmoment;c2=1-2*wmean+.5*np.sum((coef*e)**2)
    c=analytic(n,t,boundary,count)
    if np.min(c)<-2e-12 or np.max(c)>1+2e-12:
        raise ValueError("modal concentration outside bounds")
    return np.clip(c,0,1),float(mean),float(moment),float(c2),count


def exact_mechanics(times,boundary,beta=.12,length=22.,n=128):
    profiles=[];means=[];moments=[];squares=[];terms=[]
    for t in times:
        c,m,mo,c2,count=spectral_profile(n,float(t),boundary)
        profiles.append(c);means.append(m);moments.append(mo);squares.append(c2);terms.append(count)
    avg=np.array(means);mo=np.array(moments);eps=beta*avg;kappa=12*beta*mo
    energy=.5*(beta**2*np.array(squares)-eps**2-kappa*kappa/12)
    jac=1+eps-abs(kappa)/2
    if np.any(jac<=0) or np.any(abs(kappa)*length>=2*np.pi-.1) or np.any(energy<-1e-12):
        raise ValueError("invalid modal mechanical geometry")
    return np.array(profiles),dict(stretch=1+eps,kappa=kappa,spatial_curvature=kappa/(1+eps),energy=energy,
         mean=avg,force=eps-beta*avg,moment=kappa/12-beta*mo,min_jacobian=jac,tip_angle=kappa*length),terms


def mechanical(states,beta=.12,length=22.):
    """Minimize integral (eps0+k*z-beta*c)^2 dz at each snapshot."""
    c=np.atleast_2d(np.asarray(states,dtype=np.float64))
    if not np.isfinite(c).all() or c.min()<-1e-9 or c.max()>1+1e-9 or not 0<beta<=.2 or not 0<length<=40:
        raise ValueError("reduced beam assumptions exceeded")
    n=c.shape[1];z=(np.arange(n)+.5)/n-.5;avg=c.mean(axis=1)
    eps=beta*avg;kappa=12*beta*(c@z)/n
    force=eps-beta*avg;moment=kappa/12-beta*(c@z)/n
    energy=.5*(beta**2*(c*c).mean(axis=1)-eps**2-kappa*kappa/12)
    jacobian=1+eps-abs(kappa)/2
    # eta is reference curvature (rotation per reference length), not
    # spatial curvature kappa/(1+eps). Enforce simple non-self-contact arc.
    if np.any(jacobian<=0) or np.any(abs(kappa)*length>=2*np.pi-.1) or np.any(energy<-1e-12):
        raise ValueError("folded/self-intersecting reduced beam")
    return dict(stretch=1+eps,kappa=kappa,spatial_curvature=kappa/(1+eps),energy=energy,
                mean=avg,force=force,moment=moment,min_jacobian=jacobian,tip_angle=kappa*length)

def map_point(s,y,z,stretch,kappa):
    theta=kappa*s
    x=stretch*s*np.sinc(theta/np.pi)
    # (cos(theta)-1)/kappa = -2 sin²(theta/2)/kappa, stable at zero.
    vertical=-stretch*s*np.sin(theta/2)*np.sinc(theta/(2*np.pi))
    return np.stack((x+z*np.sin(theta),np.broadcast_to(y,np.shape(theta)),vertical+z*np.cos(theta)),axis=-1)

def main():
    p=argparse.ArgumentParser();p.add_argument("output",type=Path);args=p.parse_args()
    out=args.output;out.mkdir(parents=True,exist_ok=True)
    checks=np.array([0.,.002,.01,.03,.1,.3,.8,1.5,2.4])
    rows=[]
    for bc in ("one","both"):
        for n in (32,64,128):
            ref=np.array([analytic(n,t,bc,terms=512) for t in checks])
            for method,dt in (("be",.00025),("cn",.003),("rannacher",.003),("rannacher",.00075)):
                s,metrics=integrate(n,dt,checks,bc,method)
                rows.append(dict(boundary=bc,n=n,method=method,dt_max=dt,
                                 max_cell_error=float(abs(s-ref).max()),max_mean_error=float(abs(s.mean(1)-ref.mean(1)).max()),
                                 **{k:v for k,v in metrics.items() if k!="ledger"}))
    (out/'convergence.json').write_text(json.dumps(rows,indent=2)+'\n')
    # Same time warp in both controlled cases: reveal onset near tau=0,
    # then show relaxation. Labels expose actual Fourier clock.
    times=2.4*(np.arange(144)/143.)**3
    data=dict(n=128,length=22.,width=5.,beta=.12,times=times.tolist(),cases={})
    for bc in ("one","both"):
        fv,metrics=integrate(128,.00075,times,bc,"rannacher")
        assert metrics["min_c"]>=-1e-10 and metrics["max_c"]<=1+1e-10 and metrics["max_reverse_mean"]<1e-10
        # The earliest display sample resolved a thinner boundary layer than
        # a 128-cell finite-volume grid. Use the exact spectral solution here.
        # Keep the numerical integrator and record its failure transparently.
        s,mech,terms=exact_mechanics(times,bc)
        cell_error=float(abs(fv-s).max());mean_error=float(abs(fv.mean(1)-mech["mean"]).max())
        reference_error=float(abs(s.mean(1)-mech["mean"]).max())
        data['cases'][bc]=dict(states=s.tolist(),**{k:v.tolist() for k,v in mech.items()},
            metrics=dict(fv=metrics,fv_display_max_cell_error=cell_error,fv_display_max_mean_error=mean_error,
                         modal_profile_mean_error=reference_error,max_modal_terms=max(terms),method="analytic spectral"))
    (out/'states.json').write_text(json.dumps(data,separators=(',',':'))+'\n')
    summary={}
    for name,case in data['cases'].items():
        i=int(np.argmax(np.abs(case['kappa'])))
        summary[name]=dict(peak_index=i,peak_tau=data['times'][i],peak_kappa=case['kappa'][i],
                           peak_angle_deg=case['tip_angle'][i]*180/np.pi,end_kappa=case['kappa'][-1],end_mean=case['mean'][-1],
                           min_jacobian=min(case['min_jacobian']),max_force=max(abs(x) for x in case['force']),max_moment=max(abs(x) for x in case['moment']),
                           fv_mass_residual=case['metrics']['fv']['mass_residual'],fv_steps=case['metrics']['fv']['steps'],fv_wall_s=case['metrics']['fv']['wall_s'],fv_display_max_cell_error=case['metrics']['fv_display_max_cell_error'],fv_display_max_mean_error=case['metrics']['fv_display_max_mean_error'],modal_profile_mean_error=case['metrics']['modal_profile_mean_error'],max_modal_terms=case['metrics']['max_modal_terms'])
    (out/'summary.json').write_text(json.dumps(summary,indent=2)+'\n');print(json.dumps(summary,indent=2))
if __name__=='__main__':main()

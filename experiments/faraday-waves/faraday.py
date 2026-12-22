"""Reduced linear gravity-capillary Faraday witness; not viscous free-surface CFD."""
from __future__ import annotations
import math, json
from dataclasses import dataclass
from pathlib import Path
import numpy as np


@dataclass(frozen=True)
class Tank:
    length: float = .064
    depth: float = .012
    density: float = 1000.
    tension: float = .072
    viscosity: float = 5e-6
    gravity: float = 9.81

    def __post_init__(self):
        if any(isinstance(x,bool) or not math.isfinite(x) or x<=0 for x in vars(self).values()):
            raise ValueError("positive finite SI parameters required")

    def properties(self, modes):
        modes=np.asarray(modes)
        if modes.ndim!=2 or modes.shape[1]!=2 or modes.dtype==bool or not np.isfinite(modes).all() or np.any(modes<0) or np.any(modes!=np.floor(modes)) or np.any(np.sum(modes,axis=1)==0):
            raise ValueError("nonzero nonnegative integer modes")
        if len(np.unique(modes,axis=0))!=len(modes):raise ValueError('duplicate modes')
        k=np.linalg.norm(modes,axis=1)*math.pi/self.length
        kh=np.tanh(k*self.depth)
        omega=np.sqrt((self.gravity*k+self.tension/self.density*k**3)*kh)
        gamma=2*self.viscosity*k*k  # weak-viscosity deep-water bulk damping approximation
        return k, kh, omega, gamma


class ModalSystem:
    def __init__(self,tank,modes,drive):
        self.tank=tank; self.k,self.kh,self.omega,self.gamma=tank.properties(modes)
        self.modes=np.asarray(modes,dtype=int)
        if not math.isfinite(drive) or drive<=0:raise ValueError("positive drive frequency")
        self.drive=drive; self.period=2*math.pi/drive
    def rhs(self,t,y,a):
        # State is modal height [m], time derivative divided by natural rad/s.
        # Scaling gives a well-conditioned monodromy matrix.
        q,v=y[...,0],y[...,1]
        w2=self.omega**2+a*self.k*self.kh*np.cos(self.drive*t)
        return np.stack((self.omega*v,-w2/self.omega*q-2*self.gamma*v),axis=-1)
    def rk4(self,t,y,h,a):
        k1=self.rhs(t,y,a);k2=self.rhs(t+h/2,y+h*k1/2,a)
        k3=self.rhs(t+h/2,y+h*k2/2,a);k4=self.rhs(t+h,y+h*k3,a)
        return y+h/6*(k1+2*k2+2*k3+k4)
    def monodromy(self,a,steps=256):
        if type(steps) is not int or steps<32 or not math.isfinite(a) or a<0:raise ValueError("invalid integrator input")
        h=self.period/steps
        # two independent initial states, modes axis last before state
        y=np.broadcast_to(np.eye(2)[:,None,:],(2,len(self.modes),2)).copy()
        for i in range(steps): y=self.rk4(i*h,y,h,a)
        return np.transpose(y,(1,2,0))
    def growth(self,a,steps=256):
        lam=np.linalg.eigvals(self.monodromy(a,steps))
        return np.log(np.max(np.abs(lam),axis=1))/self.period
    def threshold(self,index,upper):
        if self.growth(0)[index]>=0 or self.growth(upper)[index]<=0:
            raise ValueError("threshold not bracketed")
        lo=0.;hi=upper
        for i in range(28):
            mid=(lo+hi)/2
            if self.growth(mid)[index]>0:hi=mid
            else:lo=mid
        return (lo+hi)/2
    def integrate(self,a,initial,times,steps=256):
        if type(steps) is not int or steps<32:raise ValueError('invalid maximum step count')
        times=np.asarray(times,dtype=float)
        if len(times)==0 or times[0]<0 or np.any(np.diff(times)<0) or not np.isfinite(times).all():raise ValueError("invalid sample times")
        if np.shape(initial)!=(len(self.modes),2) or not np.isfinite(initial).all():raise ValueError("bad state")
        if not math.isfinite(a) or a<0:raise ValueError("bad acceleration")
        y=initial.copy();t=0;out=[]
        max_h=self.period/steps
        for end in times:
            n=max(1,math.ceil((end-t)/max_h));h=(end-t)/n
            for j in range(n):y=self.rk4(t+j*h,y,h,a)
            t=end;out.append(y.copy())
        return np.array(out)
    def energy_balance(self,t,y,a):
        q,v=y[...,0],y[...,1]*self.omega
        # E=0.5(v²+ω0²q²), using the unforced quadratic modal norm.
        # derivative = parametric work - viscous loss.
        energy=.5*(v*v+self.omega**2*q*q)
        force=-a*self.k*self.kh*np.cos(self.drive*t)*q*v
        loss=2*self.gamma*v*v
        return energy,force,loss



def optical_map_bound(tank, modes, q_metres, ior=1.333):
    """Conservative Lipschitz bound on F-I for downward collimated Snell map.

    Coordinates normalized by tank length. q may contain an array of modal
    snapshots. The bound <1 certifies the analytic continuous map injective
    on the square; zero normal derivative on walls keeps boundary on walls.
    It does not certify arbitrary light incidence or a nonlinear fluid.
    """
    if not math.isfinite(ior) or not 1<ior<=3:raise ValueError("supported dielectric IOR")
    k=tank.properties(modes)[0]*tank.length
    q=np.abs(np.asarray(q_metres,dtype=float))/tank.length
    if q.ndim<1 or q.shape[-1]!=len(k) or not np.isfinite(q).all():raise ValueError("modal shape mismatch")
    H0=q.sum(axis=-1);S=q@k;H2=q@(k*k);depth=tank.depth/tank.length
    if np.any(H0>=depth):raise ValueError("interface intersects bottom")
    eta=1/ior;A=1-eta*eta
    cmin2=1/(1+S*S)
    zmin=np.sqrt(A*cmin2+eta*eta*cmin2*cmin2)-eta*cmin2
    alpha=1-eta
    # R(s)=a(s) s, where a=z/(eta+z), z=sqrt(Ac²+eta²c⁴)-eta c².
    # a <= 1-eta; derivative upper bound omits a favorable subtraction.
    jacR=alpha+eta/(eta+zmin)**2*(A+2*eta*eta)/(2*np.sqrt(A*cmin2+eta*eta*cmin2*cmin2))*2*S*S
    return S*S*alpha+(depth+H0)*jacR*H2

def defaults():
    tank=Tank()
    modes=np.array([(m,n) for m in range(9) for n in range(9) if m+n])
    idx=np.flatnonzero(np.all(modes==[5,6],axis=1))[0]
    drive=2*tank.properties(modes)[2][idx]
    return tank,ModalSystem(tank,modes,drive),idx


def witness(out:Path):
    from scipy.integrate import solve_ivp
    tank,sys,idx=defaults()
    th=sys.threshold(idx,5.)
    a_lo=.68*th;a_hi=2.5*th
    rng=np.random.default_rng(20261222)
    # Shared deterministic perturbation; amplitudes in metres.
    initial=rng.normal(0, .65e-6, (len(sys.modes),2))
    # Continuous dense sampling only to identify a conservative pre-nonlinearity stop.
    N=math.ceil(6/sys.period*8);times=np.linspace(0,6,N+1)
    y=sys.integrate(a_hi,initial,times,steps=96)
    steep=np.sum(np.abs(y[:,:,0])*sys.k,axis=1)
    hits=np.flatnonzero(steep>.14)
    tstop=times[hits[0]-1] if len(hits) else times[-1]
    cycles=max(2,math.floor((tstop-.24)/sys.period/2)*2)
    t_hold=cycles*sys.period
    # Phase-locked growth: each video frame is one even drive cycle (or more),
    # then actual continuous slow motion, 1/240 s per display frame.
    strobe_cycles=np.rint(np.linspace(0,cycles//2,95)).astype(int)*2
    if len(np.unique(strobe_cycles))<95:
        strobe_cycles=np.arange(cycles//2+1)*2
    strobe=strobe_cycles*sys.period
    slow=t_hold+np.arange(1,49)/240
    clock=np.r_[strobe,slow]
    states={}; evidence={}
    for name,a in [('subcritical',a_lo),('supercritical',a_hi)]:
        arr=sys.integrate(a,initial,clock,steps=384)
        ref=solve_ivp(lambda t,z:sys.rhs(t,z.reshape(-1,2),a).ravel(),(0,clock[-1]),initial.ravel(),t_eval=clock,rtol=1e-10,atol=1e-14,method='DOP853').y.T.reshape(arr.shape)
        error=float(np.max(np.abs(arr-ref)))
        M=sys.monodromy(a,512);eig=np.linalg.eigvals(M)
        det_exact=np.exp(-2*sys.gamma*sys.period)
        g=np.log(np.max(np.abs(eig),axis=1))/sys.period
        gc=sys.growth(a,128);gf=sys.growth(a,256)
        largest=np.argsort(g)[-6:][::-1]
        slopes=np.sum(np.abs(arr[:,:,0])*sys.k,axis=1)
        # Surface mean square spatial quadrature analytically by mode orthogonality.
        weights=np.where(sys.modes[:,0]==0,1.,.5)*np.where(sys.modes[:,1]==0,1.,.5)
        rms=np.sqrt(np.sum(arr[:,:,0]**2*weights,axis=1))
        # Energy ledger on exact integrating solver sampled densely; trapezoidal
        # integration independently verifies the reduced ODE work/loss.
        ts=np.linspace(0,clock[-1],math.ceil(clock[-1]/sys.period*160)+1)
        zz=solve_ivp(lambda t,z:sys.rhs(t,z.reshape(-1,2),a).ravel(),(0,ts[-1]),initial.ravel(),t_eval=ts,rtol=1e-9,atol=1e-14,method='DOP853').y.T.reshape(-1,len(sys.modes),2)
        E,P,D=sys.energy_balance(ts[:,None],zz,a)
        # energy identity modal norm, not whole fluid energy
        e=E.sum(1);net=(P-D).sum(1)
        balance=(e[-1]-e[0])-np.trapezoid(net,ts)
        evidence[name]=dict(acceleration_m_s2=a,growth_target=float(g[idx]),growth_top=[dict(mode=sys.modes[i].tolist(),s_inv=float(g[i]),multiplier=[float(eig[i,np.argmax(abs(eig[i]))].real),float(eig[i,np.argmax(abs(eig[i]))].imag)]) for i in largest],max_steepness_bound=float(max(slopes)),max_rms_um=float(max(rms)*1e6),initial_rms_um=float(rms[0]*1e6),final_rms_um=float(rms[-1]*1e6),max_integrator_error_m=error,monodromy_determinant_max_error=float(np.max(abs(np.linalg.det(M)-det_exact))),growth_refinement_128_256=float(np.max(abs(gc-gf))),energy_ledger_relative=abs(balance)/max(float(max(e)),1e-30))
        bounds=optical_map_bound(tank,sys.modes,arr[:,:,0])
        if np.max(bounds)>=.95:raise RuntimeError('optical map not certified')
        evidence[name]['optical_map_lipschitz_bound_max']=float(np.max(bounds))
        states[name]=dict(q_um=(arr[:,:,0]*1e6).tolist(),rms_um=(rms*1e6).tolist(),steepness=slopes.tolist(),optical_bound=bounds.tolist())
    result=dict(schema="linear-faraday-v1",tank=vars(tank),drive_hz=sys.drive/(2*math.pi),target_wavelength_mm=2*math.pi/sys.k[idx]*1000,threshold_m_s2=th,strobe_frames=len(strobe),clock_s=clock.tolist(),modes=sys.modes.tolist(),systems=states,metrics=evidence,strobe_duration_s=float(t_hold),physical_duration_s=float(clock[-1]))
    out.write_text(json.dumps(result,separators=(',',':'))+'\n')
    print(json.dumps({k:v for k,v in result.items() if k not in ('clock_s','modes','systems')},indent=2))

if __name__=="__main__":
    import sys
    witness(Path(sys.argv[1]))

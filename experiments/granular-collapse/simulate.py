"""Three-dimensional soft-contact granular column collapse witness.

No particle teleports or visual-only flow field. Linear Hooke/dashpot
normal contact + Coulomb-limited history spring, translation and spin.
Nondimensional mass units (mass of reference sphere=1).
"""
import argparse,json,time,math
from pathlib import Path
import numpy as np
from scipy.spatial import cKDTree

R0=.040
CYL=.33
G=9.81
K=500000.
KT=.36*K
REST=.24
DT=.00006
FPS=24.
DURATION=2.25
SETTLE=1.35
ROOT=Path(__file__).resolve().parent

def clamped_restitution(zeta):
    # Analytic damped harmonic contact released at Fn=0 on rebound,
    # not at penetration=0 (the latter would allow an attractive force).
    s=math.sqrt(1-zeta*zeta)
    theta=math.atan2(2*zeta*s,2*zeta*zeta-1)
    return -math.exp(-zeta*theta/s)*(math.cos(theta)-zeta*math.sin(theta)/s)

def damping_ratio(e):
    if not math.exp(-2)<e<=1:raise ValueError("underdamped clamped-contact restitution out of range")
    if e==1:return 0.
    lo,hi=0.,.999999999
    for _ in range(52):
        mid=(lo+hi)*.5
        if clamped_restitution(mid)>e:lo=mid
        else:hi=mid
    return (lo+hi)*.5
ZETA=damping_ratio(REST)
def gamma(m_eff):
    return 2*ZETA*np.sqrt(K*m_eff)

def cap_force(history,slip,n,normal_force,limit,dt,kt=KT):
    # Project old displacement into the moving tangent plane; integrate slip.
    h=history-n*np.sum(history*n,axis=1)[:,None]+slip*dt
    force=-kt*h
    mag=np.linalg.norm(force,axis=1)
    ratio=np.minimum(1.,limit*normal_force/np.maximum(mag,1e-18))
    force*=ratio[:,None]
    # Sliding resets stored elastic displacement rather than accumulating
    # unbounded spring energy. No artificial clipping of positions/velocities.
    return -force/kt,force

def quat_step(q,w,dt):
    # Exact constant-angular-velocity update per substep.
    a=np.linalg.norm(w,axis=1)*dt*.5
    inc=np.column_stack((np.cos(a),w*(.5*dt*np.sinc(a/np.pi))[:,None]))
    q0=q[:,0];qv=q[:,1:];i0=inc[:,0];iv=inc[:,1:]
    out=np.column_stack((i0*q0-np.sum(iv*qv,axis=1),i0[:,None]*qv+q0[:,None]*iv+np.cross(iv,qv)))
    return out/np.linalg.norm(out,axis=1)[:,None]

class World:
    def __init__(self,p,r,mu=.55,gravity=G,dt=DT,wall_mu=None,rolling=.06):
        self.p=np.array(p,dtype=float);self.r=np.array(r,dtype=float);self.n=len(r)
        self.v=np.zeros_like(self.p);self.w=np.zeros_like(self.p)
        self.q=np.tile([1.,0.,0.,0.],(self.n,1))
        self.m=(self.r/R0)**3;self.I=.4*self.m*self.r*self.r
        self.mu=mu;self.wall_mu=mu if wall_mu is None else wall_mu
        self.rolling=rolling;self.g=gravity;self.dt=dt;self.tick=0;self.contacts=0;self.overlap=0.;self.max_coulomb=0.
        self.hist=np.zeros((self.n,self.n,3));self.seen=np.full((self.n,self.n),-2,dtype=np.int32)
        self.whist=np.zeros((2,self.n,3));self.wseen=np.full((2,self.n),-2,dtype=np.int32)
    def step(self,cylinder=False,floor=True,spin=True):
        p,r,v,w,m,I,dt=self.p,self.r,self.v,self.w,self.m,self.I,self.dt
        f=np.zeros_like(p);f[:,2]=-self.g*m
        torque=np.zeros_like(p)
        overlap=0.;num=0
        pairs=cKDTree(p).query_pairs(2*r.max(),output_type='ndarray')
        if len(pairs):
            i,j=pairs.T;d=p[i]-p[j];dist=np.linalg.norm(d,axis=1);penetration=r[i]+r[j]-dist
            keep=(penetration>0)&(dist>1e-12)
            i,j,d,dist,penetration=i[keep],j[keep],d[keep],dist[keep],penetration[keep]
            if len(i):
                n=d/dist[:,None];num=len(i)
                overlap=float(np.max(penetration/(r[i]+r[j])))
                # Equal and opposite forces act at a common midpoint of the
                # overlapping nominal surface points, preserving net torque.
                li=(dist*dist+r[i]*r[i]-r[j]*r[j])/(2*dist)
                lj=dist-li
                ai=-li[:,None]*n;aj=lj[:,None]*n
                u=v[i]+np.cross(w[i],ai)-v[j]-np.cross(w[j],aj)
                vn=np.sum(u*n,axis=1);slip=u-vn[:,None]*n
                meff=m[i]*m[j]/(m[i]+m[j])
                fn=np.maximum(0.,K*penetration-gamma(meff)*vn)
                h=np.where((self.seen[i,j]==self.tick-1)[:,None],self.hist[i,j],0.)
                h,ft=cap_force(h,slip,n,fn,self.mu,dt)
                self.hist[i,j]=h;self.seen[i,j]=self.tick
                ff=fn[:,None]*n+ft
                np.add.at(f,i,ff);np.add.at(f,j,-ff)
                np.add.at(torque,i,np.cross(ai,ft));np.add.at(torque,j,np.cross(aj,-ft))
                # Rolling resistance moment opposes relative tangential spin.
                # Equal/opposite moments preserve pair angular momentum.
                rel=w[i]-w[j];rel-=n*np.sum(rel*n,axis=1)[:,None]
                rr=np.linalg.norm(rel,axis=1)
                ieff=I[i]*I[j]/(I[i]+I[j])
                moment=np.minimum(self.rolling*fn*np.minimum(r[i],r[j]),ieff*rr/dt)
                tr=-rel*(moment/np.maximum(rr,1e-15))[:,None]
                np.add.at(torque,i,tr);np.add.at(torque,j,-tr)
                if len(fn):
                    self.max_coulomb=max(self.max_coulomb,float(np.max(np.maximum(0.,np.linalg.norm(ft,axis=1)-self.mu*fn))))
        def wall(which,n,delta):
            nonlocal overlap,num
            ids=np.flatnonzero(delta>0)
            if not len(ids):return
            N=n[ids];depth=delta[ids];num+=len(ids)
            overlap=max(overlap,float(np.max(depth/r[ids])))
            arm=-(r[ids]-depth*.5)[:,None]*N
            u=v[ids]+np.cross(w[ids],arm)
            vn=np.sum(u*N,axis=1);slip=u-vn[:,None]*N
            fn=np.maximum(0.,K*depth-gamma(m[ids])*vn)
            h=np.where((self.wseen[which,ids]==self.tick-1)[:,None],self.whist[which,ids],0.)
            h,ft=cap_force(h,slip,N,fn,self.wall_mu,dt)
            self.whist[which,ids]=h;self.wseen[which,ids]=self.tick
            f[ids]+=fn[:,None]*N+ft
            torque[ids]+=np.cross(arm,ft)
            rel=w[ids]-N*np.sum(w[ids]*N,axis=1)[:,None]
            rr=np.linalg.norm(rel,axis=1)
            moment=np.minimum(self.rolling*fn*r[ids],I[ids]*rr/dt)
            torque[ids]-=rel*(moment/np.maximum(rr,1e-15))[:,None]
        if floor:
            n=np.broadcast_to([0.,0.,1.],p.shape)
            wall(0,n,r-p[:,2])
        if cylinder:
            radius=np.linalg.norm(p[:,:2],axis=1)
            n=np.zeros_like(p);n[:,:2]=-p[:,:2]/np.maximum(radius,1e-15)[:,None]
            wall(1,n,r+radius-CYL)
        self.v+=dt*f/m[:,None]
        self.p+=dt*self.v
        if spin:
            self.w+=dt*torque/I[:,None]
            self.q=quat_step(self.q,self.w,dt)
        self.tick+=1;self.contacts=num;self.overlap=max(self.overlap,overlap)
        return num
    def energy(self):
        return float(np.sum(.5*self.m*np.sum(self.v*self.v,axis=1)+.5*self.I*np.sum(self.w*self.w,axis=1)+self.m*self.g*self.p[:,2]))
    def kinetic(self):return float(np.sum(.5*self.m*np.sum(self.v*self.v,axis=1)+.5*self.I*np.sum(self.w*self.w,axis=1)))
    def snapshot(self):
        return np.column_stack([self.p,self.q]).astype(np.float32)
    def summary(self):
        radius=np.linalg.norm(self.p[:,:2],axis=1)+self.r
        return dict(n=self.n,contact_count=self.contacts,r95=float(np.quantile(radius,.95)),rmax=float(radius.max()),height95=float(np.quantile(self.p[:,2]+self.r,.95)),max_height=float(np.max(self.p[:,2]+self.r)),kinetic=self.kinetic(),energy=self.energy(),maximum_overlap_fraction=self.overlap,coulomb_violation=self.max_coulomb)

def initial(seed=214):
    rng=np.random.default_rng(seed);points=[];radii=[]
    # Staggered, isotropic layers packed within a cylinder; random radii
    # below the minimum spacing guarantee no initial overlaps.
    spacing=.087
    for k in range(17):
        for j in range(-5,6):
            for i in range(-5,6):
                x=spacing*(i+.5*((j+k)%2));y=spacing*.866*(j+.30*(k%2));z=.055+k*spacing*.88
                if math.hypot(x,y)>.277:continue
                points.append([x,y,z]);radii.append(rng.uniform(.033,.039))
    p=np.array(points)+rng.uniform(-.001,.001,(len(points),3))
    return p,np.array(radii)

def settled_state(seed=214,dt=DT):
    p,r=initial(seed)
    world=World(p,r,mu=.54,dt=dt)
    for k in range(round(SETTLE/dt)):
        world.g=G*min(1.,k*dt/.35)
        world.step(cylinder=True)
        # Damped preparation only; release uses no global artificial drag.
        world.v*=math.exp(-4*dt);world.w*=math.exp(-4*dt)
    world.g=G
    return world

def simulate_variant(settled,mu,duration,dt=DT):
    a=World(settled.p.copy(),settled.r.copy(),mu=mu,dt=dt,wall_mu=.55,rolling=.06)
    # Same positions/velocities/spins; reset tangential springs in *both*
    # candidates because coefficients change at release. Physically an
    # abrupt wall removal, not a calibrated material switch.
    a.v[:]=settled.v;a.w[:]=settled.w;a.q[:]=settled.q
    start=time.perf_counter();frames=[];stats=[]
    steps=round(duration/dt)
    frame_count=round(duration*FPS)+1
    next_tick=0;frame=0
    for k in range(steps+1):
        if k>=next_tick and frame<frame_count:
            frames.append(a.snapshot())
            stats.append(dict(t=k*dt,**a.summary()))
            frame+=1;next_tick=round(frame/(FPS*dt))
        if k<steps:a.step()
    return np.array(frames),stats,time.perf_counter()-start

def experiment(outdir,seed=214,duration=DURATION,dt=DT):
    t=time.perf_counter();w=settled_state(seed,dt)
    elapsed=time.perf_counter()-t
    print('settled',len(w.r),w.summary(),'seconds',elapsed,flush=True)
    results={'parameters':dict(seed=seed,n=len(w.r),radius0=R0,cylinder=CYL,k=K,kt=KT,restitution=REST,zeta=ZETA,gravity=G,dt=dt,wall_mu=.55,rolling=.06,settle=SETTLE,duration=duration,fps=FPS),'settled':w.summary(),'settle_wall_s':elapsed,'variants':{}}
    outdir.mkdir(parents=True,exist_ok=True)
    for name,mu in [('smooth',.05),('friction',.65)]:
        frames,stats,wall=simulate_variant(w,mu,duration,dt)
        print(name,stats[-1],'seconds',wall,flush=True)
        np.savez_compressed(outdir/(name+'.npz'),frames=frames,radii=w.r.astype(np.float32))
        results['variants'][name]={'mu':mu,'wall_s':wall,'frames':len(frames),'stats':stats}
    (outdir/'metrics.json').write_text(json.dumps(results,indent=2))
    return results
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--out',type=Path,default=ROOT/'generated-cal')
    parser.add_argument('--seed',type=int,default=214)
    parser.add_argument('--duration',type=float,default=DURATION)
    parser.add_argument('--dt',type=float,default=DT)
    args=parser.parse_args()
    experiment(args.out,args.seed,args.duration,args.dt)

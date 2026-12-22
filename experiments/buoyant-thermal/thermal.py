"""Dimensionless periodic Boussinesq thermal, low-Re numerical witness.
Spectral velocity and conservative MC-limited scalar flux; coupled SSPRK2.
No numerical clipping, renormalization, or time-varying material noise.
"""
import argparse,json,time
from pathlib import Path
import numpy as np
from scipy import fft

L=np.float32(2*np.pi)

def grid(n):
    return np.meshgrid(*((np.arange(n,dtype=np.float32)+.5)*L/n-L/2,)*3,indexing="ij")

def initial(n,seed=42,profile="parcels"):
    x,y,z=grid(n)
    rng=np.random.default_rng(seed);ph=rng.uniform(0,2*np.pi,6)
    # Three warm parcels and two cool parcels release together. Geometry
    # is only an initial condition; subsequent shape follows the same PDE.
    # Each parcel has a slightly perturbed interface, with explicit modes.
    parcels=[(-.65,-.14,-1.45,.63,1,.96,.87),
             (.55,.04,-1.57,.69,0,1.05,.85),
             (-.18,.42,-1.20,.47,1,.88,1.1),
             (.24,-.47,-1.30,.51,0,1.1,.82),
             (.04,.03,-1.85,.39,1,.9,1.1)]
    if profile not in ("parcels","billows"):
        raise ValueError("unknown initial profile")
    if profile=="billows":
        # Nested exterior pockets intersect parents instead of floating as
        # isolated decorative dots. All temperature fine detail is seeded
        # once and governed by the transport equation thereafter.
        children=[]
        for cx,cy,cz,R,c,sx,sz in parcels[:4]:
            for j in range(12):
                v=rng.normal(size=3);v/=np.linalg.norm(v)
                rad=R*rng.uniform(.78,.99)
                child=R*rng.uniform(.24,.43)
                children.append((cx+v[0]*rad*sx,cy+v[1]*rad*.94,cz+v[2]*rad*sz,child,c,
                                 rng.uniform(.82,1.25),rng.uniform(.8,1.18)))
        parcels=parcels+children
    hot=np.zeros_like(x);cold=np.zeros_like(x)
    for cx,cy,cz,R,c,sx,sz in parcels:
        X=x-cx;Y=y-cy;Z=z-cz
        perturb=1+.105*np.sin(8*X+5*Y+ph[0])*np.sin(7*Z+ph[1])+ .065*np.sin(15*Y-7*Z+ph[2])*np.cos(12*X+ph[3])
        r=np.sqrt((X/sx)**2+(Y/.94)**2+(Z/sz)**2)
        q=.5*(1-np.tanh((r-R*perturb)/(.075 if profile=="parcels" else .048)))
        if c:hot=1-(1-hot)*(1-q)
        else:cold=1-(1-cold)*(1-q)
    total=1-(1-hot)*(1-cold)
    if profile=="billows":
        # Seed-fixed spatial temperature heterogeneity; not regenerated.
        fluct=(.35*np.sin(9*x+6*y+3*z+ph[4])*np.sin(7*z-4*x+ph[5])+
               .18*np.sin(19*x-13*y+9*z+ph[0])*np.sin(17*z+11*y+ph[3]))
        total*=.73+.42*fluct
    mix=np.divide(hot,hot+cold,out=np.full_like(hot,.5),where=hot+cold>0)
    return np.stack([total*mix,total*(1-mix)]).astype(np.float32)

def mc(a,b):
    return np.where(a*b>0,np.sign(a)*np.minimum(np.minimum(2*abs(a),2*abs(b)),.5*abs(a+b)),0.)

class Thermal:
    def __init__(self,n,nu,kappa,force=2.2,seed=42,workers=4,profile="parcels"):
        if n<16 or n>128 or n%2 or not 0<=nu<=.1 or not 0<=kappa<=.1 or not 0<=force<=5:
            raise ValueError("bounded configuration")
        self.n=n;self.dx=L/n;self.nu=np.float32(nu);self.kappa=np.float32(kappa);self.force=np.float32(force);self.workers=workers
        k=(fft.fftfreq(n)*n).astype(np.float32);z=(fft.rfftfreq(n)*n).astype(np.float32)
        self.k=np.array(np.broadcast_arrays(k[:,None,None],k[None,:,None],z[None,None,:]))
        self.k2=np.sum(self.k**2,axis=0);self.inv=np.divide(1,self.k2,out=np.zeros_like(self.k2),where=self.k2>0)
        self.mask=np.max(abs(self.k),axis=0)<n/3
        self.lap=-4/self.dx**2*(np.sin(np.pi*k[:,None,None]/n)**2+np.sin(np.pi*k[None,:,None]/n)**2+np.sin(np.pi*z[None,None,:]/n)**2)
        self.q=initial(n,seed,profile);self.u=self.forward(np.zeros((3,n,n,n),np.float32))
        self.xyz=grid(n);self.t=0.;self.rejected_steps=0;self.max_cfl=0.;self.max_face_div=0.;self.min_q=0.
    def forward(self,u):return fft.rfftn(u,axes=(-3,-2,-1),workers=self.workers)
    def inverse(self,u):return fft.irfftn(u,s=(self.n,)*3,axes=(-3,-2,-1),workers=self.workers)
    @staticmethod
    def cross(a,b):return np.cross(a,b,axisa=0,axisb=0,axisc=0)
    def project(self,u):
        out=(u-self.k*np.sum(self.k*u,axis=0)*self.inv)*self.mask
        out[:,0,0,0]=0 # subtract uniform acceleration in mean-rest periodic frame
        return out
    def curl(self,u):return np.complex64(1j)*self.cross(self.k,u)
    def faces(self,u):
        f=np.stack([.5*(u[i]+np.roll(u[i],-1,axis=i)) for i in range(3)])
        div=sum((f[i]-np.roll(f[i],1,axis=i))/self.dx for i in range(3))
        a=self.forward(div);p=self.inverse(np.divide(a,self.lap,out=np.zeros_like(a),where=self.lap!=0))
        f=np.stack([f[i]-(np.roll(p,-1,axis=i)-p)/self.dx for i in range(3)])
        residual=sum((f[i]-np.roll(f[i],1,axis=i))/self.dx for i in range(3))
        self.max_face_div=max(self.max_face_div,float(np.max(abs(residual))))
        return f
    def rate(self,f):
        out=sum(np.maximum(f[i],0)+np.maximum(-np.roll(f[i],1,axis=i),0) for i in range(3))
        return float(2*out.max()/self.dx+6*self.kappa/self.dx**2)
    def qr(self,q,f):
        result=np.zeros_like(q)
        for i in range(3):
            ax=i+1;right=np.roll(q,-1,axis=ax);left=np.roll(q,1,axis=ax)
            s=mc(q-left,right-q)
            flux=np.maximum(f[i],0)*(q+.5*s)+np.minimum(f[i],0)*(right-.5*np.roll(s,-1,axis=ax))-self.kappa*(right-q)/self.dx
            result-=(flux-np.roll(flux,1,axis=ax))/self.dx
        return result
    def ur(self,U,q,u):
        w=self.inverse(self.curl(U));force=self.cross(u,w)
        force[2]+=self.force*q.sum(axis=0)
        return self.project(self.forward(force))-self.nu*self.k2*U
    def advance(self,h):
        if h<=0 or h>.08:raise ValueError("invalid step")
        left=h
        while left>1e-9:
            u=self.inverse(self.u);f=self.faces(u);r0=self.rate(f)
            visc=float(self.nu*self.k2[self.mask].max())
            step=min(left,.82/max(r0,1e-9),.9/max(visc,1e-9))
            rU=self.ur(self.u,self.q,u);rQ=self.qr(self.q,f)
            while True:
                U1=self.project(self.u+step*rU);Q1=self.q+step*rQ
                u1=self.inverse(U1);f1=self.faces(u1);r1=self.rate(f1)
                if step*max(r0,r1)<=.88:break
                step*=.5;self.rejected_steps+=1
                if step<1e-7:raise RuntimeError("CFL failure")
            self.u=self.project(.5*(self.u+U1+step*self.ur(U1,Q1,u1)))
            self.q=.5*(self.q+Q1+step*self.qr(Q1,f1))
            self.max_cfl=max(self.max_cfl,step*max(r0,r1));self.min_q=min(self.min_q,float(self.q.min()),float(Q1.min()))
            self.t+=step;left-=step
            if not np.isfinite(self.q).all() or not np.isfinite(self.u).all() or self.min_q < -2e-6:raise RuntimeError("scalar invariant violated")
    def criterion(self):
        # Q=1/2(||Omega||^2-||S||^2) for incompressible velocity.
        # Equivalent to -1/2 tr(A^2); no arbitrary vortex particles.
        deriv=[self.inverse(1j*self.k[j]*self.u) for j in range(3)]
        tr=sum(deriv[i][i]**2 for i in range(3))
        tr+=2*(deriv[0][1]*deriv[1][0]+deriv[0][2]*deriv[2][0]+deriv[1][2]*deriv[2][1])
        return (-.5*tr).astype(np.float32)
    def stats(self):
        u=self.inverse(self.u);w=self.inverse(self.curl(self.u));q=self.q.sum(axis=0).astype(np.float64);m=q.sum();x,y,z=self.xyz
        cen=[float((q*a).sum()/m) for a in self.xyz]
        rad=float(np.sqrt((q*((x-cen[0])**2+(y-cen[1])**2)).sum()/m))
        k=.5*np.mean(np.sum(u.astype(np.float64)**2,axis=0));en=.5*np.mean(np.sum(w.astype(np.float64)**2,axis=0))
        # Only a support proxy, not the entrainment control-volume definition.
        edges=q[(abs(x)>2.9)|(abs(y)>2.9)|(abs(z)>2.9)].sum()/m
        grad=np.sqrt(sum(((np.roll(q,-1,axis=i)-np.roll(q,1,axis=i))/(2*self.dx))**2 for i in range(3)))
        return dict(t=self.t,mass=(self.q.astype(np.float64).sum(axis=(1,2,3))*float(self.dx)**3).tolist(),
             centroid=cen,rms_horizontal=rad,peak=float(q.max()),support_volume_01=float(np.count_nonzero(q>.1)*float(self.dx)**3),
             energy=float(k),enstrophy=float(en),dissipation=float(2*self.nu*en),
             buoyancy_power=float(self.force*np.mean(q*u[2])),spectral_divergence=float(np.max(abs(self.inverse(1j*np.sum(self.k*self.u,axis=0))))),
             max_face_divergence=self.max_face_div,max_cfl=self.max_cfl,min_scalar=self.min_q,edge_fraction=float(edges),
             gradient_l1=float(grad.mean()),max_speed=float(np.max(np.linalg.norm(u,axis=0))),rejected_steps=self.rejected_steps)

def run(out,n,nu,kappa,force,seed,frames,interval,dt,save_every,profile="parcels",diagnostics=False):
    if frames<2 or frames>150 or not 0<dt<=interval<=.2 or save_every<1:
        raise ValueError("time configuration")
    out.mkdir(parents=True,exist_ok=False);s=Thermal(n,nu,kappa,force,seed,profile=profile)
    history=[];start=time.monotonic()
    for f in range(frames):
        if f:
            target=f*interval
            while s.t<target-1e-9:s.advance(min(dt,target-s.t))
        stats=s.stats();history.append(stats)
        if f%save_every==0 or f==frames-1:
            np.save(out/f"{f:03d}.npy",s.q)
            if diagnostics:np.save(out/f"Q-{f:03d}.npy",s.criterion())
        if f%10==0 or f==frames-1:
            print(f"{out.name} {f}/{frames-1} t={s.t:.3f} z={stats['centroid'][2]:.4f} radius={stats['rms_horizontal']:.4f} K={stats['energy']:.6f} edge={stats['edge_fraction']:.2g} elapsed={time.monotonic()-start:.1f}s",flush=True)
    (out/"history.json").write_text(json.dumps(history,indent=2,allow_nan=False))
    (out/"config.json").write_text(json.dumps(dict(n=n,nu=nu,kappa=kappa,force=force,seed=seed,profile=profile,diagnostics=diagnostics,frames=frames,interval=interval,dt=dt,save_every=save_every,elapsed=time.monotonic()-start),indent=2))

if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("out",type=Path);p.add_argument("--n",type=int,default=64);p.add_argument("--nu",type=float,default=.012);p.add_argument("--kappa",type=float,default=.003);p.add_argument("--force",type=float,default=2.2);p.add_argument("--seed",type=int,default=42);p.add_argument("--frames",type=int,default=61);p.add_argument("--interval",type=float,default=.06);p.add_argument("--dt",type=float,default=.02);p.add_argument("--save-every",type=int,default=1)
    p.add_argument("--profile",choices=("parcels","billows"),default="parcels");p.add_argument("--diagnostics",action="store_true");a=p.parse_args();run(a.out,a.n,a.nu,a.kappa,a.force,a.seed,a.frames,a.interval,a.dt,a.save_every,a.profile,a.diagnostics)

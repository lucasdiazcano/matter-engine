import pathlib,json,time,math
import numpy as np
from ygb import *
D=pathlib.Path('data');D.mkdir(exist_ok=True)
frames=121;T=2.45;N=144

def grid(n):
    # voxel centers, x/y/z axes; WebGL packed x fastest
    ax=(np.arange(n)+.5)*2/n-1
    X,Y,Z=np.meshgrid(ax,ax,ax,indexing='ij')
    mask=X*X+Y*Y+Z*Z<1
    return mask,np.stack([X[mask],Y[mask],Z[mask]],axis=-1)

def calculate(n,export=False):
    mask,p=grid(n);q=p.copy();records=[];ref=streamfunction(p)
    v0=concentrations(p).sum(axis=0)
    for j,t in enumerate(np.linspace(0,T,frames)):
        if j:
            for _ in range(2):q=rk4(q,-T/(frames-1)/2)
        c=concentrations(q)
        if j%30==0:
            integral=c.sum(axis=0)/v0
            records.append(dict(tau=float(t),relative_mass=(integral-1).tolist(),streamfunction_max_change=float(np.max(np.abs(streamfunction(q)-ref))),
                                max_radius=float(np.linalg.norm(q,axis=-1).max())))
        if export:
            out=np.zeros((n,n,n,2),dtype=np.uint8)
            out[mask]=np.rint(np.clip(c,0,1)*255).astype(np.uint8)
            (D/f'{j:03d}.bin').write_bytes(out.transpose(2,1,0,3).copy().tobytes())
    return records

start=time.perf_counter()
# independent sample grid refinement, same exact model transport.
res={}
for n in [72,112,N]:
    res[str(n)]=calculate(n,n==N)
    print(n,res[str(n)][-1],flush=True)
drop=Drop()
rng=np.random.default_rng(41)
p=rng.uniform(-1,1,(5000,3));p=p[np.linalg.norm(p,axis=1)<.95]
reference=advect(p,T,2048)
errors={}
for steps in [16,32,64,128]:
 q=advect(p,T,steps);errors[str(steps)]=float(np.max(np.linalg.norm(q-reference,axis=-1)))
# independent forward/backward convergence and exact streamfunction along paths
q=advect(p,T,240);back=advect(q,-T,240)
metrics=dict(radius_m=drop.radius,speed_m_s=drop.speed,gradient_K_m=drop.gradient,dimensionless=drop.dimensionless,
    physical_seconds=T*drop.radius/drop.speed,translation_m=T*drop.radius,tau=T,frames=frames,grid=N,
    resolution=res,rk4_error=errors,forward_backward_max=float(np.max(np.linalg.norm(back-p,axis=-1))),
    forward_streamfunction_max_change=float(np.max(np.abs(streamfunction(q)-streamfunction(p)))),
    no_gradient_speed=Drop(gradient=0).speed,reversed_gradient_speed=Drop(gradient=-100).speed,
    half_gradient_speed=Drop(gradient=50).speed,generate_seconds=time.perf_counter()-start)
(D/'manifest.json').write_text(json.dumps(metrics,indent=2)+'\n')
pathlib.Path('metrics.json').write_text(json.dumps(metrics,indent=2)+'\n')
print(json.dumps(metrics,indent=2))

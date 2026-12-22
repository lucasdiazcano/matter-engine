import numpy as np,json,time,sys
from pathlib import Path
from vortex3d import Vortex
from tracer3d import faces,step,divergence
n=int(sys.argv[1]) if len(sys.argv)>1 else 48
v=Vortex(n); n=v.n
x,y,z=np.meshgrid(*(np.arange(n)*2*np.pi/n-np.pi,)*3,indexing='ij')
def puff(cx,cy,cz,sx,sy,sz):
    return np.exp(-.5*((x-cx)/sx)**2-.5*((y-cy)/sy)**2-.5*((z-cz)/sz)**2)
# Smooth compact pigment streams; two separate localized injections, no ongoing source.
q=np.stack([puff(-.64,-.46,0,.18,.68,.3)+.6*puff(-.62,.26,-.42,.22,.3,.24),puff(.56,.47,.12,.18,.63,.27)+.6*puff(.58,-.29,.42,.22,.3,.24)])
a=q.copy(); b=q.copy(); mass=q.mean(axis=(1,2,3)); records=[]; p=Path('dye' if n==48 else f'dye{n}');p.mkdir(exist_ok=True)
dt=.04 if n==48 else .02;diff=.0006;start=time.perf_counter()
maxdiv=0
last=round(4.8/dt); sample=round(.16/dt)
for i in range(last+1):
    if i%sample==0:
        np.savez_compressed(p/f'{i//sample:04}.npz',mc=a.astype('float32'),donor=b.astype('float32'))
        records.append(dict(t=i*dt,mass_mc=a.mean(axis=(1,2,3)).tolist(),mass_donor=b.mean(axis=(1,2,3)).tolist(),var_mc=float(a.var(axis=(1,2,3)).sum()),var_donor=float(b.var(axis=(1,2,3)).sum()),min_mc=float(a.min()),min_donor=float(b.min())))
    if i==last:break
    f0=faces(v.inverse(v.u));v.step(dt); f1=faces(v.inverse(v.u)); f=(f0+f1)*.5
    maxdiv=max(maxdiv,float(abs(divergence(f)).max()));a=step(a,f,dt,diff,True);b=step(b,f,dt,diff,False)
    if i%20==0:print(i,flush=True)
data=dict(n=n,dt=dt,elapsed=time.perf_counter()-start,initial_mass=mass.tolist(),max_face_div=maxdiv,diffusivity=diff,records=records)
(p/'metrics.json').write_text(json.dumps(data,indent=2));print(records[-1],data['elapsed'],maxdiv,flush=True)

import json,time,sys
from pathlib import Path
import numpy as np
from vortex3d import Vortex
n=int(sys.argv[1]); dt=float(sys.argv[2]); duration=float(sys.argv[3]); sample=int(sys.argv[4])
v=Vortex(n); rows=[]; p=Path(f'res{n}'); p.mkdir(exist_ok=True)
start=time.perf_counter()
for i in range(round(duration/dt)+1):
    if i%sample==0:
        s=v.stats(); s['t']=i*dt; rows.append(s)
        if n==48: np.save(p/f'w{i:05}.npy',v.inverse(v.curl(v.u)).astype('float32'))
        print(i,s,flush=True) if i%(sample*12)==0 else None
    if i<round(duration/dt): v.step(dt)
elapsed=time.perf_counter()-start
e0=rows[0]['energy']; ef=rows[-1]['energy']; loss=np.trapezoid([s['dissipation'] for s in rows],[s['t'] for s in rows])
data=dict(n=n,dt=dt,elapsed=elapsed,energy_loss= e0-ef,integrated_dissipation=loss,relative_energy_budget_error=abs(e0-ef-loss)/max(e0-ef,1e-12),rows=rows)
(p/'metrics.json').write_text(json.dumps(data,indent=2)); print('finished',elapsed, data['relative_energy_budget_error'], flush=True)

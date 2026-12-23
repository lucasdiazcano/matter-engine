"""Compare common explicit radius stepping + clamp at same max timestep.
Baseline is deliberately simple, not a claim about every competing integrator.
"""
import json, numpy as np
from pathlib import Path
p=Path('../evidence')
model=json.loads((p/'model.json').read_text());r0=np.cbrt(model['q']);mass=(r0**3).sum()
rows=[]
for dt in [.02,.005,.00125]:
 r=r0.copy();max_drift=0
 for j in range(round(18/dt)):
  alive=r>0;rc=r[alive].mean();r[alive]=np.maximum(0,r[alive]+dt/r[alive]*(1/rc-1/r[alive]))
  max_drift=max(max_drift,abs((r**3).sum()/mass-1))
 rows.append({'dt':dt,'max_relative_mass_error':max_drift,'final_relative_mass_error':(r**3).sum()/mass-1,'survivors':int((r>0).sum())})
print(rows);(p/'naive.json').write_text(json.dumps(rows,indent=2))

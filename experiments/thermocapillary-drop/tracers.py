import json,pathlib
import numpy as np
from ygb import rk4, streamfunction
m=json.loads(pathlib.Path('data/manifest.json').read_text());T=m['tau']
q=np.array([[s*x,0,z] for s in (-1,1) for x,z in [( .34,-.54),(.57,-.28),(.68,.13),(.42,.55)]],float)
v0=streamfunction(q);rows=[]
for i in range(121):
    if i:
        for _ in range(4):q=rk4(q,T/120/4)
    rows.append(q.tolist())
err=float(np.max(abs(streamfunction(q)-v0)))
assert err<1e-8 and np.max(np.linalg.norm(np.array(rows),axis=-1))<1
pathlib.Path('tracers.json').write_text(json.dumps(dict(positions=rows,streamfunction_error=err),separators=(',',':'))+'\n')
print('streamfunction error',err)

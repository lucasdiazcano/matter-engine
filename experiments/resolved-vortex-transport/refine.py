from vortex_fv import *
from render import frame
from pathlib import Path
import time,json
results=[]
for n,dt in [(128,.01),(256,.005)]:
 s=Model(n=n);start=time.monotonic()
 for i in range(round(2.88/dt)):s.advance(dt)
 r=s.metrics();r['seconds']=time.monotonic()-start;r['n']=n;r['dt']=dt;results.append(r)
 frame(s).save(f'refine-{n}.png')
 print(r,flush=True)
Path('refine.json').write_text(json.dumps(results,indent=2))

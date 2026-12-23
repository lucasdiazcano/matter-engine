"""Replay raw and filtered state bytes after final input guard changes."""
import numpy as np,json,hashlib,pathlib
from ygb import rk4, concentrations
from filter_data import smooth
D=pathlib.Path('data');m=json.loads((D/'manifest.json').read_text());N=m['grid'];T=m['tau'];a=(np.arange(N)+.5)*2/N-1
X,Y,Z=np.meshgrid(a,a,a,indexing='ij');mask=X*X+Y*Y+Z*Z<1
p=np.stack([X[mask],Y[mask],Z[mask]],axis=1);del X,Y,Z
records=[]
for i in range(121):
    if i:
      for _ in range(2):p=rk4(p,-T/120/2)
    if i in (0,60,120):
      out=np.zeros((N,N,N,2),dtype=np.uint8);out[mask]=np.rint(np.clip(concentrations(p),0,1)*255).astype(np.uint8)
      raw=out.transpose(2,1,0,3).copy();fil=smooth(raw,mask.transpose(2,1,0))
      for tag,b in [('data',raw),('filtered',fil)]:
       path=pathlib.Path(tag)/f'{i:03d}.bin';h=hashlib.sha256(b.tobytes()).hexdigest();actual=hashlib.sha256(path.read_bytes()).hexdigest()
       assert h==actual;records.append(dict(frame=i,kind=tag,sha256=h))
pathlib.Path('replay-metrics.json').write_text(json.dumps(records,indent=2)+'\n')
print('six raw/filtered source states reproduced byte-identically')

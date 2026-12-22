from flowmap import initial
from pathlib import Path
import numpy as np,json
n=144
a,b=initial(n);scale=float(max(a.max(),b.max()))
x=np.rint(np.stack([a,b],axis=-1)/scale*255).astype(np.uint8)
out=Path(__file__).parent
x.tofile(out/'density.rg8')
q=x.astype(np.float32)*scale/255
print(n,scale,[float(q[...,0].sum()/a.sum()-1),float(q[...,1].sum()/b.sum()-1)])
(out/'meta.json').write_text(json.dumps({'N':n,'scale':scale}))

import json
import numpy as np
from pathlib import Path
from PIL import Image
p=Path('evidence/convergence')
ref=np.array(Image.open(p/'q256.png').convert('RGB')).astype(float)
mask=np.zeros(ref.shape[:2],bool)
mask[350:555,530:1450]=True
mask[715:920,530:1450]=True
out=[]
for n in [48,128]:
 x=np.array(Image.open(p/f'q{n}.png').convert('RGB')).astype(float)
 d=(x-ref)[mask]
 out.append(dict(steps=n,rms=float(np.sqrt(np.mean(d*d))),mae=float(np.mean(abs(d))),p95=float(np.percentile(abs(d),95))))
print(json.dumps(out,indent=2))
(p/'error.json').write_text(json.dumps(out,indent=2))

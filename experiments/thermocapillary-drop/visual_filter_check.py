"""Matched 1280×720 pilot, same source/time and shader, filter off vs on.
High-pass chroma metric in compressed dye ROI measures removed spatial detail,
not exclusively noise and not a proxy for pointwise concentration accuracy.
"""
import numpy as np,json
from PIL import Image
from scipy.ndimage import gaussian_filter
a=np.array(Image.open('pilot-v3/H-120.png').convert('RGB'),dtype=float)/255
b=np.array(Image.open('pilot-v4/H-120.png').convert('RGB'),dtype=float)/255
x,y=np.meshgrid(np.arange(a.shape[1]),np.arange(a.shape[0]))
mask=((x-822)**2+(y-360)**2<132**2)&(x>850)&(y>240)&(y<480)
res={}
for tag,z in [('raw',a),('filtered',b)]:
 c=z[...,2]-z[...,0];h=c-gaussian_filter(c,1.4)
 res[tag]=dict(roi_pixels=int(mask.sum()),highpass_chroma_rms=float(np.sqrt(np.mean(h[mask]**2))))
res['ratio']=res['filtered']['highpass_chroma_rms']/res['raw']['highpass_chroma_rms']
open('visual-filter-metrics.json','w').write(json.dumps(res,indent=2)+'\n')
print(res)

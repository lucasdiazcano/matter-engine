import numpy as np
from PIL import Image,ImageDraw
from pathlib import Path
files=sorted(Path('.').glob('full*/crystal.csv'))
im=Image.new('RGB',(480*len(files),480),(8,16,29));d=ImageDraw.Draw(im)
for m,f in enumerate(files):
 a=np.genfromtxt(f,delimiter=',',names=True)
 b={}
 for q,r in zip(a['q'],a['r']):b[int(q),int(r)]=b.get((int(q),int(r)),0)+1
 for (q,r),h in b.items():
  x=240+2.55*(q+r*.5)+m*480;y=240+2.55*.8660254*r
  d.ellipse((x-1.6,y-1.6,x+1.6,y+1.6),fill=(min(240,70*h),min(255,90*h),min(255,110*h)))
 d.text((m*480+8,8),f'{f.parent.name} | {len(a)} cells')
im.save('full-projection.png')

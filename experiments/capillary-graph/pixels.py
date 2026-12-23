"""Extract advancing cyan front from real screenshot vs same view at frame 0."""
from pathlib import Path
import json,math
import numpy as np
from PIL import Image
root=Path('../evidence/pixels')
records=json.loads((root/'records.json').read_text())
baselines={}
results=[]
for rec in records:
    key=(rec['tag'],rec['mode'],rec['j'])
    img=np.asarray(Image.open(root/rec['file']).convert('RGB')).astype(np.int16)
    h,w=img.shape[:2]
    scale=np.asarray([w/rec['cssWidth'],h/rec['cssHeight']])
    centers=np.asarray([[p['x'],p['y']] for p in rec['projection']])*scale
    if rec['i']==0:
        baselines[key]=(img,centers)
        continue
    base,start=baselines[key]
    assert base.shape==img.shape
    # green difference isolates newly wetted region; blue dry rims can be
    # bright but are stationary. Inspect along each projected tube axis.
    mask=(img[:,:,1]-base[:,:,1]>35)&(img[:,:,1]-img[:,:,0]>35)&(img[:,:,2]-img[:,:,0]>35)
    yy,xx=np.nonzero(mask)
    xy=np.stack([xx+.5,yy+.5],axis=1)
    for k,(p0,p1) in enumerate(zip(start,centers)):
        delta=p1-p0;L=np.linalg.norm(delta)
        u=delta/L;v=np.array([-u[1],u[0]])
        coords=xy-p0;para=coords@u;perp=coords@v
        chosen=(np.abs(perp)<2.5)&(para>0)&(para<L+25)
        if not chosen.any():raise ValueError((key,rec['i'],k,'no changing fluid'))
        front=float(para[chosen].max())
        results.append(dict(tag=key[0],mode=key[1],panel=key[2],frame=rec['i'],front=k,
                            expected_px=float(L),measured_px=front,error_px=front-float(L)))
err=np.abs([r['error_px'] for r in results])
summary=dict(probes=len(results),median_px=float(np.median(err)),max_px=float(np.max(err)),records=results)
print({k:v for k,v in summary.items() if k!='records'})
if summary['max_px']>5:raise ValueError('rendered front exceeds 5 px audit tolerance')
Path('../evidence/pixel-results.json').write_text(json.dumps(summary,indent=2)+'\n')

"""Compare the actual rendered baseline, quantized mesh cache and BFM motion."""
from pathlib import Path
import argparse,json,statistics
import numpy as np
from PIL import Image
def analyze(root):
    result=[]
    for w in (1920,1080):
        for i in (0,72,143):
            a=np.array(Image.open(root/f'compare-{w}-{i}-raw.png').convert('RGB')).astype(float)
            base=a[0,0];ma=(abs(a-base).max(2)>3)
            for src in ('indexed','param'):
                b=np.array(Image.open(root/f'compare-{w}-{i}-{src}.png').convert('RGB')).astype(float)
                mb=(abs(b-base).max(2)>3);mask=ma|mb;d=abs(a-b)[mask]
                row=dict(width=w,frame=i,source=src,iou=float(np.sum(ma&mb)/np.sum(mask)),mae=float(d.mean()),p99=float(np.percentile(d,99)),maximum=float(d.max()))
                if row['iou']<.9998 or row['mae']>.15:raise AssertionError(row)
                result.append(row)
    return result
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('root',type=Path);a=p.parse_args()
    print(json.dumps(analyze(a.root),indent=2))

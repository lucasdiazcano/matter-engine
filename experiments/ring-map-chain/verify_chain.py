"""Independent finite-difference samples of the represented composed map."""
import numpy as np
import json
from pathlib import Path
from chain import lip_bound,compose
from ring import L
def verify():
    chain=[]
    for path in sorted(Path('billow_renders').glob('submap-*.npy')):
        a,b=map(int,path.stem.split('-')[1:])
        d=np.load(path);bound=lip_bound(d)
        assert bound<.8
        if chain:assert chain[-1][1]==a
        else:assert a==0
        chain.append((a,b,d,bound))
    assert chain[-1][1]==60
    rng=np.random.default_rng(718)
    points=rng.uniform(0,L,size=(3,20000)).astype(np.float32)
    h=.002
    # Separate actual point queries of the chain, not coarse reinterpolation.
    J=[]
    for axis in range(3):
        delta=np.zeros((3,1),np.float32);delta[axis,0]=h
        J.append(((compose(chain,points+delta)-compose(chain,points-delta))/(2*h)).T)
    a=np.stack(J,axis=-1)
    det=np.linalg.det(a)
    result={'submaps':len(chain),'max_bound':max(b for _,_,_,b in chain),'min_det':float(det.min()),'p01_det':float(np.quantile(det,.01)),
            'median_det':float(np.median(det)),'p99_det':float(np.quantile(det,.99)),'max_det':float(det.max()),
            'nonpositive_sample_count':int(np.sum(det<=0)),
            'rms_det_error':float(np.sqrt(np.mean((det-1)**2))),
            'sample_count':len(det)}
    assert np.all(det>0)
    Path('chain-check.json').write_text(json.dumps(result,indent=2));print(result)
if __name__=='__main__':verify()

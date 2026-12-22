"""Portable float32 trajectory data for the separate local WebGL witness."""
from pathlib import Path
import argparse,json
import numpy as np
ROOT=Path(__file__).resolve().parent
def pack(src):
    info=json.loads((src/'metrics.json').read_text())
    for name,v in info['variants'].items():
        data=np.load(src/(name+'.npz'))
        f=np.asarray(data['frames'],dtype='<f4');r=np.asarray(data['radii'],dtype='<f4')
        assert f.ndim==3 and f.shape[1:]==(len(r),7)
        assert np.isfinite(f).all() and np.isfinite(r).all()
        (src/(name+'.bin')).write_bytes(r.tobytes()+f.tobytes())
    meta={'n':info['parameters']['n'],'fps':info['parameters']['fps'],
          'variants':{k:{'frames':v['frames'],'mu':v['mu'],'max_radius_by_frame':[s['rmax'] for s in v['stats']]} for k,v in info['variants'].items()}}
    (src/'meta.json').write_text(json.dumps(meta))
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--src',type=Path,default=ROOT/'generated-cal');pack(p.parse_args().src)

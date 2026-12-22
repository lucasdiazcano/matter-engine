"""Image-level checks on actual decoded/captured WebGL pixels."""
import argparse,json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt,binary_erosion,gaussian_filter

def load(p):
    return np.array(Image.open(p).convert('RGB'),dtype=np.float32)
def mask(im):
    bg=im[0,0]
    return np.max(abs(im-bg),axis=-1)>5
def compare(a,b):
    ma,mb=mask(a),mask(b);union=ma|mb;inter=ma&mb
    if not union.any():return dict(iou=1,union_pixels=0)
    ea=ma^binary_erosion(ma);eb=mb^binary_erosion(mb)
    d1=distance_transform_edt(~eb)[ea];d2=distance_transform_edt(~ea)[eb]
    err=np.mean(abs(a-b),axis=-1)
    return dict(iou=float(inter.sum()/union.sum()),union_pixels=int(union.sum()),ref_pixels=int(ma.sum()),candidate_pixels=int(mb.sum()),
                reference_only=int((ma&~mb).sum()),candidate_only=int((mb&~ma).sum()),
                rgb_mae_union=float(err[union].mean()),rgb_mae_common=float(err[inter].mean()),
                symmetric_boundary_p95_px=float(np.percentile(np.r_[d1,d2],95)),symmetric_boundary_max_px=float(max(d1.max(),d2.max())))
def main():
    p=argparse.ArgumentParser();p.add_argument('proof',type=Path);args=p.parse_args();d=args.proof
    r=[]
    for size in ('480x270','960x540','540x960'):
        for n in (48,96):
            ref=load(d/f'bench-barkley{n}-flying-{size}.png')
            for kind in ('tet','edge','ray'):
                q=d/f'bench-barkley{n}-{kind}-{size}.png'
                if q.exists():r.append(dict(res=size,n=n,mode=kind,**compare(ref,load(q))))
        r.append(dict(res=size,n=48,mode='coarse_flying_vs_native96',**compare(load(d/f'bench-barkley96-flying-{size}.png'),load(d/f'bench-barkley48-flying-{size}.png'))))
    ref=load(d/'bench-barkley96-flying-960x540.png')
    for step in (48,96,192,256):
        r.append(dict(res='960x540',n=96,mode=f'ray-{step}',**compare(ref,load(d/f'ray-steps-{step}.png'))))
    # Compare the same geometry, different optical normals. A small
    # high-pass score in a fixed inner-surface mask is a visual diagnostic,
    # not a universal perceptual quality metric.
    raw=load(d/'filter-barkley96.png');inner=binary_erosion(mask(raw),iterations=5);scores=[]
    for name in ('barkley96','barkley96-s050','barkley96-s085','barkley96-s120'):
        im=load(d/f'filter-{name}.png');y=im@np.array([.2126,.7152,.0722]);hp=y-gaussian_filter(y,1)
        scores.append(dict(name=name,mask_iou=compare(raw,im)['iou'],highpass_rms_interior=float(np.sqrt(np.mean(hp[inner]**2)))))
    hybrid=[]
    ref=load(d/'hybrid-barkley96-s085.png')
    for k in (0,2,4):
        im=load(d/f'hybrid-barkley96-nb{k}.png');hybrid.append(dict(halo=k,**compare(ref,im)))
    (d/'image-comparison.json').write_text(json.dumps(dict(comparisons=r,normal_filter=scores,hybrid=hybrid),indent=2)+'\n')
    print(json.dumps(dict(comparisons=r,normal_filter=scores,hybrid=hybrid),indent=2))
if __name__=='__main__':main()

"""Materialize the decoded narrow-band payload into actual browser textures."""
from pathlib import Path
import argparse,json
import numpy as np
from scipy.ndimage import maximum_filter,gaussian_filter
from narrow_band import edge_mask,encode,decode

def main():
    p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('root',type=Path);a=p.parse_args()
    n=96;src=a.root/'barkley96';out=[]
    fields=[np.fromfile(a.source/f'state-{i:04d}.f32',dtype='<f4').reshape(2,n,n,n) for i in (39,40,41,42)]
    u=[f[0].astype('<f2').astype(np.float32) for f in fields]
    for halo in (0,2,4):
        d=a.root/f'barkley96-nb{halo}';d.mkdir(exist_ok=True);sizes=[]
        for i in (10,11):
            j=i-9
            m=edge_mask(u[j-1],u[j])|edge_mask(u[j],u[j+1])
            if halo:m=maximum_filter(m,size=2*halo+1,mode=('wrap','nearest','nearest'))
            payload=encode(u[j],fields[j][1],m)
            x,v,m2=decode(payload,n);sizes.append(len(payload))
            # Match the actual GPU half-texture format. No change at
            # any possible crossing node; low/high quantizer is sign-safe.
            q=x.astype('<f2').astype(np.float32)
            assert np.array_equal(q[m],u[j][m]) and np.array_equal(q>=.5,u[j]>=.5)
            sm=gaussian_filter(q,.85,mode=('wrap','nearest','nearest'))
            dz,dy,dx=np.gradient(sm,2/(n-1),edge_order=2)
            np.stack((q,dx,dy,dz),axis=-1).astype('<f2').tofile(d/f'state-{i:03d}.f16')
            v.astype('<f2').tofile(d/f'recovery-{i:03d}.f16')
        for name in ('meta.json','pair-010.u32','fedge-999.u32','findex-999.u32'):
            if not (d/name).exists():(d/name).symlink_to((src/name).resolve())
        out.append(dict(halo=halo,pair_payload_bytes=sum(sizes)))
    print(json.dumps(out,indent=2))
if __name__=='__main__':main()

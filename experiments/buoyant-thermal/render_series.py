"""Render one native solver state per output frame. No temporal interpolation."""
import argparse,json,subprocess,tempfile,time
from pathlib import Path
import numpy as np
from PIL import Image
from schlieren import images

def run(root,out,size,scale,sigma,step):
    conf=json.loads((root/"config.json").read_text())
    n=conf["n"];N=conf["frames"]
    out.mkdir(exist_ok=False,parents=True)
    for f in range(N):
        q=np.load(root/f"{f:03d}.npy")
        assert q.shape==(2,n,n,n) and np.isfinite(q).all() and q.min()>=-2e-6
        with tempfile.TemporaryDirectory(dir=out) as d:
            temp=Path(d)
            raw=temp/"q.raw";q.astype("<f4").tofile(raw)
            col=temp/"col.raw";grad=temp/"grad.raw";ppm=temp/"p.ppm"
            subprocess.run(["./volume",str(n),str(raw),str(ppm),str(size),str(sigma),str(scale),str(step),str(col),str(grad)],
                           check=True,stdout=subprocess.DEVNULL)
            Image.open(ppm).save(out/f"vol-{f:03d}.png",compress_level=3)
            c=np.fromfile(col,dtype="<f4").reshape(size,size);g=np.fromfile(grad,dtype="<f4").reshape(size,size)
            rgb,k,_=images(c,scale,.22,g)
            rgb.save(out/f"sch-{f:03d}.png",compress_level=3);k.save(out/f"knife-{f:03d}.png",compress_level=3)
        if f%10==0 or f==N-1:print(root.name,f,flush=True)
    (out/"render-config.json").write_text(json.dumps(dict(source=conf,size=size,scale=scale,sigma=sigma,step=step),indent=2))

if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("root",type=Path);p.add_argument("out",type=Path)
    p.add_argument("--size",type=int,default=600);p.add_argument("--scale",type=float,default=5.3)
    p.add_argument("--sigma",type=float,default=5.3);p.add_argument("--step",type=float,default=.024)
    a=p.parse_args();start=time.monotonic();run(a.root,a.out,a.size,a.scale,a.sigma,a.step);print("elapsed",time.monotonic()-start)

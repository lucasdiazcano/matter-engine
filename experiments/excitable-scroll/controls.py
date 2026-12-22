"""Independent precision, roundness and optical quadrature controls."""
from __future__ import annotations
import argparse,json,os,subprocess,tempfile,math
from pathlib import Path
import numpy as np
from scipy.integrate import solve_ivp
from PIL import Image
from analysis import state
from compare import outer_radius


def precision(bindir):
    ref=solve_ivp(lambda t,y:[y[0]*(1-y[0])*(y[0]-(y[1]+.05)/.55)/.02,y[0]-y[1]],(0,2),(.75,.1),rtol=1e-12,atol=1e-14).y[:,-1]
    out={}
    with tempfile.TemporaryDirectory() as tmp:
        for kind in ("single","double","isotropic"):
            out[kind]=[]
            for k,dt in enumerate([.006,.003,.0015,.00075]):
                d=Path(tmp)/f"{kind}-{k}"
                subprocess.run([str(bindir/f"barkley-{kind}"),"16","5","0","2",str(dt),"3","homogeneous",str(d)],env=dict(os.environ,OMP_NUM_THREADS="2"),check=True,stdout=subprocess.DEVNULL)
                v=np.array(state(d,2))[:,0,0,0]
                out[kind].append(dict(dt=dt,u=float(v[0]),v=float(v[1]),max_abs_error=float(np.max(abs(v-ref)))))
    return dict(reference=ref.tolist(),results=out)


def disk(root):
    result={}
    for n in (48,64,96,128,192):
        for stencil in (7,19):
            path=root/f"disk{stencil}-{n}"
            if not (path/"timing.json").exists():continue
            rows=[]
            for k in (0,10,20,30,40):
                u=state(path,k)[0,0];r=outer_radius(u,720)
                rows.append(dict(frame=k,time=k*.05,mean_radius=float(r.mean()),radius_std=float(r.std()),
                    axis_minus_diagonal=float(r[[0,180,360,540]].mean()-r[[90,270,450,630]].mean()),radius_range=float(np.ptp(r))))
            result[f"{stencil}-{n}"]=dict(states=rows,timing=json.loads((path/"timing.json").read_text()))
    for n in (48,64,96,128,192):
        a,b=result.get(f"7-{n}"),result.get(f"19-{n}")
        if a and b:
            s1=a["states"][-1]["radius_std"];s2=b["states"][-1]["radius_std"]
            b["roundness_reduction_fraction"]=1-s2/s1
    return result


def optics(root):
    rows=[]
    for k in (20,55,90):
        a=np.array(Image.open(root/"volume-scroll"/f"volume-{k:04d}.ppm"),dtype=float)
        b=np.array(Image.open(root/"volume-ref"/f"volume-{k:04d}.ppm"),dtype=float)
        e=np.abs(a-b);mask=np.max(np.abs(b-b[0,0]),axis=-1)>15
        rows.append(dict(frame=k,mean_rgb_error=float(e.mean()),foreground_mae=float(e[mask].mean()) if mask.any() else None,max_error=float(e.max())))
    return rows


if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("root",type=Path);p.add_argument("bindir",type=Path)
    a=p.parse_args();r=a.root
    for name,f in (("precision",lambda:precision(a.bindir.resolve())),("disk-metrics",lambda:disk(r)),("volume-step-metrics",lambda:optics(r))):
        data=f();(r/(name+".json")).write_text(json.dumps(data,indent=2)+"\n")
        print(name,flush=True)

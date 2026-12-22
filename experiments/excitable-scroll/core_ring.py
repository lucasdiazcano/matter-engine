"""Independent core-centered winding diagnostic, no fabricated filament paths."""
import argparse,json,math
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates
from analysis import state,parameters,winding


def measurement(path,radius):
    p=parameters(path);u,v=state(path,p["snapshots"]-1);q=winding(u,v,p["a"],p["b"])
    nz,n,_=u.shape;centers=[]
    for plane in q:
        a=np.argwhere(plane!=0)
        if len(a)!=1:return dict(radius=radius,winding=None,reason="not exactly one core per plane")
        centers.append(a[0]+.5)
    centers=np.asarray(centers);theta=np.arange(192)*math.tau/192;s=radius*n/40
    y=centers[:,0,None]+s*np.sin(theta);x=centers[:,1,None]+s*np.cos(theta)
    if min(x.min(),y.min())<0 or max(x.max(),y.max())>n-1:return dict(radius=radius,winding=None,reason="ring intersects lateral boundary")
    z=np.broadcast_to(np.arange(nz)[:,None],x.shape)
    a=map_coordinates(u,np.stack((z,y,x)),order=1,mode="nearest")
    h=np.mean(a*np.exp(1j*theta),axis=1);amp=np.abs(h)
    result=dict(radius=radius,min_amplitude=float(amp.min()),winding=None)
    if amp.min()>=.005:
        angles=np.angle(h)
        result["winding"]=int(np.rint(np.sum((np.roll(angles,-1)-angles+math.pi)%math.tau-math.pi)/math.tau))
    else:result["reason"]="angular harmonic amplitude below gate"
    return result


if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("root",type=Path);p.add_argument("out",type=Path);a=p.parse_args()
    result={n:[measurement(a.root/n,r) for r in (4.,7.,10.)] for n in ("scroll","coarse","fine","fine144","halfdt","iso96","iso144","twist2","twist2-fine","twist2-halfdt","iso-twist2")}
    a.out.write_text(json.dumps(result,indent=2)+"\n")
    print(json.dumps(result,indent=2))

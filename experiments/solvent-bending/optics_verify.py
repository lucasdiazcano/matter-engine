"""Independent float64 CPU ray/rounded-solid oracle vs actual WebGL chord pixels."""
from pathlib import Path
import argparse,json,math
import numpy as np
from scipy.optimize import brentq
from scipy.ndimage import binary_erosion
from PIL import Image

def norm(v):return v/np.linalg.norm(v)
def inverse(p,stretch,k):
    p=np.asarray(p,dtype=float);x,y,z=np.moveaxis(p,-1,0)
    if abs(k)<1e-12:return x/stretch,y,z
    R=stretch/k
    rho=np.hypot(x,z+R)
    zr=np.sign(R)*(x*x+z*z+2*R*z)/(rho+abs(R))
    s=np.arctan2(np.sign(R)*x,np.sign(R)*(z+R))/k
    return s,y,zr
def distance(p,stretch,k,L=22.,W=5.,r=.14):
    s,y,z=inverse(p,stretch,k);q1=abs(y)-(W/2-r);q2=abs(z)-(.5-r)
    cross=np.hypot(np.maximum(q1,0),np.maximum(q2,0))+np.minimum(np.maximum(q1,q2),0)-r
    return np.maximum(cross,abs(s)-L/2)
def normal(p,stretch,k):
    # Independent centered numerical derivative of the implicit surface.
    e=1e-5;diff=[]
    for i in range(3):
        d=np.zeros(3);d[i]=e
        diff.append((distance(p+d,stretch,k)-distance(p-d,stretch,k))/(2*e))
    return norm(np.array(diff))
def first_cross(p,d,stretch,k,entry=True,limit=80.,step=.01):
    ts=np.linspace(0,limit,int(limit/step)+1)
    v=distance(p[None,:]+ts[:,None]*d,stretch,k)
    ix=np.flatnonzero(((v[:-1]>0)&(v[1:]<=0)) if entry else ((v[:-1]<0)&(v[1:]>=0)))
    if not len(ix):return None
    a,b=ts[ix[0]],ts[ix[0]+1]
    return brentq(lambda t:float(distance(p+t*d,stretch,k)),a,b,xtol=1e-12)
def refract(d,n,eta):
    c=np.dot(d,n);disc=1-eta*eta*(1-c*c)
    return None if disc<0 else eta*d-(eta*c+math.sqrt(disc))*n
def main():
    p=argparse.ArgumentParser();p.add_argument('data',type=Path);p.add_argument('proof',type=Path);p.add_argument('--portrait',action='store_true');a=p.parse_args()
    data=json.loads((a.data/'states.json').read_text());rng=np.random.default_rng(621);rows=[]
    V=norm(np.array([.55,-1.,.65] if a.portrait else [.28,-1.,.44]));right=norm(np.cross([0,0,1],V));up=np.cross(V,right)
    w,h=(960,620) if a.portrait else (900,650);scale=13.35;center=np.array([0.,0.,-2.4]);direction=-V
    for mode in ('one','both'):
        for frame in ([0,47,143] if a.portrait or mode=='both' else [0,24,47,90,143]):
            di=np.asarray(Image.open(a.proof/f'{mode}-{frame}-diagnostic.png').convert('RGB')).astype(int)
            pix=np.asarray(Image.open(a.proof/f'{mode}-{frame}-chord.png').convert('RGB')).astype(int)
            green=(di[...,0]<20)&(di[...,1]>240)&(di[...,2]<20);yellow=(di[...,0]>240)&(di[...,1]>150)&(di[...,2]<20)
            candidates=np.argwhere(binary_erosion(green|yellow,iterations=5))
            selected=candidates[rng.choice(len(candidates),min(120,len(candidates)),replace=False)]
            model=data['cases'][mode];stretch=model['stretch'][frame];k=model['kappa'][frame]
            errors=[];unresolved=0;edge=[]
            for py,px in selected:
                x=(px+.5)/w*2-1;y=1-(py+.5)/h*2
                origin=center+right*x*scale+up*y*scale*h/w+V*40
                t=first_cross(origin,direction,stretch,k)
                if t is None:unresolved+=1;continue
                entry=origin+t*direction;n=normal(entry,stretch,k)
                vit=refract(direction,n,1/1.34)
                if vit is None:unresolved+=1;continue
                q=entry+.001*vit;length=first_cross(q,vit,stretch,k,entry=False,limit=32.,step=.005)
                if length is None:unresolved+=1;continue
                rgb=pix[py,px];code=int(rgb[0]*65536+rgb[1]*256+rgb[2])
                got=code/16777214*32
                errors.append(abs(got-length))
                _,yy,zz=inverse(entry,stretch,k)
                edge.append(abs(yy)>2.36 and abs(zz)>.36)
            err=np.asarray(errors);ed=np.asarray(edge,dtype=bool)
            rows.append(dict(mode=mode,frame=frame,selected=len(selected),cpu_unresolved=unresolved,compared=len(errors),
                         median=float(np.median(err)),p95=float(np.percentile(err,95)),max=float(err.max()),
                         flat_n=int((~ed).sum()),flat_p95=float(np.percentile(err[~ed],95)),
                         rounded_n=int(ed.sum()),rounded_p95=float(np.percentile(err[ed],95)) if np.any(ed) else None))
    (a.proof/'chord-validation.json').write_text(json.dumps(rows,indent=2)+'\n');print(json.dumps(rows,indent=2))
if __name__=='__main__':main()

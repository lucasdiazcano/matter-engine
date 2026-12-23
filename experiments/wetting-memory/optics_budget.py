"""Independent scalar ray-energy audit of the analytic spherical-cap optics.

Tracks unabsorbed scalar energy at exact interfaces, including rays that
reach opaque substrate or exit toward air. This is *not* brightness; it
isolates the truncation residual. Camera rays and cap data as in lab.
"""
from math import sqrt
import numpy as np,json
from pathlib import Path
D=np.array([0,.927184,-.374607]);D/=np.linalg.norm(D)
UP=np.array([0,.374607,.927184]);UP/=np.linalg.norm(UP)
N1=1.;N2=1.333

def sphere(o,d,c,r):
    rel=o-c;b=rel@d;h=b*b-rel@rel+r*r
    return (-b-sqrt(h),-b+sqrt(h)) if h>=0 else (float('inf'),float('inf'))
def plane(o,d):return -o[2]/d[2] if d[2]<-1e-8 else float('inf')
def refract(d,n,n1,n2):
    ci=float(np.clip(-d@n,0,1));eta=n1/n2;ct2=1-eta**2*(1-ci*ci)
    if ct2<=0:return None,1.
    ct=sqrt(ct2);r=d*eta+(eta*ci-ct)*n
    rs=(n1*ci-n2*ct)/(n1*ci+n2*ct);rp=(n2*ci-n1*ct)/(n2*ci+n1*ct)
    return r,.5*(rs*rs+rp*rp)
def path(row,o,bounces):
    c=np.array([0.,0.,row['h']-row['R']]);r=row['R'];t,_=sphere(o,D,c,r)
    if not 0<t<plane(o,D):return None
    hit=o+D*t;n=(hit-c)/r;d,F=refract(D,n,N1,N2)
    if d is None:return (1.,0.,0.,0.)
    left=1-F;air=F;floor=0.;gap_tir=0.;o=hit+d*.0001
    for _ in range(bounces):
        _,t=sphere(o,d,c,r);g=plane(o,d)
        if 0<g<t:
            floor+=left
            if -d[2]<sqrt(1-(N1/N2)**2):gap_tir+=left
            left=0;break
        if not 0<t<20:break
        hit=o+d*t;n=(hit-c)/r
        _,F=refract(d,-n,N2,N1);air+=left*(1-F);left*=F
        d=d-2*(d@n)*n;o=hit+d*.0001
    return air,floor,left,gap_tir

def check(data):
    out=[]
    fixtures=[(i,j,row) for i in (0,24,86,145,192) for j,row in enumerate(data["frames"][i]["rows"])]
    from model import radius,cap,pi
    q=cap(.36e-9,radius(.36e-9,160*pi/180))
    fixtures.append(("outside_demo_160deg",0,dict(h=q.h*1000,R=q.R*1000)))
    for i,j,row in fixtures:
        vals={k:[] for k in (2,4,8)};base_energy=gap_tir_energy=0.
        for x in np.linspace(-.83,.83,55):
            for y in np.linspace(-.4,.45,35):
                o=np.array([x,0.,.30])+UP*y-D*4
                for k in vals:
                    p=path(row,o,k)
                    if p is not None:
                        assert abs(sum(p[:3])-1)<1e-10
                        vals[k].append(p[2])
                        if k==2:base_energy+=p[1];gap_tir_energy+=p[3]
        out.append(dict(frame=i,drop=j,rays=len(vals[2]),base_energy_fraction_hypothetical_air_gap_TIR=gap_tir_energy/base_energy if base_energy else 0.,residual={str(k):dict(mean=float(np.mean(a)),p95=float(np.percentile(a,95)),max=float(max(a))) for k,a in vals.items()}))
    return out
if __name__=="__main__":
    import sys
    data=json.loads(Path("data.json").read_text());r=check(data)
    Path(sys.argv[1]).write_text(json.dumps(r,indent=2)+"\n")
    print([(x['frame'],x['drop'],[round(x['residual'][str(k)]['mean'],5) for k in (2,4,8)]) for x in r])

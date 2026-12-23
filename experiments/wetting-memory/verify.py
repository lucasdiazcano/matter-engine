import json
import numpy as np
from scipy.integrate import quad
from scipy.optimize import brentq
from pathlib import Path
from model import *
rng=np.random.default_rng(4282)
cases=[]
def check(model,load):
    h=model.history(load)
    errV=errH=errA=0.;work=diss=0.
    initial=h.states[0].energy(GAMMA,model.young)
    for i,((t0,v0),(t1,v1)) in enumerate(zip(load,load[1:])):
        old=h.states[i];new=h.states[i+1]
        da=new.area_wet-old.area_wet
        limit=model.advancing if da>=0 else model.receding
        diss+=GAMMA*(cos(model.young)-cos(limit))*da
        # Pressure work integrated in volume, split at depinning threshold.
        if v0!=v1:
            depin=old.a**3*factor(limit)
            points=[depin] if min(v0,v1)<depin<max(v0,v1) else None
            w=quad(lambda x:model.project(x,old.a).pressure(GAMMA),v0,v1,points=points,epsabs=1e-16,epsrel=1e-11)[0]
            work+=w
        for t in np.linspace(t0,t1,17):
            q,_=h.sample(float(t));a=q.a
            # Independent integration of circular slices of the sphere.
            zc=q.h-q.R
            v=quad(lambda z:pi*(q.R**2-(z-zc)**2),0,q.h,epsabs=1e-20)[0]
            errV=max(errV,abs(v/q.volume-1))
            # Root of independent cross-section integral in dimensionless h/a.
            def fun(x):
                R=(1+x*x)/(2*x);zc=x-R
                return quad(lambda k:pi*(R*R-(k-zc)**2),0,x,epsabs=1e-12)[0]-q.volume/a**3
            root=brentq(fun,1e-5,20,xtol=1e-12)
            errH=max(errH,abs(root-q.h/a))
            errA=max(errA,max(model.receding-q.theta,q.theta-model.advancing,0))
    delta=h.states[-1].energy(GAMMA,model.young)-initial
    return dict(volume_error=errV,height_ratio_error=errH,angle_violation=errA,
                work_J=work,energy_change_J=delta,dissipation_J=diss,energy_residual_J=abs(work-delta-diss))
for i in range(48):
    y=rng.uniform(45,105)*pi/180;r=y-rng.uniform(0,25)*pi/180;a=y+rng.uniform(0,25)*pi/180
    vol=rng.uniform(.04,.22)*1e-9
    load=((0,vol),(1,vol*rng.uniform(1.2,4)),(2,vol*rng.uniform(.2,.8)),(3,vol*1.1),(4,vol))
    cases.append(check(Wetting(r,y,a),load))
assert max(x['volume_error'] for x in cases)<2e-12
assert max(x['height_ratio_error'] for x in cases)<1e-9
assert max(x['energy_residual_J'] for x in cases)<1e-14
assert min(x['dissipation_J'] for x in cases)>-1e-14
hist=[m.history(LOAD) for m in MODELS]
frames=[];max_Bo=0
for i in range(193):
    t=i/24;rows=[]
    for h in hist:
        q,state=h.sample(t);max_Bo=max(max_Bo,1000*9.81*q.R*q.R/GAMMA)
        rows.append(dict(a=q.a*1000,h=q.h*1000,R=q.R*1000,theta=q.theta*180/pi,
                         pressure=q.pressure(GAMMA),state=state))
    frames.append(dict(t=t,volume=hist[0].sample(t)[0].volume*1e9,rows=rows))
demo=[check(m,LOAD) for m in MODELS]
data=dict(frames=frames,load=LOAD,young=70,advancing=100,receding=45,
          final=demo,max_Bo=max_Bo)
Path("data.json").write_text(json.dumps(data,separators=(",",":")))
summary=dict(cases=cases,demo=demo,max_volume_error=max(x['volume_error'] for x in cases),max_height_error=max(x['height_ratio_error'] for x in cases),max_energy_residual_J=max(x['energy_residual_J'] for x in cases),max_Bo=max_Bo)
Path("verification.json").write_text(json.dumps(summary,indent=2)+"\n")
print({k:v for k,v in summary.items() if k!="cases"})

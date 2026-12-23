import numpy as np,json,math,time
from scipy.integrate import quad
from scipy.interpolate import interp1d
from capillary import Tube, Fluid
from pathlib import Path
rng=np.random.default_rng(902)
L=.006
k=np.linspace(0,L,25)
fluid=Fluid(.12,.035,30)
tubes=[]
for i in range(12):
    # Slowly taper, then a smooth constriction; physically distinct channels.
    phase=rng.uniform(0,2*np.pi)
    r=(105+24*np.sin(2*np.pi*k/L+phase)+13*np.cos(4*np.pi*k/L+phase*.7))
    throat=rng.uniform(.22,.78)
    r*=1-rng.uniform(.27,.53)*np.exp(-((k/L-throat)/.10)**2)
    r*=rng.uniform(.87,1.14)
    tubes.append(Tube(k,r*1e-6,fluid))
control=[t.uniform_volume_control() for t in tubes]
# Independent adaptive quadrature nested in x. Split at actual radius knots.
start=time.perf_counter()
err=[];res=[];mass=[];max_slope=0
for t in tubes:
    max_slope=max(max_slope,max(abs((b-a)/(v-u)) for a,b,u,v in zip(t.r,t.r[1:],t.x,t.x[1:])))
    radius=lambda x: float(np.interp(x,t.x,t.r))
    def R(x):
        return quad(lambda s:radius(s)**-4,0,x,points=[v for v in t.x if 0<v<x],epsrel=1e-10)[0]
    for x in np.linspace(.0003,L,8):
        ref=4*fluid.viscosity/fluid.drive*quad(lambda s:radius(s)**3*R(s),0,x,points=[v for v in t.x if 0<v<x],epsrel=1e-9)[0]
        I,V,T,r=t.at_x(x);err.append(abs(T-ref)/ref);res.append(abs(I-R(x))/I)
        # volume derivative agrees with flow away from knots and endpoints
        if x<L:
            h=T*1e-5
            mass.append(abs((t.at_x(t.front(T+h))[1]-t.at_x(t.front(T-h))[1])/(2*h)/t.flux(x)-1))
end=time.perf_counter()
Tmax=max(t.T[-1] for t in tubes+control)
times=np.linspace(0,Tmax,247)
def sample(ts,models):
    return [[t.front(float(s))*1e3 for t in models]for s in ts]
front=sample(times,tubes);base=sample(times,control)
def fractions(ts,models):
    return [sum(t.at_x(t.front(float(s)))[1] for t in models)/sum(t.V[-1] for t in models) for s in ts]
f=fractions(times,tubes);g=fractions(times,control)
# Compare model controls with identical total pore volume. Endpoint arrival error & wet front.
metrics={"max_time_rel_err":max(err),"max_resistance_rel_err":max(res),"max_flux_volume_rel_err":max(mass),"reference_seconds":end-start,"max_radius_slope":max_slope,
"max_bond_number":1000*9.81*max(max(t.r) for t in tubes)**2/fluid.tension,
"fill_times_s":[t.T[-1] for t in tubes],"control_fill_times_s":[t.T[-1] for t in control],
"mean_control_arrival_abs_relative_error":float(np.mean([abs(c.T[-1]-t.T[-1])/t.T[-1] for t,c in zip(tubes,control)])),
"max_front_diff_mm":float(np.max(np.abs(np.array(front)-np.array(base)))),
"max_bundle_saturation_difference":float(np.max(np.abs(np.array(f)-np.array(g)))),"total_pore_volume_ul":sum(t.V[-1] for t in tubes)*1e9,
"duration_s":Tmax,"sample_count":len(times)}
data={"fluid":fluid.__dict__,"x_mm":list(k*1e3),"radius_mm":[list(np.array(t.r)*1e3) for t in tubes],"control_radius_mm":[t.r[0]*1e3 for t in control],"times":list(times),"front_mm":front,"control_front_mm":base,"saturation":f,"control_saturation":g,"metrics":metrics}
Path("data.json").write_text(json.dumps(data,separators=(",",":")))
Path("metrics.json").write_text(json.dumps(metrics,indent=2))
print(json.dumps(metrics,indent=2))

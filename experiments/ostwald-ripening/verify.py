import json
import numpy as np
from scipy.integrate import solve_ivp
from pathlib import Path
root=Path('../evidence')
def reference(q,T):
 q=np.array(q,float); alive=np.arange(len(q));time=0; segments=[];events=[]
 while time<T-1e-12 and len(alive)>1:
  def rhs(t,y):
   r=np.cbrt(np.maximum(0,y));return 3*(r/r.mean()-1)
  def hit(t,y): return np.min(y)
  hit.terminal=True;hit.direction=-1
  sol=solve_ivp(rhs,(time,T),q[alive],method='DOP853',rtol=2e-11,atol=3e-13,max_step=.02,events=hit,dense_output=True)
  if not sol.success:raise RuntimeError(sol.message)
  segments.append((time,sol.t[-1],alive.copy(),sol.sol,q.copy()));time=sol.t[-1];q[alive]=sol.y[:,-1]
  if time<T-1e-12:
   died=alive[np.argmin(q[alive])];events.append((time,int(died)));q[died]=0;alive=alive[alive!=died]
 def sample(t):
  for a,b,ids,f,base in segments:
   if a-1e-12<=t<=b+1e-12:
    out=base.copy();out[ids]=np.maximum(0,f(np.clip(t,a,b)));return out
  return q
 return sample,events
results=[]
for case in json.loads((root/'ensemble.json').read_text()):
 f,e=reference(case['q'],6)
 rec={'seed':case['seed']}
 for name in ['coarse','fine']:
  s=case[name];err=max(np.max(np.abs(np.array(fr['q'])-f(fr['t']))) for fr in s['frames'])
  ids=[x['i'] for x in s['events']];assert ids==[j for _,j in e]
  rec[name]={'volume_coordinate_max_error':float(err),'max_extinction_time_error':max(abs(a['t']-b[0]) for a,b in zip(s['events'],e))}
 results.append(rec)
s=json.loads((root/'model.json').read_text());f,e=reference(s['q'],18)
m=s['sim'];err=max(np.max(np.abs(np.array(fr['q'])-f(fr['t']))) for fr in m['frames'])
refmass=sum(s['q']);mass=max(abs(sum(x['q'])-refmass)/refmass for x in m['frames'])
a0=sum(np.cbrt(s['q'])**2);a1=sum(np.cbrt(m['frames'][-1]['q'])**2)
p=np.array(s['pos']);r=np.array(s['maxR']);dist=np.linalg.norm(p[:,None]-p[None,:],axis=-1)-r[:,None]-r[None,:];np.fill_diagonal(dist,np.inf)
assert np.min(dist)>.44
mask=np.array(m["frames"][-1]["q"])>0;pr=p[mask,:2];rr=r[mask];projected=np.linalg.norm(pr[:,None]-pr[None,:],axis=-1)-rr[:,None]-rr[None,:];np.fill_diagonal(projected,np.inf);assert projected.min()>.45
res={'ensemble':results,'witness':{'count_initial':len(s['q']),'count_final':sum(np.array(m['frames'][-1]['q'])>0).item(),'volume_relative_error':mass,'surface_area_initial':a0,'surface_area_final':a1,'area_reduction':1-a1/a0,'max_independent_volume_error':float(err),'max_extinction_error':max(abs(a['t']-b[0]) for a,b in zip(m['events'],e)),'min_geometric_clearance':float(np.min(dist)),'min_survivor_projection_clearance':float(projected.min())}}
assert max(x['fine']['volume_coordinate_max_error'] for x in results)<.01
assert err<.01 and mass<1e-12
(root/'numerical.json').write_text(json.dumps(res,indent=2));print(json.dumps(res['witness'],indent=2));print('max coarse/fine:',*[max(x[k]['volume_coordinate_max_error'] for x in results) for k in ['coarse','fine']])

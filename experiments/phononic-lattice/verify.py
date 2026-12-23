"""Independent SciPy integration and complex steady-state transfer solve."""
import json,sys,math
from pathlib import Path
import numpy as np
from scipy.integrate import solve_ivp
from scipy.linalg import solve_banded
p=Path(sys.argv[1]);r=json.loads((p/'trajectory.json').read_text());N=96
out={}
for kind,z in r.items():
 m=np.full(N,2.5) if kind=='uniform' else np.tile([1.,4.],N//2)
 c=.9*np.maximum(0,(np.arange(N)-(N-24))/23)**3
 def boundary(t):
  q=np.clip(t/24,0,1)
  return .18*q**3*(10-15*q+6*q*q)*np.sin(t)
 def f(t,s):
  u=s[:N];v=s[N:];prev=np.r_[boundary(t),u[:-1]];nxt=np.r_[u[1:],0]
  return np.r_[v,(prev+nxt-2*u-c*v)/m]
 ts=np.array(z['short']['times']);s=solve_ivp(f,[0,120],np.zeros(2*N),rtol=2e-10,atol=2e-12,t_eval=ts,method='DOP853')
 assert s.success
 actual=np.array(z['short']['snapshots']);fine=np.array(z['comparison']['snapshots'])
 err=np.max(abs(actual-s.y[:N].T));ef=np.max(abs(fine-s.y[:N].T))
 # Complex harmonic e^(it) with real drive amplitude .18, solve steady
 band=np.zeros((3,N),complex);band[0,1:]=-1;band[1]=2-m+1j*c;band[2,:-1]=-1
 rhs=np.zeros(N,complex);rhs[0]=.18
 harm=solve_banded((1,1),band,rhs)
 st=z['steady'];t=np.array(st['times']);u=np.array(st['snapshots'])
 X=np.column_stack([np.sin(t),np.cos(t),np.ones_like(t)])
 coef=np.linalg.lstsq(X,u,rcond=None)[0];amp=np.hypot(coef[0],coef[1])
 # late transient in finite chain, compare absolute amplitude, including forbidden region
 assert err<.002 and ef<err*.35
 rel_energy=z['short']['maxResidual']/z['short']['maxE']
 assert rel_energy<.001
 amp_error=np.max(abs(amp[:28]-abs(harm[:28])))
 assert amp_error<.01
 out[kind]=dict(max_error_dt02=float(err),max_error_dt01=float(ef),max_energy_residual_relative=rel_energy,
    steady_fit_max_absolute_error=float(amp_error),harmonic_site24=float(abs(harm[23])),fitted_site24=float(amp[23]),
    harmonic_site4=float(abs(harm[3])),harmonic_site6=float(abs(harm[5])),
    max_site24_time120=float(np.max(abs(actual[:,23]))),work=z['short']['work'],dissipation=z['short']['loss'])
 if kind=='alternating':
  ratio=abs(harm[5]/harm[3]);pred=math.exp(-math.acosh(2))
  out[kind]['cell_ratio']=float(ratio);out[kind]['bloch_ratio']=pred
  assert abs(ratio-pred)<1e-10
out['steady_attenuation_db']=20*math.log10(out['alternating']['harmonic_site24']/out['uniform']['harmonic_site24'])

cases=json.loads((p/'ensemble.json').read_text());worst=0
for z in cases:
 q,m1,m2,k=[z[i] for i in ['q','m1','m2','k']]
 a=-k*(1+np.exp(-1j*q))/np.sqrt(m1*m2)
 matrix=np.array([[2*k/m1,a],[a.conjugate(),2*k/m2]])
 eigen=np.sqrt(np.maximum(0,np.linalg.eigvalsh(matrix)))
 worst=max(worst,float(np.max(abs(eigen-z['omega']))))
assert worst<1e-11
out['bloch_ensemble']={'cases':len(cases),'max_absolute_omega_error':worst,'seed':98312}
print(json.dumps(out,indent=2));(p/'numerics.json').write_text(json.dumps(out,indent=2)+'\n')

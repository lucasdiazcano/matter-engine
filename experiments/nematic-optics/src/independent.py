"""Independent exact Jacobi profile and complex Jones multiplication."""
import json
from pathlib import Path
import numpy as np
from scipy.special import ellipk,ellipj
from scipy.optimize import brentq
from scipy.integrate import quad
from scipy.linalg import norm
import time
t=time.perf_counter()
src=json.loads(Path('evidence/bench.json').read_text())
rows=[]
for case in src['cases']:
 b,n=case['b'],case['n']
 m=0 if b<=1 else brentq(lambda m:ellipk(m)-np.pi*b/2,0,1-1e-15,xtol=1e-15)
 def theta(z):
  return 0. if b<=1 else np.arcsin(np.sqrt(m)*ellipj(np.pi*b*z,m)[0])
 z=np.linspace(0,1,n+1)
 truth=np.array([theta(x) for x in z])
 no,ne=1.52,1.72
 def dne(z):
  q=theta(z)
  return no*ne/np.sqrt(ne**2*np.sin(q)**2+no**2*np.cos(q)**2)-no
 retard=3600*quad(dne,0,1,epsabs=1e-12)[0]
 # Jones product of local eigenmode phases at normal incidence.
 w=np.asarray(case['wavelengths'])
 T=[]
 for lam in w:
  dz=3600/2048
  E=np.array([1,1],dtype=complex)/np.sqrt(2)
  for k in range(2048):
   phase=2*np.pi*dne((k+.5)/2048)*dz/lam
   E[0]*=np.exp(1j*phase)
  T.append(abs(np.dot(np.array([1,-1])/np.sqrt(2),E))**2)
 rows.append(dict(b=b,n=n,err_theta=float(np.max(abs(truth-case['theta']))),
     retardation_nm_error=abs(retard-case['ret']),jones_max_error=float(np.max(abs(np.array(T)-case['T']))),
     free_energy=case['freeEnergy'],boundary_residual=case['boundaryResidual']))
fine=[r for r in rows if r['n']==512]
summary={k:max(r[k] for r in fine) for k in ['err_theta','retardation_nm_error','jones_max_error','boundary_residual']}
assert summary['err_theta']<1e-7 and summary['retardation_nm_error']<.001 and summary['jones_max_error']<1e-6,summary
# Every rendered profile has independent reference at same field & thickness.
d=json.loads(Path('browser/data.json').read_text())
errors=[]
for clip in d['clips']:
 for cell in clip['cells']:
  b=cell['b'];m=0 if b<=1 else brentq(lambda x:ellipk(x)-np.pi*b/2,0,1-1e-15,xtol=1e-15)
  q=np.arcsin(np.sqrt(m)*ellipj(np.pi*b*np.linspace(0,1,17),m)[0]) if b>1 else np.zeros(17)
  errors.append(float(np.max(abs(q-cell['theta']))))
summary['rendered_profile_count']=len(errors);summary['rendered_profile_max_angle_error']=max(errors)
print(summary)
Path('evidence/independent.json').write_text(json.dumps(dict(rows=rows,summary=summary,seconds=time.perf_counter()-t),indent=2))

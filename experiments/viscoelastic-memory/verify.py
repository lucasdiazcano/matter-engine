import json
import numpy as np
from scipy.integrate import solve_ivp,quad
from model import *
from pathlib import Path
# independent stress-controlled ODE in measured macroscopic strain,
# using differentiated constitutive equation, not the exact z recurrence.
def compare(m,knots):
    h=History(m,knots); prev=knots[0][1]/m.e0; err=0.; ep=0.; work=loss=0.
    for (t0,s0),(t1,s1) in zip(knots,knots[1:]):
        slope=(s1-s0)/(t1-t0)
        def ode(t,y):
            s=s0+slope*(t-t0); e=y[0]
            de=(slope+(m.e_m/m.eta)*(s-m.e_eq*e))/m.e0
            # independent Maxwell stress (s-E_eq*e), positive dissipation
            return [de,s*de,(s-m.e_eq*e)**2/m.eta if m.e_m else 0.]
        sol=solve_ivp(ode,(t0,t1),[prev,0,0],method="Radau",rtol=2e-10,atol=1e-13,dense_output=True)
        if not sol.success: raise RuntimeError(sol.message)
        ts=np.linspace(t0,t1,37); ys=sol.sol(ts)
        err=max(err,float(np.max(np.abs(ys[0]-[h.sample(float(t))[1] for t in ts]))))
        # use one-sided interior sample at knot for derivative, quadrature independent from ode
        w=quad(lambda t:h.sample(t)[0]*h.sample(t)[3],t0,t1,epsabs=1e-13)[0]
        d=quad(lambda t:h.sample(t)[4],t0,t1,epsabs=1e-13)[0]
        work+=w;loss+=d
        ep=max(ep,abs(work-loss-(h.sample(t1)[5]-h.sample(knots[0][0])[5])))
        prev=ys[0,-1]
        assert abs(w-ys[1,-1])<2e-10 and abs(d-ys[2,-1])<2e-10,(w,d,ys[:, -1])
    return dict(strain_error=err,energy_error=ep,work=work,dissipation=loss,final_strain=h.sample(knots[-1][0])[1])
cases=[]
for eq in [0,.05,.35,.8,1.]:
 for eta in [.02,.2,1.4,20]:
  for knots in [LOAD,((0,0),(.31,-.02),(1.2,.03),(2.1,-.015),(4.3,0))]:
   cases.append(compare(Solid(eq,1-eq,eta),knots))
assert max(x["strain_error"] for x in cases)<1e-9
assert max(x["energy_error"] for x in cases)<2e-12
demo=[compare(m,LOAD) for m in MATERIALS]
rows=[]
for i in range(192):
    t=i/24
    rows.append(dict(t=t,s=History(MATERIALS[0],LOAD).sample(t)[0],
                     e=[History(m,LOAD).sample(t)[1] for m in MATERIALS],
                     power=[History(m,LOAD).sample(t)[4] for m in MATERIALS]))
data=dict(models=NAMES,load=LOAD,frames=rows,final=demo,validation=dict(cases=len(cases),
    max_strain_error=max(x["strain_error"] for x in cases), max_energy_error=max(x["energy_error"] for x in cases)))
Path("data.json").write_text(json.dumps(data,separators=(",",":")))
Path("verification.json").write_text(json.dumps(dict(cases=cases,demo=demo,summary=data["validation"]),indent=2)+"\n")
print(data["validation"],demo)
# Same keyframe clock, integrate prescribed load on left endpoints.
# A baseline for why the exact update matters independently of render FPS.
baseline=[]
for eq,eta in [(.35,.91),(.35,.02),(.35,.002),(0,1.4)]:
    m=Solid(eq,1-eq,eta);h=History(m,LOAD)
    for fps in (12,24,60):
        z=0.;errors=[]; exact_substep=0.
        # split at stress knots to avoid confusing load clock with integration error
        times=sorted(set([j/fps for j in range(8*fps+1)]+[k[0] for k in LOAD]))
        for a,b in zip(times,times[1:]):
            s0=h.sample(a)[0];s1=h.sample(b)[0]
            z+=(b-a)*(m.b*s0-m.a*z)
            exact_substep=m.ramp(exact_substep,s0,s1,b-a)
            errors.append(abs(m.strain(z,s1)-h.sample(b)[1]))
        baseline.append(dict(equilibrium=eq,eta=eta,fps=fps,euler_max=max(errors),
                             exact_final_error=abs(m.strain(exact_substep,0)-h.sample(8)[1])))
verification=json.loads(Path("verification.json").read_text())
verification["euler_baseline"]=baseline
Path("verification.json").write_text(json.dumps(verification,indent=2)+"\n")
print("baseline",baseline)

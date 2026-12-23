import json,time
from pathlib import Path
import numpy as np
from scipy.integrate import solve_ivp
from scipy.fft import fft,ifft,fftfreq
from darken import Model

out=Path(__file__).resolve().parents[1]/"evidence";out.mkdir(exist_ok=True)
T=1.2; times=np.linspace(0,T,193)

def spectral_reference(model,n):
    x,dx=model.grid(n)
    ks=2*np.pi*fftfreq(2*n,dx)
    def derivative(t,y):
        c=y[:n];mark=y[n]
        phi=model.potential(c)
        phihat=fft(np.r_[phi,phi[::-1]])
        d=ifft(-ks*ks*phihat).real[:n]
        ce=fft(np.r_[c,c[::-1]])
        grad=float(np.sum(1j*ks*ce*np.exp(1j*ks*(mark-x[0]))).real/(2*n))
        v=(model.da-model.db)*grad
        return np.r_[d,v]
    start=time.monotonic()
    r=solve_ivp(derivative,[0,T],np.r_[model.initial(x),0.],method='DOP853',rtol=2e-9,atol=2e-11,
                max_step=.45*dx*dx/max(model.da,model.db),t_eval=times)
    assert r.success
    return dict(x=x,c=r.y[:n,:].T,markers=r.y[n:,:].T,seconds=time.monotonic()-start,nfev=r.nfev)

specs=[("Equal intrinsic diffusivities",.58,.58),("A diffuses faster",1.,.16),("B diffuses faster",.16,1.)]
records=[];render=[]
for name,da,db in specs:
    m=Model(da,db)
    start=time.monotonic();ref=spectral_reference(m,512)
    rec=dict(name=name,da=da,db=db,reference_seconds=ref["seconds"],reference_nfev=ref["nfev"],reference_marker=ref["markers"][-1,0],runs=[])
    for n in [128,256,512]:
        tick=time.monotonic();r=m.simulate(n,times)
        c=r['c'];dx=8/n
        cmp=np.array([np.interp(r['x'],ref['x'],row) for row in ref['c']])
        ck=dict(n=n,steps=r['steps'],seconds=time.monotonic()-tick,
                max_mass_error=float(np.max(abs(c.sum(axis=1)*dx-c[0].sum()*dx))),
                min_c=float(c.min()),max_c=float(c.max()),
                profile_rms=float(np.sqrt(np.mean((c-cmp)**2))),
                final_marker=float(r['markers'][-1,0]),
                max_marker_error=float(np.max(abs(r['markers'][:,0]-ref['markers'][:,0]))))
        rec["runs"].append(ck)
    # final render position values at full resolution; markers explicit.
    render.append(dict(name=name,da=da,db=db,x=r["x"].tolist(),c=r["c"].tolist(),markers=r["markers"][:,0].tolist()))
    assert rec['runs'][-1]['profile_rms']<1.5e-4 and rec['runs'][-1]['max_marker_error']<5e-4
    records.append(rec);print(json.dumps(rec,indent=2),flush=True)
(out/'benchmark.json').write_text(json.dumps(records,indent=2))
(out/'trajectories.json').write_text(json.dumps(dict(times=times.tolist(),cases=render),separators=(',',':')))

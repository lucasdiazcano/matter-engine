import json,sys,time,resource
from pathlib import Path
import numpy as np
from heat import PeriodicHeat,covariance,demo
from reference import image_sum,moments,contour_radius

def main(out):
    out=Path(out);p=demo();rng=np.random.default_rng(923)
    cases=[]
    for index in range(6):
        Q,_=np.linalg.qr(rng.normal(size=(3,3)))
        D=Q@np.diag(rng.uniform(.018,.30,3))@Q.T
        for n in [25,49,73]:
            L=6.;sigma=.19+.015*index
            a=image_sum(n,L,np.eye(3)*sigma*sigma)
            solver=PeriodicHeat(n,L,D);f=solver.prepare(a)
            for t in [.13,.85]:
                start=time.perf_counter();u=solver.at(f,t);elapsed=time.perf_counter()-start
                C=covariance(sigma,D,t);v=image_sum(n,L,C)
                mass,_,_=moments(u,L)
                cases.append(dict(index=index,n=n,t=t,elapsed_s=elapsed,relative_l2=float(np.linalg.norm(u-v)/np.linalg.norm(v)),mass_relative=float(abs(mass-a.sum()*(L/n)**3)),minimum=float(u.min()),max_abs=float(np.max(np.abs(u-v)))))
    # Demo: exact trace matched, axis rotation measurable; dropping off-diagonals fails.
    n=97;L=p['length'];sigma=p['sigma'];t=p['end'];a=image_sum(n,L,np.eye(3)*sigma*sigma)
    results={}
    for key,D in [('anis',p['anis']),('iso',p['iso']),('diagonal',np.diag(np.diag(p['anis'])))]:
        solver=PeriodicHeat(n,L,D);u=solver.evolve(a,t);C=covariance(sigma,D,t);v=image_sum(n,L,C)
        mass,mean,observed=moments(u,L)
        ev,axes=np.linalg.eigh(observed)
        results[key]={'mass':mass,'mean':mean.tolist(),'observed_covariance':observed.tolist(),'expected_covariance':C.tolist(),'sigma_ratio':float(np.sqrt(ev[-1]/ev[0])),'axis':axes[:,-1].tolist(),'relative_l2':float(np.linalg.norm(u-v)/np.linalg.norm(v)),'minimum':float(u.min()),'center_peak':float(u[n//2,n//2,n//2]),'l2_energy':float(np.sum(u*u)*(L/n)**3)}
    correct=np.array(results['anis']['observed_covariance']);bad=np.array(results['diagonal']['observed_covariance'])
    err=float(np.linalg.norm(correct-bad)/np.linalg.norm(correct))
    angle=float(np.degrees(np.arccos(np.clip(abs(np.dot(results['anis']['axis'],results['diagonal']['axis'])),0,1))))
    result={'cases':cases,'max_fine_relative_l2':max(r['relative_l2'] for r in cases if r['n']==73),'max_mass_drift':max(r['mass_relative'] for r in cases),'demo':results,'diagonal_covariance_relative_error':err,'diagonal_axis_error_deg':angle,'peak_rss_kib':resource.getrusage(resource.RUSAGE_SELF).ru_maxrss}
    out.mkdir(parents=True,exist_ok=True)
    (out/'validation.json').write_text(json.dumps(result,indent=2))
    data={k:(v.tolist() if isinstance(v,np.ndarray) else v) for k,v in p.items()}
    data['contour_radii']=[contour_radius(.5),contour_radius(.9)]
    data['observations']=results
    (out/'demo.json').write_text(json.dumps(data,indent=2))
if __name__=='__main__':main(sys.argv[1])

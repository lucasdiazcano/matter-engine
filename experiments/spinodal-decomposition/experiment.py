import numpy as np, json, time, resource
from solver import Model
from pathlib import Path
OUT=Path("output");OUT.mkdir(exist_ok=True)
results={}
for mean,name in [(0.,'symmetric'),(-.45,'minority')]:
    m=Model(mean=mean); h=m.initial()
    frames,stats,meta=m.run(h,.5,180,frame_count=73)
    np.savez_compressed(OUT/f'{name}.npz',fields=frames)
    results[name]=dict(stats=stats,**meta)
    print(name,meta,stats[0],stats[-1],flush=True)
    # Compare same times and initial band. First-order vs second-order with measured error.
    ref,rs,rm=m.run(h,.125,40,frame_count=2)
    p=[]
    for method in ['stabilized','etd2']:
        for dt in [1.,.5,.25]:
            f,s,me=m.run(h,dt,40,method,2)
            p.append(dict(method=method,dt=dt,rmse=float(np.sqrt(np.mean((f[-1]-ref[-1])**2))),**me))
    results[name]['accuracy']=p
    print(name,p,flush=True)
    # Refine spatial grid, compare exact physical collocation (64→96 even grid not direct; Fourier truncate)
    # independent 96 grid reference at t40, compare sampled 32 grid via Fourier interpolation.
    hi=Model(n=96,mean=mean); hf,hs,hm=hi.run(hi.initial(),.25,40,frame_count=2)
    from scipy.signal import resample
    def shrink(a):
        for ax in range(3):a=resample(a,32,axis=ax)
        return a
    results[name]['grid_refine']=dict(rmse=float(np.sqrt(np.mean((shrink(hf[-1])-shrink(ref[-1]))**2))),coarse_energy=rs[-1]['energy'],fine_energy=hs[-1]['energy'],**hm)
    print(name,'grid',results[name]['grid_refine'],flush=True)
    json.dump(results,open(OUT/'results.json','w'),indent=2)
print('rss_kib',resource.getrusage(resource.RUSAGE_SELF).ru_maxrss)

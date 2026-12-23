import json, pathlib, time
import numpy as np
from wave import *
D=pathlib.Path("data"); D.mkdir(exist_ok=True)
shape=(96,64,96); size=(16.,12.,16.)
m=modes(shape,size); A,w,p,cg,k=m
weights=np.abs(A)**2; mean_cg=(cg*weights).sum(axis=(1,2,3))/weights.sum()
K=(k*k).sum(axis=0)
phase=(k*np.divide(w,K,out=np.zeros_like(w),where=K>0)*weights).sum(axis=(1,2,3))/weights.sum()
times=np.linspace(0,42,121)
metrics=[]; start=time.perf_counter()
# encode [signed vertical displacement, envelope amplitude] as RG8, x fastest for WebGL
for i,t in enumerate(times):
    xi,amp=scalar(m,t)
    enc=np.empty((*shape,2),dtype=np.uint8)
    enc[...,0]=np.rint(np.clip(.5+.5*xi/.055,0,1)*255).astype(np.uint8)
    enc[...,1]=np.rint(np.clip(amp/.055,0,1)*255).astype(np.uint8)
    (D/f"{i:03d}.bin").write_bytes(enc.transpose(2,1,0,3).copy().tobytes())
    if i%30==0:
        E,div,e=diagnostics(m,t)
        metrics.append(dict(t=float(t), energy=E, divergence=div, centroid=centroid(e,size).tolist(), min_stratification=float(1-np.max(np.gradient(xi,size[2]/shape[2],axis=2)))))
# grid refinement of actual packet at common grid points
m2=modes((192,128,192),size); fine=scalar(m2,28)[0][::2,::2,::2]; coarse=scalar(m,28)[0]
coarse48=scalar(modes((48,32,48),size),28)[0]
# truncation is same finite spectrum and common grids, report exact match separately
result={"shape":shape,"size":size,"duration_model":42,"frames":121,"N":1,"initial_amplitude_m":.055,
    "mean_group_velocity":mean_cg.tolist(),"mean_phase_velocity":phase.tolist(),"max_abs_k_dot_cg":float(np.max(np.abs((k*cg).sum(axis=0)[np.abs(A)>1e-7]))),
    "records":metrics,"centroid_prediction_error_m":float(np.linalg.norm(np.array(metrics[-1]["centroid"])-np.array(metrics[0]["centroid"])-42*mean_cg)),"phase_transport_z_error_m":float(abs(metrics[-1]["centroid"][2]-metrics[0]["centroid"][2]-42*phase[2])),"relative_energy_drift":max(abs(q["energy"]/metrics[0]["energy"]-1) for q in metrics),
    "rk4_errors":{str(s):rk4_error(s) for s in [40,80,160,320]},
    "grid_common_sample_max_abs":float(np.max(abs(coarse-fine))),
    "grid_48_common_sample_max_abs":float(np.max(abs(coarse[::2,::2,::2]-coarse48))),
    "generation_seconds":time.perf_counter()-start}
(D/"manifest.json").write_text(json.dumps(result,indent=2))
pathlib.Path("metrics.json").write_text(json.dumps(result,indent=2))
print(json.dumps(result,indent=2))

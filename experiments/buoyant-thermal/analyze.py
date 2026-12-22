"""Metrics on numerical states, with named and bounded comparisons."""
import json
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates

def report(root):
    p=Path(root);h=json.loads((p/"history.json").read_text());c=json.loads((p/"config.json").read_text())
    t=np.array([r["t"] for r in h]);m=np.array([r["mass"] for r in h]);k=np.array([r["energy"] for r in h])
    b=np.array([r["buoyancy_power"]-r["dissipation"] for r in h])
    work=np.r_[0,np.cumsum((b[1:]+b[:-1])/2*np.diff(t))]
    err=float(np.max(abs(k-k[0]-work)));relative=err/max(float(k.max()),1e-12)
    drift=float(np.max(abs(m/m[0]-1)))
    assert drift<3e-6
    assert max(r["max_face_divergence"] for r in h)<5e-5
    assert min(r["min_scalar"] for r in h)>=-2e-6
    assert max(r["max_cfl"] for r in h)<=.880001
    assert max(r["edge_fraction"] for r in h)<.005 # no material periodic wrap
    assert np.max(abs(t-np.arange(len(t))*c["interval"]))<1e-7
    if c["force"]>0:assert relative<.01
    return dict(config=c,max_relative_mass_drift=drift,max_spectral_divergence=max(r["spectral_divergence"] for r in h),
            max_face_divergence=max(r["max_face_divergence"] for r in h),max_cfl=max(r["max_cfl"] for r in h),
            minimum_scalar=min(r["min_scalar"] for r in h),max_edge_fraction=max(r["edge_fraction"] for r in h),
            sampled_energy_budget_max_abs=err,sampled_energy_budget_relative_to_peak_K=relative,
            initial_centroid=h[0]["centroid"],final_centroid=h[-1]["centroid"],rise=h[-1]["centroid"][2]-h[0]["centroid"][2],
            initial_horizontal_rms=h[0]["rms_horizontal"],final_horizontal_rms=h[-1]["rms_horizontal"],
            final_energy=h[-1]["energy"],final_enstrophy=h[-1]["enstrophy"],final_gradient_l1=h[-1]["gradient_l1"],
            final_support_volume_q01=h[-1]["support_volume_01"],final_max_speed=h[-1]["max_speed"])

def compare_grids(ref,test):
    a=np.load(Path(ref)/"060.npy").astype(np.float64)
    b=np.load(Path(test)/"060.npy").astype(np.float64)
    n=a.shape[1];m=b.shape[1]
    coord=(np.arange(n)+.5)*m/n-.5
    coords=np.meshgrid(coord,coord,coord,indexing="ij")
    c=np.stack([map_coordinates(i,coords,order=1,mode="grid-wrap",prefilter=False) for i in b])
    return dict(relative_L1=float(np.sum(abs(c-a))/np.sum(abs(a))),
                relative_L2=float(np.linalg.norm(c-a)/np.linalg.norm(a)))

if __name__=="__main__":
    names=[n for n in ("trial","multilo","multihi","coarse","refine","neutral","halfdt","billows") if (Path(n)/"history.json").is_file()]
    data={n:report(n) for n in names}
    lo=data["multilo"];hi=data["multihi"]
    data["viscosity_AB"]={"low_over_high_horizontal_radius":lo["final_horizontal_rms"]/hi["final_horizontal_rms"],
                         "low_over_high_enstrophy":lo["final_enstrophy"]/hi["final_enstrophy"],
                         "low_over_high_gradient":lo["final_gradient_l1"]/hi["final_gradient_l1"]}
    for n in ("coarse","refine","halfdt"):
        if n in data:
            h=data[n]; data[n+"_vs_96"]={"centroid_z_absolute":abs(h["final_centroid"][2]-lo["final_centroid"][2]),
                 "radius_relative":h["final_horizontal_rms"]/lo["final_horizontal_rms"]-1,
                 "energy_relative":h["final_energy"]/lo["final_energy"]-1,**compare_grids("multilo",n)}
    Path("metrics.json").write_text(json.dumps(data,indent=2,allow_nan=False))
    print(json.dumps(data,indent=2,allow_nan=False))

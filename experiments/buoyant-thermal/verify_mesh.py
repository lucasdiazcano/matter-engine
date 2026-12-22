"""Verify topology and scalar level against actual Q snapshots."""
import json
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates
out=[]
for p in sorted(Path("q-native").glob("*.npz")):
    f=int(p.stem);a=np.load(p);v=a["vertices"];tri=a["faces"]
    Q=np.load(Path("billows")/f"Q-{f:03d}.npy");n=Q.shape[0]
    assert np.isfinite(v).all() and np.isfinite(a["colors"]).all()
    if not len(v):
        assert Q.max()<2
        out.append(dict(frame=f,vertices=0,triangles=0));continue
    assert tri.min()>=0 and tri.max()<len(v)
    ed=np.sort(np.concatenate([tri[:,[0,1]],tri[:,[1,2]],tri[:,[2,0]]],axis=0),axis=1)
    _,count=np.unique(ed,axis=0,return_counts=True)
    coords=((v+np.pi)/(2*np.pi/n)-.5).T
    sample=map_coordinates(Q,coords,order=1,mode="nearest",prefilter=False)
    error=float(np.max(abs(sample-2)))
    area=np.linalg.norm(np.cross(v[tri[:,1]]-v[tri[:,0]],v[tri[:,2]]-v[tri[:,0]]),axis=1)
    out.append(dict(frame=f,vertices=len(v),triangles=len(tri),nonmanifold_edges=int(np.sum(count!=2)),
                    max_scalar_level_error=error,degenerate_triangles=int(np.sum(area<1e-12)),
                    bounds=[v.min(axis=0).tolist(),v.max(axis=0).tolist()]))
    assert error<.0005
    assert np.all(count==2),(p,int(np.sum(count!=2)))
Path("q-mesh-verified.json").write_text(json.dumps(out,indent=2))
print("frames",len(out),"nonempty",sum(x["vertices"]>0 for x in out),
      "max level error",max(x.get("max_scalar_level_error",0) for x in out),
      "degenerate triangles",sum(x.get("degenerate_triangles",0) for x in out))

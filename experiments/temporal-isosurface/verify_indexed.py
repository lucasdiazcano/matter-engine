import argparse,json
from pathlib import Path
import numpy as np
from topology import state,decode_edges
from scipy.spatial import cKDTree

def main():
    p=argparse.ArgumentParser();p.add_argument('root',type=Path);p.add_argument('proof',type=Path);args=p.parse_args()
    m=json.loads((args.proof/'witness-indexed-metrics.json').read_text())
    rows=[]
    for r in m['res']:
        d=args.root/r['name'];n=json.loads((d/'meta.json').read_text())['n'];i=r['pair'];a=np.float32(r['a'])
        u=(1-a)*state(d,i,n)+a*state(d,i+1,n)
        pre='f' if r['kind']=='flying' else ''
        code=np.fromfile(d/f"{pre}edge-{r['sample']:03d}.u32",dtype='<u4');e=decode_edges(code,n)
        got=np.fromfile(args.proof/(r['label']+'.f32'),dtype='<f4').reshape(-1,4)
        assert len(e)==len(got)==r['count'] and np.isfinite(got).all() and np.all(got[:,3]==1)
        fa,fb=u.ravel()[e].T;ties=e[:,0]==e[:,1]
        f=np.divide(.5-fa,fb-fa,out=np.zeros_like(fa),where=~ties)
        q=e.astype(np.int64)
        xyz=np.stack((q%n,(q//n)%n,q//(n*n)),axis=-1)
        target=xyz[:,0]+(xyz[:,1]-xyz[:,0])*f[:,None]
        err=np.linalg.norm(got[:,:3]-target,axis=1) if len(e) else np.zeros(1)
        assert err.max()<1e-4,(r,err.max())
        res=np.abs((1-f)*fa+f*fb-.5)
        rows.append(dict(label=r['label'],count=len(e),max_grid_error=float(err.max()),mean_grid_error=float(err.mean()),max_level_residual=float(res.max()) if len(res) else 0))
    # Independent geometric comparison for the two discretizations at
    # same actual timestamp. Distances are vertex-to-vertex, not exact
    # Hausdorff surface distances; finer tetra mesh has more points.
    d=args.root/'barkley96';n=96;u=.5*state(d,10,n)+.5*state(d,11,n)
    clouds=[]
    for pre in ('','f'):
        e=decode_edges(np.fromfile(d/f'{pre}edge-999.u32',dtype='<u4'),n)
        fa,fb=u.ravel()[e].T;t=e[:,0]==e[:,1];f=np.divide(.5-fa,fb-fa,out=np.zeros_like(fa),where=~t)
        q=e.astype(np.int64);xyz=np.stack((q%n,(q//n)%n,q//(n*n)),axis=-1)
        clouds.append(xyz[:,0]+(xyz[:,1]-xyz[:,0])*f[:,None])
    distances=[]
    for a,b in ((0,1),(1,0)):
        dist=cKDTree(clouds[b]).query(clouds[a],workers=1)[0]
        distances.append(dict(source='tet' if a==0 else 'flying',max_grid=float(dist.max()),p95_grid=float(np.percentile(dist,95)),mean_grid=float(dist.mean())))
    # All axis-edge crossings in these two extractions should be identical
    # except exact tie handling. Set equality is a stronger witness than
    # comparing images alone.
    a=np.fromfile(d/'edge-999.u32',dtype='<u4');b=np.fromfile(d/'fedge-999.u32',dtype='<u4')
    matched=int(np.isin(b,a).sum())
    result=dict(vertices=rows,vertex_cloud_distance=distances,flying_codes_in_tet=matched,flying_codes=len(b))
    assert matched==len(b),(matched,len(b))
    (args.proof/'verification-indexed.json').write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps(result,indent=2))
if __name__=='__main__':main()

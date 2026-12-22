"""Precision/cost exercise: monotone companding around the isovalue."""
import argparse,json,gzip
from pathlib import Path
import numpy as np

ISO=.5
def uniform(u):
    q=np.rint(255*np.clip(u,0,1)).astype(np.uint8)
    return q,q.astype(np.float32)/255

def compand(u):
    x=np.clip(u,0,1)-.5
    y=.5+np.sign(x)*.5*np.sqrt(2*np.abs(x))
    q=np.rint(255*y).astype(np.uint8);r=q.astype(np.float32)/255-.5
    return q,.5+np.sign(r)*2*r*r

def crossings(u,iso=ISO):
    n=u.shape[0];ids=np.arange(n**3,dtype=np.uint32).reshape(n,n,n)
    keys,frac=[],[]
    for dim in range(3):
        l=[slice(None)]*3;r=l.copy();l[dim]=slice(None,-1);r[dim]=slice(1,None)
        lo,hi=u[tuple(l)],u[tuple(r)];m=(lo<iso)!=(hi<iso)
        code=(ids[tuple(l)][m]<<3)|(1<<(2-dim))
        f=(iso-lo[m])/(hi[m]-lo[m])
        keys.append(code);frac.append(f)
    k=np.concatenate(keys);f=np.concatenate(frac);idx=np.argsort(k)
    return k[idx],f[idx]

def decode_edges(code,n):
    lo=code>>3;d=code&7;hi=lo+(d&1)+n*((d>>1)&1)+n*n*((d>>2)&1)
    return lo,hi

def run(source):
    field=lambda i:np.fromfile(source/f'state-{i:04d}.f32',dtype='<f4').reshape(2,96,96,96)[0]
    cases=[]
    for i in (30,35,40,47,53,59):
        a,b=field(i),field(i+1)
        variants=dict(half=(a.astype('<f2').astype(np.float32),b.astype('<f2').astype(np.float32)),
                      uniform=(uniform(a)[1],uniform(b)[1]),
                      compand=(compand(a)[1],compand(b)[1]))
        for t in (0.,.37,.5,.93):
            r=(1-t)*a+t*b;rk,rf=crossings(r)
            for name,(x,y) in variants.items():
                u=(1-t)*x+t*y;k,f=crossings(u)
                match,ia,ib=np.intersect1d(rk,k,assume_unique=True,return_indices=True)
                er=abs(f[ib]-rf[ia]);lo,hi=decode_edges(k,96)
                z=(1-f)*r.ravel()[lo]+f*r.ravel()[hi]
                cases.append(dict(pair=i,alpha=t,variant=name,ref_edges=len(rk),edges=len(k),common=len(match),
                                  recall=len(match)/len(rk),precision=len(match)/len(k),p95_edge_displacement_vox=float(np.percentile(er,95)),
                                  max_edge_displacement_vox=float(er.max()),max_native_level_residual=float(np.max(abs(z-.5))),
                                  mse=float(np.mean((u-r)**2))))
    # compression for exact original states, no gradients, includes both u/v
    byte_counts={x:0 for x in ('half','uniform','compand')}
    for i in range(30,61):
        data=np.fromfile(source/f'state-{i:04d}.f32',dtype='<f4').reshape(2,96,96,96)
        for name,q in [('half',data.astype('<f2')),('uniform',uniform(data)[0]),('compand',compand(data)[0])]:
            byte_counts[name]+=len(gzip.compress(q.tobytes(),compresslevel=6,mtime=0))
    summary={name:{'min_recall':min(x['recall'] for x in cases if x['variant']==name),
                   'min_precision':min(x['precision'] for x in cases if x['variant']==name),
                   'worst_p95_edge_displacement_vox':max(x['p95_edge_displacement_vox'] for x in cases if x['variant']==name),
                   'max_edge_displacement_vox':max(x['max_edge_displacement_vox'] for x in cases if x['variant']==name),
                   'max_native_level_residual':max(x['max_native_level_residual'] for x in cases if x['variant']==name),
                   'gzip_bytes_31_two_fields':byte_counts[name]} for name in byte_counts}
    return {'summary':summary,'cases':cases}

def main():
    p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
    report=run(a.source);a.output.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report['summary'],indent=2))
if __name__=='__main__':main()

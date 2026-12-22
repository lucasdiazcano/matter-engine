"""Independent CPU vertex oracle for browser transform-feedback output."""
import argparse,json,math
from pathlib import Path
import numpy as np
from topology import state,vertices,classify,triangles,indexed,decode_edges,compact_indexed

def oracle(ids,corners,u,iso=.5):
    vals,ins,outs,num=classify(ids,u,iso)
    out=np.zeros((len(ids),6,4),dtype=np.float32)
    # Direct vertex sequence, independent of its indexed reassembly.
    for k in (1,2,3):
        mask=num==k
        if not mask.any():continue
        r=np.arange(np.count_nonzero(mask));ii=ins[mask];oo=outs[mask]
        if k==1:aa=np.repeat(ii[:,0,None],3,axis=1);bb=oo[:,:3]
        elif k==3:aa=np.repeat(oo[:,0,None],3,axis=1);bb=ii[:,:3]
        else:aa=ii[:,[0,0,1,0,1,1]];bb=oo[:,[0,1,1,0,1,0]]
        v=vals[mask];pts=corners[mask].astype(np.float32)
        va=v[r[:,None],aa];vb=v[r[:,None],bb]
        t=(iso-va)/(vb-va)
        pa=pts[r[:,None],aa];pb=pts[r[:,None],bb]
        out[mask,:aa.shape[1],:3]=pa+(pb-pa)*t[...,None]
        out[mask,:aa.shape[1],3]=1
    return out

def verify_witness(root,proof):
    m=json.loads((proof/'witness-metrics.json').read_text())
    result=[]
    for rec in m['res']:
        d=root/rec['name'];n=json.loads((d/'meta.json').read_text())['n'];pair,a=rec['pair'],np.float32(rec['a'])
        x=state(d,pair,n);y=state(d,pair+1,n);u=(1-a)*x+a*y
        cand=np.fromfile(d/f'pair-{pair:03d}.u32',dtype='<u4')
        ids,pts=vertices(cand,n)
        expected=oracle(ids,pts,u)
        got=np.fromfile(proof/(rec['label']+'.f32'),dtype='<f4').reshape(expected.shape)
        assert np.isfinite(got).all()
        assert np.array_equal(got[...,3],expected[...,3]),(rec['name'],rec['a'],np.count_nonzero(got[...,3]!=expected[...,3]))
        mask=got[...,3]==1
        err=np.linalg.norm(got[mask,:3]-expected[mask,:3],axis=-1) if mask.any() else np.zeros(1)
        assert np.max(err)<1e-4,(rec['label'],err.max())
        triangles_count=int(mask.sum()/3)
        indexed_e,ix=indexed(triangles(ids,u))
        assert len(ix)//3==triangles_count
        sphere_err=None
        if rec['name']=='sphere' and rec['a'] in (0,1):
            c=np.array([-.2 if rec['a']==0 else .2,0,0]);pos=got[mask,:3]*(2/(n-1))-1
            radius=np.linalg.norm(pos-c,axis=1)
            sphere_err=dict(max=float(np.max(abs(radius-.45))),mean=float(np.mean(abs(radius-.45))))
            assert sphere_err['max']<.006,sphere_err
        result.append(dict(name=rec['name'],a=rec['a'],submitted=rec['count'],valid_triangles=triangles_count,unique_edges=len(indexed_e),
                           max_grid_position_error=float(err.max()),mean_grid_position_error=float(err.mean()),sphere_radius_error=sphere_err))
    return result

def audit_indexed(root,source):
    result=[]
    for name in ('sphere','birth','barkley48','barkley96'):
        d=root/name;m=json.loads((d/'meta.json').read_text());n=m['n']
        clock=json.loads((d/'topology.json').read_text())
        rows=[]
        for rec in clock:
            pair=rec['pair'];a=np.float32(rec['alpha']);s=rec['seq']
            u0=state(d,pair,n);u1=state(d,pair+1,n);u=(1-a)*u0+a*u1
            edges=decode_edges(np.fromfile(d/f'edge-{s:03d}.u32',dtype='<u4'),n)
            ix=np.fromfile(d/f'index-{s:03d}.u32',dtype='<u4').reshape(-1,3)
            if not len(ix):
                rows.append(dict(sample=s,triangles=0,degenerate=0,max_level_residual=0));continue
            fa,fb=u.ravel()[edges].T
            tie=edges[:,0]==edges[:,1]
            f=np.divide(.5-fa,fb-fa,out=np.zeros_like(fa),where=~tie)
            assert np.all(((fa<.5)!=(fb<.5))|((fa==.5)&tie)) and np.all((0<=f)&(f<=1))
            # For every stored edge, continuity of the same line
            # intersection and exact reconstruction of the scalar.
            raw_res=float(np.max(abs((1-f)*fa+f*fb-.5)))
            assert raw_res<2e-7
            ids=edges.astype(np.int64)
            xyz=np.stack((ids%n,(ids//n)%n,ids//(n*n)),axis=-1)
            P=xyz[:,0]+(xyz[:,1]-xyz[:,0])*f[:,None]
            t=P[ix];dbl_area=np.linalg.norm(np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]),axis=1)
            degeneracy=int(np.sum(dbl_area<1e-9))
            # Only actual lattice edges, consistent with Freudenthal.
            delta=xyz[:,1]-xyz[:,0]
            assert np.all((delta>=0)&(delta<=1)) and np.all((delta.sum(1)>0)|tie)
            # Unquantized fine-field residual at these same edge locations.
            unquant=None
            if name=='barkley96':
                prev=np.fromfile(source/f'state-{30+pair:04d}.f32',dtype='<f4').reshape(2,n,n,n)[0]
                nxt=np.fromfile(source/f'state-{31+pair:04d}.f32',dtype='<f4').reshape(2,n,n,n)[0]
                raw=(1-a)*prev+a*nxt
                ra,rb=raw.ravel()[edges].T
                unquant=float(np.max(abs((1-f)*ra+f*rb-.5)))
                assert unquant<.00025
            rows.append(dict(sample=s,triangles=len(ix),degenerate=degeneracy,max_level_residual=raw_res,native_unquantized_level_residual=unquant,tie_triangles_removed=rec.get('removed_zero_area_ties',0)))
        result.append(dict(name=name,total_frames=len(rows),degree_zero_triangles=sum(x['degenerate'] for x in rows),
              max_level_residual=max(x['max_level_residual'] for x in rows),max_native_level_residual=max((x.get('native_unquantized_level_residual') or 0 for x in rows)),rows=rows))
    return result

def main():
    p=argparse.ArgumentParser();p.add_argument('root',type=Path);p.add_argument('proof',type=Path);p.add_argument('source',type=Path);args=p.parse_args()
    r=dict(transform_feedback=verify_witness(args.root,args.proof),indexed=audit_indexed(args.root,args.source))
    (args.proof/'verification.json').write_text(json.dumps(r,indent=2)+'\n')
    print(json.dumps(dict(transform_feedback=r['transform_feedback'],indexed=[{k:v for k,v in x.items() if k!='rows'} for x in r['indexed']]),indent=2))
if __name__=='__main__':main()

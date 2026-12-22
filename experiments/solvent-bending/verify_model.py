"""Independent analytical field and WebGL vertex witnesses."""
import argparse,json,hashlib,time
from pathlib import Path
import numpy as np
from swelling import analytic,map_point

def main():
    p=argparse.ArgumentParser();p.add_argument('data',type=Path);p.add_argument('proof',type=Path);a=p.parse_args()
    data=json.loads((a.data/'states.json').read_text());rows=[];t0=time.perf_counter()
    for name,case in data['cases'].items():
        s=np.array(case['states']);errors=[];means=[]
        for i,t in enumerate(data['times']):
            terms=512 if t==0 else max(32,int(np.ceil(np.sqrt(64/t)/np.pi))+8)
            exact=analytic(data['n'],t,name,terms)
            errors.append(abs(exact-s[i]).max());means.append(abs(exact.mean()-s[i].mean()))
        for frame in (0,47,143):
            rest=np.fromfile(a.proof/f'{name}-{frame}-rest.f32',dtype='<f4').reshape(-1,6).astype(float)
            gpu=np.fromfile(a.proof/f'{name}-{frame}-world.f32',dtype='<f4').reshape(-1,6).astype(float)
            assert len(rest)==len(gpu) and np.isfinite(gpu).all()
            x,y,z=rest[:,:3].T;k=case['kappa'][frame];stretch=case['stretch'][frame]
            expected=map_point(x,y,z,stretch,k)
            angle=k*x;nx,ny,nz=rest[:,3:].T
            normals=np.stack((nx*np.cos(angle)+nz*np.sin(angle),ny,-nx*np.sin(angle)+nz*np.cos(angle)),axis=-1)
            normals/=np.linalg.norm(normals,axis=1)[:,None]
            error=np.linalg.norm(expected-gpu[:,:3],axis=1)
            angle_error=np.rad2deg(np.arccos(np.clip(np.sum(normals*gpu[:,3:]/np.linalg.norm(gpu[:,3:],axis=1)[:,None],axis=1),-1,1)))
            assert error.max()<1e-4 and angle_error.max()<.01
            rows.append(dict(case=name,frame=frame,vertices=len(rest),max_position_error=float(error.max()),max_normal_angle_deg=float(angle_error.max()),
                             native_sha256=hashlib.sha256((a.proof/f'{name}-{frame}-world.f32').read_bytes()).hexdigest()))
        case['display_reference_max_cell_error']=float(max(errors));case['display_reference_max_mean_error']=float(max(means));assert max(errors)<2e-12 and max(means)<2e-12
    report={'display_reference':{k:{x:v[x] for x in ('display_reference_max_cell_error','display_reference_max_mean_error')} for k,v in data['cases'].items()},
            'geometry':rows,'verification_wall_s':time.perf_counter()-t0}
    (a.proof/'model-verification.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
if __name__=='__main__':main()

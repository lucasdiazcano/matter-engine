"""Run same-seed subcritical/uniaxial/biaxial model and convergence witnesses."""
import json
import time
from dataclasses import asdict
from pathlib import Path
import argparse
import numpy as np
from model import Plate,SpectralPlate

def evolve(p,dt,end,method='strang'):
    s=SpectralPlate(p,dt);u=s.initial()
    advance=s.step if method=='strang' else s.step_imex
    start=time.perf_counter()
    e0=s.energy(u)
    for i in range(round(end/dt)):u=advance(u)
    return u,{'wall_s':time.perf_counter()-start,'energy0':e0,'energy':s.energy(u),
              'spectrum':s.spectrum(u),'rms':float(np.sqrt(np.mean(u*u)))}

def normerr(a,b):return float(np.linalg.norm(a-b)/np.linalg.norm(b))

def run(out):
    out.mkdir(parents=True,exist_ok=True)
    params={'subcritical':(1.7,1.7),'uniaxial':(2.5,.9),'biaxial':(2.5,2.5)}
    metrics={}
    for name,(nx,ny) in params.items():
        p=Plate(n=128,nx=nx,ny=ny);s=SpectralPlate(p,.04);u=s.initial()
        fields=[];rows=[];energy_increases=0;max_increase=0.;last=s.energy(u)
        started=time.perf_counter()
        for frame in range(96):
            fields.append(u.astype(np.float32))
            ux,uy,_=s.derivatives(u)
            rows.append({'t':frame*.2,'energy':s.energy(u),
                         'rms':float(np.sqrt(np.mean(u*u))),
                         'max_slope':float(np.max(np.hypot(ux,uy))),**s.spectrum(u)})
            if frame==95:break
            for i in range(5):
                u=s.step(u);e=s.energy(u)
                max_increase=max(max_increase,e-last)
                if e>last+1e-10:energy_increases+=1
                last=e
        elapsed=time.perf_counter()-started
        np.savez_compressed(out/f'{name}.npz',field=np.stack(fields),times=np.arange(96)*.2,
                            length=p.length,nx=nx,ny=ny)
        metrics[name]={'parameters':asdict(p),'critical':p.critical_compression,
                       'predicted_k':p.fastest_radial_wavenumber,'predicted_growth':p.fastest_growth,
                       'energy_increases':energy_increases,'max_energy_increase':max_increase,
                       'wall_s':elapsed,'snapshots':rows}
        print(name,'first',rows[0],'last',rows[-1],'elapsed',elapsed,flush=True)
    # Convergence relative to same continuous seed and finite finer solution.
    p=Plate(n=128,nx=2.5,ny=2.5)
    reference,refm=evolve(p,.01,12)
    convergence={'ref_dt':.01,'ref':refm,'rows':[]}
    for method in ['strang','imex']:
        for dt in [.16,.08,.04,.02]:
            u,m=evolve(p,dt,12,method)
            convergence['rows'].append({'method':method,'dt':dt,'relative_l2':normerr(u,reference),**m})
    fine,fm=evolve(Plate(n=256,nx=2.5,ny=2.5),.04,12)
    spatial=[]
    for n in [64,128]:
        u,m=evolve(Plate(n=n,nx=2.5,ny=2.5),.04,12)
        spatial.append({'n':n,'relative_l2':normerr(u,fine[::256//n,::256//n]),**m})
    metrics['time_convergence']=convergence;metrics['space_convergence']={'reference_n':256,'reference':fm,'rows':spatial}
    (out/'metrics.json').write_text(json.dumps(metrics,indent=2))
    print('CONVERGENCE',json.dumps(convergence,indent=1),flush=True)
    print('SPATIAL',json.dumps(spatial,indent=1),flush=True)

if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('out',type=Path);a=ap.parse_args();run(a.out)

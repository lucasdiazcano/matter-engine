"""Reproduce the two local specimens and their compact browser asset.
No external model, texture or renderer service. Requires NumPy.
"""
from dataclasses import replace,asdict
from pathlib import Path
import argparse,json,shutil,time
import numpy as np
from model import Config,run
from mesh import Reconstructor
from stress import bond_stress,principal
from compact_motion import encode
from pack import export,lut
def summary(d,c):
    ledger=d['ledger'];new=d['rupture_step']>0
    r=Reconstructor(d['rest'],d['edges'],d['tri'])
    final_damaged=~d['alive'][-1,r.te].all(1)
    return dict(config=asdict(c),new_failures=int(new.sum()),first_rupture=float(c.dt*d['rupture_step'][new].min()) if new.any() else None,
        crack_extent=float((d['tip'][-1]-d['tip'][0])/np.ptp(d['rest'][:,0])),
        energy_relative_residual=float(abs(ledger[-1,:4].sum()-ledger[-1,4])/max(ledger[-1,4],1e-12)),max_force_imbalance=float(ledger[:,6].max()),
        removed_reference_area_fraction_if_delete_triangles=float(final_damaged.mean()))
def main():
    p=argparse.ArgumentParser();p.add_argument('out',type=Path);p.add_argument('--indexed-cache',action='store_true');p.add_argument('--extended',action='store_true');a=p.parse_args()
    out=a.out;out.mkdir(parents=True,exist_ok=True);assets=out/'web';assets.mkdir(exist_ok=True)
    base=Config();results={}
    for name,c in [('fracture',base),('control',replace(base,opening=.8))]:
        started=time.perf_counter();d=run(c);timing=time.perf_counter()-started
        np.savez_compressed(out/(name+'.npz'),**d)
        z,codec=encode(d,c.dt);(assets/(name+'.motion.gz')).write_bytes(z);codec['gzip_bytes']=len(z)
        results[name]=summary(d,c)|{'simulation_seconds':timing,'compact':codec}
        target=assets/name;target.mkdir(exist_ok=True)
        if a.indexed_cache:export(out/(name+'.npz'),target)
        else:
            # Minimal metadata needed by the parametric viewer, no geometry snapshots.
            frames=[];r=Reconstructor(d['rest'],d['edges'],d['tri'])
            for k,t in enumerate(d['time']):
                s=bond_stress(d['positions'][k],d['edges'],d['alive'][k],smooth=1)
                frames.append(dict(time=float(t),broken=int(d['ledger'][k,5]),tip=float(d['tip'][k]),maxPrincipal=float(principal(s).max())))
            (target/'meta.json').write_text(json.dumps({'frames':frames},indent=2)+'\n')
    lut(assets/'spectrum.rgba')
    for name in ('browser.html','viewer.js','motion.js','capture.cjs'):shutil.copyfile(Path(__file__).parent/name,assets/name)
    if a.extended:
        for name,c in [('dt08',replace(base,dt=.08,frames=96)),('dt04',replace(base,dt=.04,frames=96)),('seed33',replace(base,seed=33,dt=.08,frames=96)),('seed34',replace(base,seed=34,dt=.08,frames=96)),('clamped',replace(base,slip_grips=False,dt=.08,frames=96)),('finer',replace(base,nx=112,ny=64,opening=1.5*63/47,duration=320,ramp_duration=160,dt=.08,frames=96))]:
            start=time.perf_counter();d=run(c);results[name]=summary(d,c)|{'simulation_seconds':time.perf_counter()-start}
    (out/'experiment.json').write_text(json.dumps(results,indent=2)+'\n')
if __name__=='__main__':main()

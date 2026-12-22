"""Keep rejected early-time high-resolution centered candidates and shader trig A/B."""
import argparse,json
from pathlib import Path
import numpy as np
from swelling import integrate, map_point

def main():
    p=argparse.ArgumentParser();p.add_argument('data',type=Path);p.add_argument('baseline',type=Path);p.add_argument('selected',type=Path);a=p.parse_args()
    d=json.loads((a.data/'states.json').read_text());t=np.array(d['times']);ref=np.array(d['cases']['one']['states'])
    rows=[]
    for n in (256,512,1024,2048):
        for dt in (.00075,.0002):
            s,m=integrate(n,dt,t,'one','rannacher');down=s.reshape(len(t),128,-1).mean(2)
            rows.append(dict(n=n,dt_max=dt,max_cell_error=float(abs(down-ref).max()),max_mean_error=float(abs(down.mean(1)-ref.mean(1)).max()),
              **{k:v for k,v in m.items() if k!='ledger'}))
    trig=[]
    for folder,method in [(a.baseline,'native GLSL sin/cos'),(a.selected,'bounded polynomial')]:
        for name,c in d['cases'].items():
            for frame in (0,47,143):
                rest=np.fromfile(folder/f'{name}-{frame}-rest.f32',dtype='<f4').reshape(-1,6).astype(float)
                gpu=np.fromfile(folder/f'{name}-{frame}-world.f32',dtype='<f4').reshape(-1,6).astype(float)
                x,y,z=rest[:,:3].T;k=c['kappa'][frame];st=c['stretch'][frame]
                expected=map_point(x,y,z,st,k)
                trig.append(dict(method=method,case=name,frame=frame,max_position_error=float(np.linalg.norm(expected-gpu[:,:3],axis=1).max())))
    (a.selected/'rejected-candidates.json').write_text(json.dumps(dict(highres_fv=rows,trig=trig),indent=2)+'\n')
    print('trig maxima', {k:max(x['max_position_error'] for x in trig if x['method']==k) for k in ('native GLSL sin/cos','bounded polynomial')})
if __name__=='__main__':main()

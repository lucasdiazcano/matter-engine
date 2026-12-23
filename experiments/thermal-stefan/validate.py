import numpy as np,json,time
from solver import *
from scipy.ndimage import map_coordinates
def run():
    result={}
    for L in (1.,4.):
        rows=[]
        for n in (64,128,256,512):
            e=Enthalpy(n,1,L,{(0,0):1.});e.advance(.08)
            f=e.fraction();exact=neumann_front(.08,L)
            rows.append(dict(n=n,front=float(f.mean()),exact=exact,error=abs(f.mean()-exact),energy_residual=e.max_residual))
        result[str(L)]=rows
    # baseline ignoring phase change, temperature-threshold estimator has
    # no legitimate sharp front, choose 10% boundary excess illustratively.
    c=Enthalpy(256,1,0,{(0,0):1.});c.advance(.08)
    result['no_latent_control']={'threshold':.1,'apparent_front':float((c.h>.1).mean()),'energy':c.influx,'exact_L4':neumann_front(.08,4.)}
    rows=[]
    for n in (24,40,64):
        e=Enthalpy(n,3,2.,walls(n,'asymmetric'));start=time.monotonic();e.advance(.28)
        rows.append(dict(n=n,melt=float(e.fraction().mean()),energy=e.influx,residual=e.max_residual,seconds=time.monotonic()-start, min=float(e.h.min()), max=float(e.h.max())))
    result['3d']=rows
    print(json.dumps(result,indent=2));open('validation.json','w').write(json.dumps(result,indent=2)+'\n')
if __name__=='__main__':run()

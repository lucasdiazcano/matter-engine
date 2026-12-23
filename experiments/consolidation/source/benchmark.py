import json,time
import numpy as np
from scipy.optimize import brentq
from model import Column,analytical
def main():
    results=[]; start=time.monotonic()
    for double in (False,True):
        for n in (32,64,128,256):
            c=Column(n,bottom_drained=double)
            for t in (.002,.02,.06,.2,.6):
                u=c.pressure(t)
                results.append(dict(double=double,n=n,t=t,rms=float(np.sqrt(np.mean((u-analytical(n,t,double))**2))),budget=float(abs(u.mean()+c.drainage(t).sum()-1))))
    columns=[Column(256,bottom_drained=b) for b in (False,True)]
    T90=[float(brentq(lambda t:c.pressure(t).mean()-.1,0,2)) for c in columns]
    # fixed reference coordinate, 16 visual layers are exact aggregate of 256 control volumes.
    frames=[]
    for i in range(192):
        # elapsed nondimensional time, not literal seconds; early dynamics resolved.
        t=.95*(i/191)**1.6
        row=[]
        for c in columns:
            u=c.pressure(t); p=u.reshape(16,16).mean(axis=1)
            z=c.geometry(t)[::16]
            row.append(dict(p=p.tolist(),z=z.tolist(),drain=c.drainage(t).tolist(),settlement=float(1-z[-1])))
        frames.append(dict(t=t,columns=row))
    report=dict(T90=T90,ratio=T90[0]/T90[1],fine_max_rms=max(r['rms'] for r in results if r['n']==256),max_budget=max(r['budget'] for r in results),cases=results,seconds=time.monotonic()-start)
    json.dump(report,open('../evidence/numerics.json','w'),indent=2)
    json.dump(frames,open('../browser/frames.json','w'),separators=(',',':'))
    print(json.dumps({k:v for k,v in report.items() if k!='cases'},indent=2))
if __name__=='__main__':main()

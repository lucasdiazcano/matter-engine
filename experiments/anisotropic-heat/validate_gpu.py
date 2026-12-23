"""Compare actual float-FBO shader readbacks to independent midpoint quadrature."""
import json,sys
from pathlib import Path
import numpy as np

def main(path,dest):
    records=json.loads(Path(path).read_text());results=[]
    for r in records:
        n=r['s'];a=(np.arange(n)+.5)*2/n-1;X,Y=np.meshgrid(a,a,indexing='xy')
        R=np.array(r['R']).reshape(3,3,order='F')
        right=np.array(r['right']);up=np.array(r['up']);rd=np.array(r['forward'])
        ro=X.reshape(-1,1)*2.4*right+Y.reshape(-1,1)*2.4*up-7*rd
        u=(-3-ro)/rd;v=(3-ro)/rd;lo=np.min([u,v],axis=0).max(axis=1);hi=np.max([u,v],axis=0).min(axis=1)
        valid=hi>lo;hi=np.maximum(lo,hi)
        q=np.zeros(len(ro));qmax=np.zeros(len(ro));inv=np.array(r['inv']);peak=r['peak']
        # Independent high-resolution quadrature in world space.
        for step in range(2048):
            t=lo+(hi-lo)*(step+.5)/2048
            x=(ro+t[:,None]*rd)@R
            y=peak*np.exp(-.5*np.sum(x*x*inv,axis=1))
            q+=y;qmax=np.maximum(qmax,y)
        q*=((hi-lo)/2048);qmax*=valid
        # Convergence check for qmax sampling is recorded as a bounded
        # diagnostic (not used as the line-integral reference).
        observed=np.array(r['pixels']).reshape(-1,4)
        delta=np.abs(q-observed[:,0]);delta_peak=np.abs(qmax-observed[:,1])
        high=q>1e-3
        result=dict(kind=r['kind'],t=r['t'],rays=len(q),column_max_abs=float(delta.max()),column_rms=float(np.sqrt(np.mean(delta**2))),column_relative_max_active=float(np.max(delta[high]/q[high])),sampled_peak_max_abs=float(delta_peak.max()),gl=r['gl'])
        assert not r['gl'] and delta.max()<1e-5 and result['column_relative_max_active']<.001 and delta_peak.max()<3e-5
        results.append(result)
    Path(dest).write_text(json.dumps(results,indent=2))
if __name__=='__main__':main(*sys.argv[1:])

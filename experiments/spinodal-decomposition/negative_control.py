"""Rejected baseline, deliberately missing the Hermitian projection."""
from solver import Model
import numpy as np,json
from pathlib import Path
class Unprojected(Model):
    def step(self,h,dt,method="etd2",coeff=None):
        e,p1,p2=self.coeff(dt) if coeff is None else coeff
        n0=self.nonlinear(h);stage=e*h+p1*n0;out=stage+p2*(self.nonlinear(stage)-n0)
        out[0,0,0]=h[0,0,0];return out*self.mask
    def run_unsafe(self):
        h=self.initial();previous=self.stats(h)['energy'];t=0.;last=None
        while t<180-1e-10:
            d=min(.5,180-t)
            while True:
                nxt=self.step(h,d);e=self.stats(nxt)['energy']
                if np.isfinite(e) and e<=previous+1e-12:break
                d*=.5
                if d<1e-6:
                    projected=self.fft(self.inv(h))
                    result=dict(t=t,relative_nonhermitian=float(np.linalg.norm(h-projected)/np.linalg.norm(h)),raw_energy=self.stats(h)['energy'],physical_energy=self.stats(projected)['energy'],energy_gate_exhausted=True)
                    return result
            h=nxt;t+=d;previous=e
        projected=self.fft(self.inv(h));return dict(t=t,relative_nonhermitian=float(np.linalg.norm(h-projected)/np.linalg.norm(h)),raw_energy=self.stats(h)['energy'],physical_energy=self.stats(projected)['energy'],energy_gate_exhausted=False)
if __name__=='__main__':
 result=Unprojected().run_unsafe()
 Path('output').mkdir(exist_ok=True);Path('output/negative-control.json').write_text(json.dumps(result,indent=2));print(result)

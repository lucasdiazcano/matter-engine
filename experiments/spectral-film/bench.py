import json,time,unittest
import numpy as np
from spectral import *
class Test(unittest.TestCase):
    def test_zero(self):
        self.assertLess(abs(airy(np.linspace(.01,1,100),0,[450,550,650])).max(),1e-12)
    def test_bounds(self):
        o=airy(np.linspace(.001,1,200)[:,None],np.linspace(0,1600,101)[None,:],[380,500,780])
        self.assertGreaterEqual(o.min(),-1e-10);self.assertLessEqual(o.max(),1+1e-10)
    def test_quarter(self):
        n=1.337; R=((1-n)/(1+n))**2
        self.assertAlmostEqual(float(airy(1,550/(4*n),[550])[0]),4*R/(1+R)**2,places=12)
    def test_white(self):
        np.testing.assert_allclose(weights(np.arange(380,781,2)).sum(axis=0),1,atol=3e-7)
    def test_quadrature(self):
        mu=np.linspace(.02,1,40)[:,None];d=np.linspace(0,1600,41)[None,:]
        e=abs(spectral(mu,d,.5)-spectral(mu,d,1)); self.assertLess(np.quantile(e,.99),.0002); self.assertLess(e.max(),.002)
if __name__=='__main__':
    suite=unittest.main(exit=False); assert suite.result.wasSuccessful()
    rng=np.random.default_rng(727);mu=rng.uniform(.001,1,24000);d=rng.uniform(0,1600,24000)
    start=time.perf_counter(); ref=np.concatenate([spectral(mu[i:i+1000],d[i:i+1000],.25) for i in range(0,len(mu),1000)]);tref=time.perf_counter()-start
    result={'render_reference_s':tref}
    for sigma in [0,25]:
        start=time.perf_counter();table=lut(sigma);b=time.perf_counter()-start
        np.save(f'lut-{sigma}.npy',table)
        start=time.perf_counter(); out=lookup(table,mu,d);tl=time.perf_counter()-start
        target=ref if sigma==0 else spectral(mu,d,1,sigma)
        e=np.abs(out-target)
        result[f'lut_{sigma}']={'bake_s':b,'query_s':tl,'mae_linear':float(e.mean()),'p99_abs':float(np.quantile(e,.99)),'max_abs':float(e.max()),'bytes':table.nbytes}
    e=abs(rgb3(mu,d)-ref);result['three_wavelength']={'mae_linear':float(e.mean()),'p99_abs':float(np.quantile(e,.99)),'max_abs':float(e.max())}
    assert result['lut_0']['p99_abs']<.0005 and result['lut_0']['max_abs']<.003
    print(json.dumps(result,indent=2));open('metrics.json','w').write(json.dumps(result,indent=2))

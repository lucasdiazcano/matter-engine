import unittest
import numpy as np
from solver import Model
class TestCH(unittest.TestCase):
    def test_constant(self):
        for m in [-.45,0,.7]:
            a=Model(n=32,mean=m);h=np.zeros((32,32,17),complex)
            self.assertEqual(np.max(abs(a.step(h,1))),0)
    def test_initial_grid(self):
        a,b=Model(32),Model(64)
        np.testing.assert_allclose(a.inv(a.initial()),b.inv(b.initial())[::2,::2,::2],atol=1e-14)
    def test_linear_growth(self):
        m=Model(n=32);h=np.zeros((32,32,17),complex);h[3,0,0]=h[-3,0,0]=1e-7*m.n**3
        out=m.step(h,1)
        self.assertAlmostEqual((out[3,0,0]/h[3,0,0]).real,np.exp(m.linear[3,0,0]),places=12)
    def test_energy_and_mass(self):
        for mean in [0,-.45]:
            m=Model(n=32,mean=mean);f,stats,meta=m.run(m.initial(),.75,12,frame_count=7)
            self.assertLess(max(abs(s['mean']-mean) for s in stats),1e-14)
            self.assertTrue(all(b['energy']<=a['energy']+1e-12 for a,b in zip(stats,stats[1:])))
            self.assertLessEqual(meta['max_rise'],1e-12)
    def test_stable_high_mode(self):
        m=Model(n=32);h=np.zeros((32,32,17),complex);h[7,0,0]=h[-7,0,0]=1e-7*m.n**3
        self.assertLess(abs(m.step(h,1)[7,0,0]),abs(h[7,0,0]))
    def test_cubic_no_alias(self):
        a=Model(32);h=np.zeros((32,32,17),complex);h[7,0,0]=h[-7,0,0]=.2*32**3
        # 3*7 folds to -11, outside retained |m|<8.
        n=a.nonlinear(h); n[7,0,0]=n[-7,0,0]=0
        self.assertLess(np.max(abs(n)),1e-10)
    def test_hermitian_unstable(self):
        m=Model(n=32);h=m.initial()
        # Roundoff-like antisymmetry is invisible to inverse real FFT but linear growth amplifies it.
        h[3,0,0]+=1e-5j
        for _ in range(120):h=m.step(h,.5)
        self.assertLess(np.linalg.norm(h-m.fft(m.inv(h)))/max(np.linalg.norm(h),1),1e-12)
    def test_clock_rejects_invalid(self):
        m=Model(n=32)
        for dt in [0,-1,float('nan'),float('inf')]:
            with self.assertRaises(ValueError):m.run(m.initial(),dt,2)
    def test_energy_gradient(self):
        m=Model(n=32);h=m.initial();h=m.step(h,.5)
        v=m.inv(h);mu=m.fft(v**3-v)+m.kappa*m.k2*h
        slope=-np.sum(m.k2*abs(mu)**2*m.w)/m.n**6
        fd=(m.stats(m.step(h,1e-5))['energy']-m.stats(h)['energy'])/1e-5
        self.assertAlmostEqual(float(fd/slope),1,places=4)
if __name__=='__main__':unittest.main()

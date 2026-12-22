import unittest
import numpy as np
from vortex3d import Vortex
class TestVortex(unittest.TestCase):
    def test_initial(self):
        v=Vortex(24); s=v.stats()
        self.assertAlmostEqual(s['energy'],.125,places=12)
        self.assertAlmostEqual(s['enstrophy'],.375,places=12)
        self.assertLess(s['divergence'],1e-12)
    def test_project(self):
        v=Vortex(24)
        rng=np.random.default_rng(162)
        f=v.project(v.forward(rng.normal(size=(3,24,24,24))))
        self.assertLess(np.max(abs(np.sum(v.k*f,axis=0)))/np.max(abs(f)),1e-12)
        self.assertEqual(np.count_nonzero(f[:,~v.mask]),0)
    def test_inviscid_energy(self):
        v=Vortex(24,nu=0)
        for _ in range(20): v.step(.02)
        self.assertAlmostEqual(v.stats()['energy'],.125,places=9)
    def test_viscous_budget(self):
        v=Vortex(24)
        s=v.stats(); e=s['energy']; prev=s['dissipation']; loss=0
        for _ in range(40):
            v.step(.025); s=v.stats()
            loss+=.025*(prev+s['dissipation'])/2; prev=s['dissipation']
        self.assertLess(abs(e-s['energy']-loss),2e-7)
        self.assertLess(s['divergence'],1e-12)
        self.assertGreater(s['uz_rms'],.05)
        self.assertGreater(s['stretching'],0)
    def test_analytic_shear(self):
        v=Vortex(24); x=np.arange(24)*2*np.pi/24
        u=np.zeros((3,24,24,24));u[0]=np.sin(x)[None,:,None]
        v.u=v.forward(u)
        for _ in range(20): v.step(.1)
        np.testing.assert_allclose(v.inverse(v.u),u*np.exp(-.02),atol=1e-11)
if __name__=='__main__':unittest.main()

import unittest
import numpy as np
from scipy.linalg import expm
from scipy.optimize import brentq
from model import Column,analytical,explicit_euler
class Tests(unittest.TestCase):
    def test_convergence(self):
        for double in (False,True):
            errors=[]
            for n in (32,64,128):
                c=Column(n,bottom_drained=double)
                errors.append(np.sqrt(np.mean((c.pressure(.061)-analytical(n,.061,double))**2)))
            self.assertLess(errors[-1],errors[0]/10)
    def test_pressure_bounds_and_mass(self):
        for double in (False,True):
            c=Column(128,bottom_drained=double)
            old=1.
            for t in np.geomspace(.0001,2,30):
                u=c.pressure(t)
                self.assertGreaterEqual(u.min(),-1e-11);self.assertLessEqual(u.max(),1+1e-11)
                self.assertLessEqual(u.mean(),old+1e-11);old=u.mean()
                self.assertAlmostEqual(u.mean()+c.drainage(t).sum(),1,places=10)
                self.assertAlmostEqual(c.geometry(t)[-1],1-.04*(1-u.mean()),places=12)
    def test_four_times(self):
        times=[]
        for double in (False,True):
            c=Column(256,bottom_drained=double)
            times.append(brentq(lambda t:c.pressure(t).mean()-.1,0,2))
        self.assertAlmostEqual(times[0]/times[1],4,places=3)
    def test_heterogeneous_independent(self):
        n=24; c=Column(n,np.r_[np.ones(n//2)*.03,np.ones(n//2)],True)
        A=np.diag(c.diag)+np.diag(c.off,1)+np.diag(c.off,-1)
        for t in (.0001,.04,.4):
            np.testing.assert_allclose(c.pressure(t),expm(t*A)@np.ones(n),atol=3e-12)
            self.assertAlmostEqual(c.pressure(t).mean()+c.drainage(t).sum(),1,places=10)
    def test_geometry(self):
        c=Column(64);self.assertTrue(np.all(np.diff(c.geometry(.3))>0))
        np.testing.assert_allclose(c.geometry(0),np.linspace(0,1,65),atol=1e-14)
    def test_bad_inputs(self):
        for n,d in ((0,1),(20,-1),(20,np.nan)):
            with self.assertRaises(ValueError):Column(n,d)
        with self.assertRaises(ValueError):Column(8).pressure(-1)
if __name__=='__main__':unittest.main()

import unittest,numpy as np
from scipy.special import erfc
from solver import *
from generate import extract

class Tests(unittest.TestCase):
    def test_phase_law(self):
        a=np.array([-1.,0.,1.,2.,3.])
        np.testing.assert_array_equal(temperature(a,2),[-1,0,0,0,1])
        np.testing.assert_array_equal(liquid_fraction(a,2),[0,0,.5,1,1])
    def test_insulated(self):
        e=Enthalpy(9,3,2,{},initial=np.random.default_rng(10).uniform(0,3,(9,)*3))
        old=e.h.mean();e.advance(.04)
        self.assertLess(abs(old-e.h.mean()),1e-14)
        self.assertLess(e.max_residual,1e-14)
    def test_energy(self):
        e=Enthalpy(20,3,2,walls(20,'asymmetric'));e.advance(.12)
        self.assertLess(e.max_residual,1e-12)
        self.assertAlmostEqual(e.influx,2*e.fraction().mean()+temperature(e.h,2).mean(),12)
        self.assertTrue(np.min(e.h)>=0)
    def test_neumann(self):
        for L in (1.,4.):
            e=Enthalpy(128,1,L,{(0,0):1.});e.advance(.08)
            self.assertLess(abs(e.fraction().mean()-neumann_front(.08,L)),.0002)
    def test_no_phase_temperature(self):
        e=Enthalpy(128,1,0,{(0,0):1.});e.advance(.008)
        x=(np.arange(128)+.5)/128
        self.assertLess(np.max(abs(e.h-erfc(x/(2*np.sqrt(.008))))),.0006)
    def test_symmetric_invariance(self):
        e=Enthalpy(16,3,2,walls(16,'uniform'));e.advance(.025)
        np.testing.assert_allclose(e.h,e.h.transpose(1,0,2),atol=3e-15)
        np.testing.assert_allclose(e.h,e.h[::-1,:,:],atol=3e-15)
    def test_monotone_fusion(self):
        e=Enthalpy(20,3,2,walls(20,'asymmetric'));e.advance(.04);a=e.h.copy();e.advance(.08)
        self.assertGreaterEqual(np.min(e.h-a),-1e-14)
    def test_mesh(self):
        e=Enthalpy(16,3,2,walls(16,'asymmetric'));e.advance(.04)
        p,i,err=extract(e.fraction())
        self.assertLess(err,1e-5)
        self.assertTrue(np.all(i<len(p)))
        self.assertLess(np.max(abs(np.linalg.norm(p[:,3:6],axis=1)-1)),1e-6)
    def test_refusal(self):
        e=Enthalpy(16,3,2,{})
        with self.assertRaises(ValueError):e.step(1)
        with self.assertRaises(ValueError):e.advance(float('nan'))
        with self.assertRaises(ValueError):Enthalpy(16,3,2,{(3,0):0})
if __name__=='__main__':unittest.main()

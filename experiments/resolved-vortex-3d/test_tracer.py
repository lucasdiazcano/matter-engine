import unittest
import numpy as np
from tracer3d import faces,divergence,step
from vortex3d import Vortex
class Transport(unittest.TestCase):
    def test_discrete_projection(self):
        f=faces(np.random.default_rng(5).normal(size=(3,16,16,16)))
        self.assertLess(abs(divergence(f)).max(),1e-12)
    def test_invariant(self):
        v=Vortex(24);f=faces(v.inverse(v.u))
        q=np.ones((2,24,24,24))
        np.testing.assert_allclose(step(q,f,.12,.0006),q,atol=1e-13)
    def test_positive_conservative(self):
        v=Vortex(24);f=faces(v.inverse(v.u))
        q=np.random.default_rng(1).random((2,24,24,24))**8
        for limited in (True,False):
            z=step(q,f,.35,.0006,limited)
            self.assertGreaterEqual(z.min(),0.)
            np.testing.assert_allclose(z.sum(axis=(1,2,3)),q.sum(axis=(1,2,3)),atol=1e-10)
if __name__=='__main__':unittest.main()

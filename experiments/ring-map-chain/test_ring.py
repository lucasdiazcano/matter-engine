import unittest
import numpy as np
from ring import *
from billow_ring import cloud_sample,prescribed_coords
class RingTests(unittest.TestCase):
    def test_ring_projection(self):
        v=initial_velocity(32)
        s=v.stats()
        self.assertLess(s['divergence'],1e-11)
        self.assertGreater(s['energy'],0.)
        u=v.inverse(v.u)
        self.assertAlmostEqual(np.max(np.linalg.norm(u,axis=0)),1.25,places=11)
    def test_uniform_backward(self):
        n=12;x=grid(n);u=np.zeros_like(x);u[1]=.7;co=prefilter(u)
        p=depart(co,co,x,.2)
        np.testing.assert_allclose(p-x,np.broadcast_to(np.array([0,-.14,0])[:,None,None,None],x.shape),atol=1e-6)
    def test_composed_uniform_periodic(self):
        n=12;x=grid(n);co=prefilter(np.broadcast_to(np.array([.5,-.2,.1])[:,None,None,None],x.shape))
        v=[co]*7
        d=backmap(v,3,0,np.zeros_like(x),x,.1)
        d2=backmap(v,6,3,d,x,.1)
        np.testing.assert_allclose(d2,np.broadcast_to(np.array([-.3,.12,-.06])[:,None,None,None],x.shape),atol=2e-6)
    def test_jacobian_shear(self):
        x=grid(16);d=np.zeros_like(x);d[0]=.16*np.sin(x[1]);np.testing.assert_allclose(jacobian(d),1.,atol=1e-6)
    def test_zero_map_material_reproduction(self):
        q=initial_dye(32);x=grid(32);np.testing.assert_allclose(reconstruct(q,np.zeros_like(x),x),q,atol=4e-6)
    def test_no_negative_dye(self):
        self.assertGreaterEqual(float(initial_dye(32).min()),0)
    def test_prescribed_t0(self):
        x=grid(12);np.testing.assert_allclose(prescribed_coords(x,0),x,atol=1e-6)
if __name__=='__main__':unittest.main()

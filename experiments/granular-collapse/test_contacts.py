import unittest
import numpy as np
from simulate import World, R0, DT, REST, ZETA, clamped_restitution, cap_force, initial

def collision(dt,offset=0.,mu=0.):
    w=World([[-.06,offset,0.],[.06,0.,0.]],[R0,R0],mu=mu,gravity=0.,dt=dt,rolling=.06 if mu else 0.)
    w.v[0,0]=1.;w.v[1,0]=-1.
    initial_p=(w.m[:,None]*w.v).sum(axis=0)
    initial_l=(np.cross(w.p,w.m[:,None]*w.v)+w.I[:,None]*w.w).sum(axis=0)
    hit=False
    for _ in range(round(.10/dt)):
        w.step(floor=False)
        hit|=w.contacts>0
        if hit and w.contacts==0:break
    assert hit
    p=(w.m[:,None]*w.v).sum(axis=0)
    l=(np.cross(w.p,w.m[:,None]*w.v)+w.I[:,None]*w.w).sum(axis=0)
    return w,p-initial_p,l-initial_l

class ContactTests(unittest.TestCase):
    def test_clamped_analytic_restitution(self):
        self.assertAlmostEqual(clamped_restitution(ZETA),REST,places=12)
        for dt in [DT,DT/2]:
            w,p,l=collision(dt)
            self.assertLess(abs(abs(w.v[0,0])-REST),.012)
            self.assertLess(np.linalg.norm(p),1e-10)
            self.assertLess(w.overlap,.03)
    def test_oblique_pair_conserves_momentum_and_has_spin(self):
        w,p,l=collision(DT,.025,.65)
        self.assertLess(np.linalg.norm(p),1e-10)
        self.assertLess(np.linalg.norm(l),1e-9)
        self.assertGreater(np.linalg.norm(w.w),.01)
        self.assertLess(w.max_coulomb,1e-10)
    def test_tangent_bound_and_projection(self):
        n=np.array([[1.,0,0],[0,0,1.]])
        h,f=cap_force(np.array([[2.,1.,0],[0,4.,2.]]),np.ones((2,3))*.1,n,np.array([2.,3.]),.5,.01)
        self.assertTrue(np.all(np.linalg.norm(f,axis=1)<=np.array([1.,1.5])+1e-12))
        # Slip passed to cap_force must be tangent; project input for test.
        slip=np.ones((2,3));slip-=n*np.sum(n*slip,axis=1)[:,None]
        h,f=cap_force(np.ones_like(n),slip,n,np.array([2.,3.]),.5,.01)
        self.assertLess(np.max(np.abs(np.sum(h*n,axis=1))),1e-12)
    def test_deterministic_initial_geometry(self):
        a,b=initial(214);c,d=initial(214)
        np.testing.assert_array_equal(a,c);np.testing.assert_array_equal(b,d)
        self.assertEqual(len(b),621)
if __name__=='__main__':unittest.main()

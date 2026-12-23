import unittest, math
import numpy as np
from ygb import *

class Tests(unittest.TestCase):
    def test_speeds(self):
        d=Drop();self.assertAlmostEqual(d.speed,6.666666666666667e-6)
        self.assertEqual(Drop(gradient=0).speed,0)
        self.assertEqual(Drop(gradient=-100).speed,-d.speed)
        self.assertEqual(Drop(gradient=50).speed,d.speed/2)
        self.assertLess(d.dimensionless["Pe"],.05);self.assertLess(d.dimensionless["Re"],1e-3);self.assertLess(d.dimensionless["Ca"],1e-3)
    def test_integer_input_preserves_velocity(self):
        np.testing.assert_array_equal(inner([[0,0,0]]),[[0.,0.,1.5]])
    def test_surface(self):
        rng=np.random.default_rng(9);p=rng.normal(size=(500,3));p/=np.linalg.norm(p,axis=1)[:,None]
        a,b=inner(p),outer(p);np.testing.assert_allclose(a,b,atol=2e-15,rtol=0)
        self.assertLess(np.max(abs((a*p).sum(axis=1))),1e-15)
    def test_tangential_stress(self):
        d=Drop(viscosity_int=.13,conductivity_int=.19)
        for theta in np.linspace(.1,math.pi-.1,15):
            er=np.array([math.sin(theta),0,math.cos(theta)])
            et=np.array([math.cos(theta),0,-math.sin(theta)])
            h=1e-5
            def stress(fn,mu):
                radial=(np.dot(fn(er*(1+h)),et)-np.dot(fn(er*(1-h)),et))/(2*h)
                return mu*d.speed/d.radius*(radial-np.dot(fn(er),et))
            jump=stress(outer,d.viscosity_ext)-stress(inner,d.viscosity_int)
            grad=-d.sigma_T*(3*d.conductivity_ext/(2*d.conductivity_ext+d.conductivity_int))*d.gradient*math.sin(theta)
            self.assertAlmostEqual(jump,-grad,places=10)
    def test_incompressibility(self):
        rng=np.random.default_rng(2);p=rng.uniform(-.5,.5,(300,3));q=p+np.array([2.,0,0])
        for v,fn in [(p,inner),(q,outer)]:
            eps=1e-5
            div=0
            for i in range(3):
                e=np.eye(3)[i]*eps
                div+=(fn(v+e)[:,i]-fn(v-e)[:,i])/(2*eps)
            self.assertLess(np.max(abs(div)),1e-9)
    def test_streamfunction(self):
        p=np.array([[.31,.12,-.3],[.6,.2,.2],[0,0,.4]])
        a=advect(p,2.7,240);b=advect(a,-2.7,240)
        np.testing.assert_allclose(b,p,atol=1e-7,rtol=0)
        self.assertLess(np.max(abs(streamfunction(a)-streamfunction(p))),1e-8)
        self.assertLess(np.max(np.linalg.norm(a,axis=1)),1.)
    def test_convergence(self):
        p=np.array([[.45,.21,.23],[.35,.21,-.33]])
        ref=advect(p,2.7,2048)
        e=[np.max(np.linalg.norm(advect(p,2.7,n)-ref,axis=1)) for n in (16,32,64,128)]
        self.assertTrue(all(a/b>12 for a,b in zip(e,e[1:])))
    def test_far_field(self):
        p=np.array([[1e4,2e4,3e4]])
        np.testing.assert_allclose(outer(p)+[0,0,1],0,atol=1e-13)
    def test_refuse(self):
        for v in [0,-1,float('nan'),float('inf')]:
            with self.assertRaises(ValueError):Drop(radius=v)
        with self.assertRaises(ValueError):advect([[0,0,0]],1,0)
        with self.assertRaises(ValueError):outer([[0,0,0]])
if __name__=='__main__':unittest.main()

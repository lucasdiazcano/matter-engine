import unittest
import numpy as np
from acoustic import *
class Tests(unittest.TestCase):
    def setUp(self): self.m,self.ps=fixture()
    def test_contrast(self):
        self.assertAlmostEqual(contrast(self.m,self.ps[0]),.2)
        self.assertAlmostEqual(contrast(self.m,self.ps[1]),-.2)
    def test_force_potential(self):
        m=self.m; x=np.linspace(.0001,.0021,20); h=1e-9
        for p in self.ps:
            f=-(potential(x+h,m,p)-potential(x-h,m,p))/(2*h)
            np.testing.assert_allclose(f,6*np.pi*m.viscosity*p.radius*velocity(x,m,p),rtol=1e-8,atol=1e-22)
    def test_convergence(self):
        x=np.linspace(.00001,.00224,200); m=self.m
        for p in self.ps:
            a=exact(x,12,m,p)
            e=[np.max(np.abs(integrate(x,12,m,p,n)-a)) for n in [30,60,120,240]]
            self.assertTrue(all(a>b*10 for a,b in zip(e,e[1:])),e)
    def test_stability(self):
        m=self.m; x=np.arange(7)*np.pi/(2*m.k)
        for p in self.ps: np.testing.assert_array_equal(exact(x,100,m,p),x)
    def test_energy(self):
        x=np.linspace(.00001,.00224,200); m=self.m
        for p in self.ps:
            e=np.array([potential(exact(x,t,m,p),m,p) for t in np.linspace(0,20,50)])
            self.assertTrue(np.all(np.diff(e,axis=0)<=1e-25))
    def test_zero_time_and_zero_contrast(self):
        x=np.linspace(0,.00225,41); m=self.m
        np.testing.assert_array_equal(exact(x,0,m,self.ps[0]),x)
        p=Sphere(8e-6,m.density,m.compressibility)
        np.testing.assert_allclose(exact(x,100,m,p),x,atol=1e-18)
    def test_pressure_off_and_scaling(self):
        m=self.m; p=self.ps[0]; x=np.linspace(0,.00225,203)
        np.testing.assert_allclose(exact(x,9.1,Medium(pressure=0),p),x,atol=3e-19)
        self.assertAlmostEqual(speed(Medium(pressure=m.pressure/2),p)/speed(m,p),.25)
        self.assertAlmostEqual(speed(m,Sphere(p.radius/2,p.density,p.compressibility))/speed(m,p),.25)
    def test_validation(self):
        with self.assertRaises(ValueError): Medium(viscosity=0)
        with self.assertRaises(ValueError): Sphere(float('nan'),1000,1e-9)
        with self.assertRaises(ValueError): speed(self.m,Sphere(.001,1000,1e-9))
        with self.assertRaises(ValueError): exact([0],-1,self.m,self.ps[0])
if __name__=='__main__': unittest.main()

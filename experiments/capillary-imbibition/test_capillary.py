import unittest, math, random
from capillary import *
class Test(unittest.TestCase):
    def test_washburn(self):
        t=Tube([0,.004],[2e-5,2e-5])
        for x in [.00001,.001,.003,.004]:
            expected=2*t.fluid.viscosity*x*x/(t.fluid.drive*2e-5)
            self.assertAlmostEqual(t.at_x(x)[2]/expected,1)
            self.assertAlmostEqual(t.front(expected)/x,1)
    def test_exact_integrals(self):
        a,b,L=1e-5,3e-5,.004
        t=Tube([0,L],[a,b])
        self.assertAlmostEqual(t.I[-1]/(L*(a**-3-b**-3)/(3*(b-a))),1)
        self.assertAlmostEqual(t.V[-1]/(math.pi*L*(a*a+a*b+b*b)/3),1)
    def test_uniform_control(self):
        t=Tube([0,.002,.004],[1e-5,3e-5,1e-5]); c=t.uniform_volume_control()
        self.assertAlmostEqual(c.V[-1]/t.V[-1],1)
    def test_continuity(self):
        t=Tube([0,.001,.002,.004],[1e-5,3e-5,1e-5,3e-5])
        for i in range(1,len(t.x)-1):
            for a,b in zip(t._partial(i-1,1),t._partial(i,0)):self.assertAlmostEqual(a,b)
    def test_mass(self):
        t=Tube([0,.001,.002,.004],[1e-5,3e-5,1e-5,3e-5])
        for x in [.0007,.0014,.003]:
            _,_,tt,_=t.at_x(x); h=tt*1e-5
            va=t.at_x(t.front(tt-h))[1]; vb=t.at_x(t.front(tt+h))[1]
            self.assertAlmostEqual((vb-va)/(2*h)/t.flux(x),1,places=7)
    def test_monotonic(self):
        t=Tube([0,.001,.002],[2e-5,1e-5,3e-5])
        y=[t.front(t.T[-1]*i/100) for i in range(101)]
        self.assertTrue(all(a<b for a,b in zip(y,y[1:])))
    def test_reject(self):
        for x,r in [([0,0],[1,1]),([0,1],[1,0]),([0,1],[1,float('nan')])]:
            with self.assertRaises(ValueError):Tube(x,r)
        for a in [90,95,-1,float('nan')]:
            with self.assertRaises(ValueError):Fluid(angle_deg=a)
        with self.assertRaises(ValueError):Tube([0,1],[1,1]).flux(0)
    def test_scaling(self):
        t=Tube([0,.001,.002],[2e-5,1e-5,3e-5])
        q=Tube(t.x,[2*r for r in t.r],t.fluid)
        self.assertAlmostEqual(2*q.T[-1]/t.T[-1],1)
        self.assertAlmostEqual(q.V[-1]/t.V[-1],4)
if __name__=='__main__': unittest.main()

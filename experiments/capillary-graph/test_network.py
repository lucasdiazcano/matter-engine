import unittest
import math
import numpy as np
from network import Edge,Front,Network,independent

def u(x):return x*1e-6
def symmetric(n=2,split=False):
    es=[Edge(0,1,.002,u(120))] if not split else [Edge(0,2,.001,u(120)),Edge(2,1,.001,u(120))]
    return Network(3 if split else 2,es,[Front(1,.006,u(100),.0015)]*n)

class HydraulicGraphTests(unittest.TestCase):
    def test_analytic_single_and_symmetric(self):
        for n in (1,2,3):
            net=symmetric(n);s=net.integrate()
            r=net.r[0];R0=1/net.ge[0];k=1/net.gf0[0];x=net.lengths[0];x0=net.initial[0]
            t=net.area[0]/net.pc[0]*(n*R0*(x-x0)+k/2*(x*x-x0*x0))
            self.assertLess(abs(s.t[-1]-t)/t,1e-8)
            self.assertLess(np.ptp(s.y[:-1,-1]),1e-12)
    def test_refinement(self):
        a,b=symmetric(),symmetric(split=True)
        sa,sb=a.integrate(),b.integrate()
        self.assertLess(abs(sa.t[-1]-sb.t[-1]),1e-9)
    def test_independent_analytic(self):
        a=Network(2,[Edge(0,1,.001,u(100))],[Front(0,.006,u(120),.0015)])
        s=a.integrate();t=np.linspace(0,s.t[-1],31)
        np.testing.assert_allclose(s.sol(t)[:-1].T,independent(a,t),rtol=2e-8)
    def test_nonzero_inlet(self):
        a=Network(2,[Edge(0,1,.001,u(100))],[Front(0,.006,u(120),.0015)],inlet=150.)
        s=a.integrate();t=np.linspace(0,s.t[-1],31)
        np.testing.assert_allclose(s.sol(t)[:-1].T,independent(a,t),rtol=2e-8)
        with self.assertRaises(ValueError):independent(a,-1.)
    def test_conservation_energy(self):
        a=symmetric();s=a.integrate()
        for t in np.linspace(0,s.t[-1],51):
            y=s.sol(t);p,q,qf,inlet,res,diss,drive=a.state(y[:-1])
            self.assertLess(max(abs(res))/inlet,1e-12)
            self.assertLess(abs(diss-drive)/drive,1e-12)
            self.assertLess(abs(y[-1]-np.dot(a.area,y[:-1]-a.initial))/max(y[-1],1e-12),1e-10)
    def test_loop_symmetry(self):
        es=[Edge(0,1,.003,u(140)),Edge(0,2,.003,u(140)),Edge(1,2,.004,u(145))]
        a=Network(3,es,[Front(1,.006,u(100),.0015),Front(2,.006,u(100),.0015)])
        p,q,*_=a.state(a.initial)
        self.assertLess(abs(q[-1]),1e-24)
        self.assertAlmostEqual(p[1],p[2],places=10)
    def test_negative_front_rejected(self):
        a=Network(2,[Edge(0,1,.003,u(60))],[Front(1,.006,u(50),.001),Front(1,.006,u(210),.001)])
        self.assertTrue(np.any(a.state(a.initial,allow_reverse=True)[2]<0))
        with self.assertRaises(ValueError):a.integrate()
    def test_invalid_graph(self):
        f=[Front(1,.006,u(100),.0015)]
        for es in ([],[Edge(0,1,0,u(100))],[Edge(0,1,.003,u(100)),Edge(1,0,.003,u(100))]):
            with self.assertRaises(ValueError):Network(2,es,f)
        with self.assertRaises(ValueError):Network(2,[Edge(0,1,.003,u(100))],[Front(1,.006,u(100),0)])
    def test_checked_bounds(self):
        a=symmetric()
        with self.assertRaises(ValueError):a.state(a.lengths+1e-4)
        for kw in (dict(rtol=0),dict(tmax=float("inf")),dict(max_step=0),dict(method="bad")):
            with self.assertRaises(ValueError):a.integrate(**kw)
    def test_no_breakthrough(self):
        with self.assertRaises(ValueError):symmetric().integrate(tmax=.01)

if __name__=='__main__':unittest.main()

import unittest,math
from model import *
class Tests(unittest.TestCase):
    def test_cap_volume_angles(self):
        for a in [.0001,.0004,.002]:
            for d in [1,20,45,70,100,155,179]:
                v=a**3*factor(d*pi/180);c=cap(v,a)
                self.assertAlmostEqual(c.theta,d*pi/180,12)
                self.assertAlmostEqual(pi*c.h*(3*a*a+c.h*c.h)/6/v,1,13)
    def test_stick_advance_recede(self):
        h=MODELS[1].history(LOAD);a=h.sample(0)[0].a
        self.assertAlmostEqual(h.sample(.1)[0].a,a,14)
        self.assertEqual(h.sample(3)[1],"ADVANCING")
        self.assertEqual(h.sample(5)[1],"PINNED")
        self.assertEqual(h.sample(7.49)[1],"RECEDING")
        self.assertGreater(h.sample(8)[0].a,a)
    def test_no_hysteresis(self):
        h=MODELS[0].history(LOAD)
        for i in range(193):
            c,_=h.sample(i/24);self.assertAlmostEqual(c.theta,Y,13)
    def test_subdivision(self):
        for m in MODELS:
            h=m.history(LOAD)
            dense=[]
            for (a,va),(b,vb) in zip(LOAD,LOAD[1:]):
                dense.extend((a+(b-a)*i/100,va+(vb-va)*i/100) for i in range(100))
            dense.append(LOAD[-1])
            h2=m.history(dense)
            for i in range(193):self.assertAlmostEqual(h.sample(i/24)[0].a,h2.sample(i/24)[0].a,14)
    def test_shape(self):
        c=MODELS[1].history(LOAD).sample(2)[0]
        self.assertAlmostEqual((c.h-c.R)**2+c.a**2,c.R**2,15)
    def test_minor_loop_returns_to_previous_maximum(self):
        path=((0,.08e-9),(1,.36e-9),(2,.20e-9),(3,.36e-9),(4,.08e-9))
        h=MODELS[1].history(path)
        self.assertAlmostEqual(h.sample(1)[0].a,h.sample(3)[0].a,14)
        self.assertAlmostEqual(h.sample(4)[0].a,MODELS[1].history(LOAD).sample(8)[0].a,14)
    def test_invalid(self):
        for x in [0,-1,float("nan"),True]:
            with self.assertRaises(ValueError): radius(x,Y)
        with self.assertRaises(ValueError):Wetting(Y,.4,2.)
        with self.assertRaises(ValueError):MODELS[1].history([(0,1e-10),(0,2e-10)])
        with self.assertRaises(ValueError):MODELS[1].history(LOAD,1.)
if __name__=="__main__":unittest.main()

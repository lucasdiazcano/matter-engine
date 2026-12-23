import unittest, math
from model import *
class Checks(unittest.TestCase):
    def test_elastic(self):
        for t in [0,.3,1,3,4,5,8]:
            s,e,z,*_=History(MATERIALS[0],LOAD).sample(t)
            self.assertEqual(e,s); self.assertEqual(z,0)
    def test_maxwell(self):
        h=History(MATERIALS[2],LOAD)
        self.assertAlmostEqual(h.sample(8)[1],.026*3.6/1.4,14)
    def test_sls(self):
        m=MATERIALS[1]; h=History(m,LOAD)
        self.assertAlmostEqual(h.sample(8)[1],h.sample(4.4)[1]*math.exp(-m.a*3.6),14)
    def test_subdivision(self):
        for m in [*MATERIALS,Solid(1e-12,1,2),Solid(.8,.2,1e-4)]:
            one=m.ramp(.01,.02,.03,1)
            many=.01
            for i in range(100):
                many=m.ramp(many,.02+.01*i/100,.02+.01*(i+1)/100,.01)
            self.assertAlmostEqual(one,many,12)
    def test_energy(self):
        for mat in MATERIALS:
            s,e,z,de,diss,u=History(mat,LOAD).sample(2)
            self.assertGreaterEqual(diss,0); self.assertGreaterEqual(u,0)
    def test_invalid(self):
        for a in [(-1,1,1),(0,0,1),(0,1,0),(float('nan'),1,1),(True,1,1)]:
            with self.assertRaises(ValueError): Solid(*a)
        with self.assertRaises(ValueError): History(MATERIALS[0],[(0,1),(0,2)])
        with self.assertRaises(ValueError): History(MATERIALS[0],LOAD).sample(10)
if __name__=="__main__": unittest.main()

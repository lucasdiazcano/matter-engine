import unittest
import numpy as np
from flowmap import initial,frame
class FlowMapTest(unittest.TestCase):
 def test_material_integral(self):
  # Coarse fixture, bounded domain; compare absolute discretization loss.
  a,b=initial(72);aa,bb=frame(a,b,1.3)
  for p,q in [(a,aa),(b,bb)]:
   self.assertTrue(np.isfinite(q).all())
   self.assertGreaterEqual(q.min(),0)
   self.assertLess(abs(float(q.sum()/p.sum()-1)),.01)
 def test_zero_identity(self):
  a,b=initial(48);aa,bb=frame(a,b,0.)
  self.assertLess(np.max(np.abs(a-aa)),1e-4)
  self.assertLess(np.max(np.abs(b-bb)),1e-4)
if __name__=='__main__':unittest.main()

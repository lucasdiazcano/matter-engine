import unittest
import numpy as np
from filter_data import smooth
class FilterTests(unittest.TestCase):
    def test_conserves_exact_integer_mass(self):
        rng=np.random.default_rng(7);q=rng.integers(0,256,(16,16,16,2),dtype=np.uint8)
        x,y,z=np.meshgrid(np.arange(16)-7.5,np.arange(16)-7.5,np.arange(16)-7.5,indexing='ij')
        mask=x*x+y*y+z*z<7**2;q[~mask]=0
        a=smooth(q,mask,6);self.assertTrue(np.array_equal(q.sum(axis=(0,1,2)),a.sum(axis=(0,1,2))))
        self.assertFalse(a[~mask].any());self.assertTrue(np.any(a!=q))
        self.assertLess(float(a[mask].var()),float(q[mask].var()))
    def test_no_flux_and_constant(self):
        mask=np.ones((8,8,8),bool);q=np.full((8,8,8,2),73,np.uint8)
        self.assertTrue(np.array_equal(smooth(q,mask,6),q))
        mask[:,:,4:]=False;q[~mask]=0
        self.assertTrue(np.array_equal(smooth(q,mask,6),q))
    def test_invalid(self):
        q=np.zeros((4,4,4,2),np.uint8);m=np.ones((4,4,4),bool)
        with self.assertRaises(ValueError):smooth(q,m,17)
        with self.assertRaises(ValueError):smooth(q.astype(float),m)
if __name__=='__main__':unittest.main()

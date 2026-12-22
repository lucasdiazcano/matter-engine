import unittest
import numpy as np
from compact import pack,unpack,gradient

class CompactTests(unittest.TestCase):
    def test_exact_linear_height_time(self):
        x=np.linspace(0,2*np.pi,32,endpoint=False)
        u=np.sin(x)[None,:]*np.ones((32,1))
        v=np.stack([a*u for a in np.linspace(0,.2,20)])
        i,k=pack(v,2*np.pi)
        self.assertEqual(len(i),2)
        self.assertLess(np.max(np.abs(unpack(i,k,len(v))-v)),.0015)
    def test_nonuniform_curve_requires_more_keys_and_bounds(self):
        x=np.linspace(0,2*np.pi,32,endpoint=False)
        u=np.sin(3*x)[None,:]*np.ones((32,1))
        v=np.stack([a*u for a in .2*np.sin(np.linspace(0,3,32))])
        i,k=pack(v,2*np.pi)
        self.assertGreater(len(i),2)
        rec=unpack(i,k,len(v));gx,gy=gradient(rec-v,2*np.pi)
        self.assertLessEqual(np.max(np.abs(rec-v)),.0015)
        self.assertLessEqual(np.max(np.hypot(gx,gy)),.008)
    def test_bad_bounds_and_keys(self):
        v=np.zeros((2,16,16),float)
        with self.assertRaises(ValueError):pack(v,0)
        with self.assertRaises(ValueError):unpack([1,2],v.astype(np.float16),3)
        with self.assertRaises(ValueError):unpack(np.array([0,2,1,3],np.uint32),np.zeros((4,16,16),np.float16),4)
        with self.assertRaises(ValueError):pack(v+.12345,1,1e-8,1e-8)

if __name__=='__main__':unittest.main()

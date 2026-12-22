import unittest
import numpy as np
from billow_ring import cloud_sample
from anisotropic_density import anisotropic_sample
from mip_density import build_mips,filtered_sample
class FootprintTests(unittest.TestCase):
    def test_constant_and_positive(self):
        n=48;q=np.ones((2,n,n,n),np.float32);q[1]*=.25
        t=np.linspace(-.3,.3,12,dtype=np.float32)
        x,y,z=np.meshgrid(t,t,t,indexing='ij')
        p=np.array([x+np.pi,y+np.pi-.9,z+np.pi],np.float32)
        out,stats=anisotropic_sample(q,p)
        np.testing.assert_allclose(out[0],1,atol=1e-6)
        np.testing.assert_allclose(out[1],.25,atol=1e-6)
        self.assertLessEqual(stats['max_samples'],15)
    def test_linear_material_integral(self):
        n=48;t=np.linspace(0,1,n,dtype=np.float32);q=np.array(np.broadcast_arrays(t[:,None,None],t[None,:,None],t[None,None,:]))[:2].copy()
        r=np.linspace(-1.,1.,12,dtype=np.float32)
        x,y,z=np.meshgrid(r,r,r,indexing='ij')
        p=np.array([x+np.pi,y+np.pi-.9,z+np.pi],np.float32)
        val,stats=anisotropic_sample(q,p)
        np.testing.assert_allclose(val,cloud_sample(q,p),atol=2e-6)
        self.assertGreater(stats['mean_samples'],1)
    def test_mip_never_negative(self):
        q=np.random.default_rng(9).random((2,48,48,48),dtype=np.float32)
        r=np.linspace(-1.,1.,10,dtype=np.float32);x,y,z=np.meshgrid(r,r,r,indexing='ij')
        p=np.array([x+np.pi,y+np.pi-.9,z+np.pi],np.float32)
        o,lod=filtered_sample(build_mips(q),p)
        self.assertGreaterEqual(o.min(),0)
        self.assertTrue(np.isfinite(lod).all())
if __name__=='__main__':unittest.main()

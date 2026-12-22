import unittest
import numpy as np
from ring import grid,prefilter,jacobian,L
from chain import lip_bound,append_interval,compose
class ChainTests(unittest.TestCase):
    def test_bound_and_uniform(self):
        n=16;x=grid(n);co=prefilter(np.broadcast_to(np.array([.5,-.2,.1])[:,None,None,None],x.shape))
        chain=[];append_interval(chain,[co]*7,0,6,x,.1)
        self.assertEqual(len(chain),1)
        self.assertLess(chain[0][3],1e-4)
        np.testing.assert_allclose(compose(chain,x)-x,np.broadcast_to(np.array([-.3,.12,-.06])[:,None,None,None],x.shape),atol=2e-6)
    def test_shear_cert(self):
        x=grid(20);d=np.zeros_like(x);d[0]=.33*np.sin(x[1])
        b=lip_bound(d);self.assertLess(b,.34);self.assertGreater(b,.3)
        np.testing.assert_allclose(jacobian(d),1,atol=1e-6)
    def test_adaptive_split(self):
        x=grid(20);u=np.zeros_like(x);u[0]=np.sin(x[1]);co=prefilter(u);chain=[]
        append_interval(chain,[co]*9,0,8,x,.2,.8)
        self.assertGreater(len(chain),1)
        self.assertTrue(all(b<.8 for _,_,_,b in chain))
        self.assertEqual(chain[0][0],0);self.assertEqual(chain[-1][1],8)
        np.testing.assert_allclose(compose(chain,x)[0],x[0]-1.6*np.sin(x[1]),atol=.03)
    def test_reject_single_step(self):
        x=grid(20);u=np.zeros_like(x);u[0]=np.sin(x[1]);co=prefilter(u)
        with self.assertRaises(ValueError):append_interval([], [co]*2,0,1,x,2.,.8)
if __name__=='__main__':unittest.main()

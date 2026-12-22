import unittest
import numpy as np
from transport import grid,velocities,det_map
from blockmap import make_map
class TransportTest(unittest.TestCase):
 def test_staggered_smooth_mode(self):
  n=16;m=32;Z,Y,X=grid(n);w=2*np.pi;v=np.zeros((n,n,n,3),np.float32)
  v[...,0]=np.cos(w*(X+.5/n))*np.sin(w*Y)
  v[...,1]=-np.sin(w*X)*np.cos(w*(Y+.5/n))
  U,adj,div=velocities(v,m);Z,Y,X=grid(m)
  target=np.stack((np.zeros_like(X),-np.sin(w*X)*np.cos(w*Y),np.cos(w*X)*np.sin(w*Y)))
  self.assertLess(float(np.max(np.abs(U-target))),2e-6)
  self.assertLess(div,1e-10);self.assertLess(adj,2e-6)
 def test_translation_map(self):
  n=12;U=np.zeros((5,3,n,n,n),np.float32);U[:,2]=.3;U[:,1]=-.15
  for k,d in make_map(U,.04,block=2,output_every=1):
   expected=-k*.04*U[0]
   self.assertLess(float(np.max(np.abs(d-expected))),2e-6)
   self.assertLess(float(np.max(np.abs(det_map(d)-1))),2e-6)
if __name__=='__main__':unittest.main()

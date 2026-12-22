import math, unittest
import numpy as np
from faraday import Tank,ModalSystem,defaults,optical_map_bound
from validate import geometry,ray_map,jacobian,independent_irradiance
class Physics(unittest.TestCase):
 def test_dispersion(self):
  t=Tank();k,kh,w,g=t.properties([[5,6]])
  self.assertAlmostEqual(k[0],math.pi/t.length*math.sqrt(61))
  self.assertAlmostEqual(w[0]**2,(t.gravity*k[0]+t.tension/t.density*k[0]**3)*kh[0])
 def test_invalid(self):
  for bad in ([[0,0]],[[1.5,0]],[[float('inf'),0]],[[1,0],[1,0]],[[True,False]]):
   with self.assertRaises(ValueError):Tank().properties(bad)
  with self.assertRaises(ValueError):Tank(depth=0)
 def test_unforced_energy_decay(self):
  t=Tank();s=ModalSystem(t,[[5,6]],200)
  self.assertAlmostEqual(s.growth(0)[0],-s.gamma[0],places=7)
 def test_floquet_determinant(self):
  t=Tank();s=ModalSystem(t,[[5,6],[3,7]],200)
  M=s.monodromy(2.,512)
  np.testing.assert_allclose(np.linalg.det(M),np.exp(-2*s.gamma*s.period),rtol=1e-8)
 def test_threshold_and_negative_multiplier(self):
  t=Tank();w=t.properties([[5,6]])[2][0];s=ModalSystem(t,[[5,6]],2*w)
  th=s.threshold(0,5)
  self.assertLess(s.growth(.8*th)[0],0);self.assertGreater(s.growth(1.7*th)[0],0)
  lam=np.linalg.eigvals(s.monodromy(1.7*th)[0])
  self.assertLess(np.min(lam.real),-1)
 def test_spatial_mean(self):
  t,s,idx=defaults();u=np.linspace(0,1,1001);m,n=s.modes[:,0],s.modes[:,1]
  a=np.trapezoid(np.cos(np.pi*u[:,None]*m),u,axis=0);b=np.trapezoid(np.cos(np.pi*u[:,None]*n),u,axis=0)
  self.assertLess(np.max(abs(a*b)),1e-14)
 def test_flat_optics(self):
  t=Tank();data={'tank':vars(t),'modes':[[5,6]],'systems':{'x':{'q_um':[[0.]]}}}
  x=np.array([[.25,.7],[.42,.33]])
  dest,flux=ray_map(data,x,0,'x');np.testing.assert_allclose(dest,x)
  expected=(1-((1-1.333)/(1+1.333))**2)*np.exp(-np.array([18,5,2])*t.depth)
  np.testing.assert_allclose(flux,np.broadcast_to(expected,flux.shape))
  self.assertEqual(float(optical_map_bound(t,[[5,6]],np.array([0.]))),0.)
 def test_continuous_map_bound(self):
  t=Tank();q=np.array([.0002,.00007]);modes=[[5,6],[6,5]]
  data={'tank':vars(t),'modes':modes,'systems':{'x':{'q_um':[list(q*1e6)]}}}
  B=optical_map_bound(t,modes,q);self.assertLess(B,1)
  x,z=np.meshgrid(np.linspace(.01,.99,24),np.linspace(.01,.99,24));xy=np.column_stack([x.ravel(),z.ravel()])
  J,det=jacobian(data,xy,0,'x')
  self.assertLess(np.linalg.svd(J-np.eye(2),compute_uv=False).max(),B)
  self.assertGreater(det.min(),0)
  val,_=independent_irradiance(data,xy,0,'x');self.assertTrue(np.isfinite(val).all())
 def test_intersection_refusal(self):
  with self.assertRaises(ValueError):optical_map_bound(Tank(),[[1,0]],np.array([.013]))
if __name__=='__main__':unittest.main()

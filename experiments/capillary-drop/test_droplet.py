import unittest,math,numpy as np
from droplet import *
class Tests(unittest.TestCase):
 def test_volume(self):
  for mu in (.001,.02):
   d=Drop(mu=mu)
   for t in np.linspace(0,.2,100):self.assertAlmostEqual(np.prod(d.axes(t)),1.,places=13)
 def test_initial_and_rate(self):
  d=Drop()
  self.assertAlmostEqual(d.mode(0),d.amplitude)
  self.assertLess(abs((d.mode(1e-7)-d.mode(0))/1e-7),.001)
  self.assertAlmostEqual(d.omega0,math.sqrt(8*d.sigma/(d.rho*d.radius**3)))
 def test_damping(self):
  a,b=Drop(),Drop(mu=.02)
  self.assertLess(b.oh,.1);self.assertGreater(b.beta,a.beta)
  t=2*math.pi/b.omega*4
  self.assertAlmostEqual(b.mode(t),b.amplitude*math.exp(-b.beta*t))
  self.assertLess(b.mode(t),.2*a.amplitude)
 def test_independent_rk4(self):
  d=Drop(mu=.02);y=np.array([d.amplitude,0.])
  h=1e-5
  matrix=np.array([[0.,1.],[-d.omega0**2,-2*d.beta]])
  for i in range(12500):
   k1=matrix@y;k2=matrix@(y+h*k1/2);k3=matrix@(y+h*k2/2);k4=matrix@(y+h*k3)
   y+=h*(k1+2*k2+2*k3+k4)/6
  self.assertAlmostEqual(y[0],d.mode(.125),places=9)
 def test_interface(self):
  p=np.array([[0.,0.,-1.]])
  d=np.array([[0.,0.,1.]])
  a=np.ones(3);self.assertAlmostEqual(float(boundary(p,d,a)[0,0]),2.)
  v,ok=refract(d,p,1/1.333);self.assertTrue(ok[0,0]);np.testing.assert_allclose(v,d)
  self.assertAlmostEqual(float(fresnel(np.array([1.]),1,1.333)[0]),((1.333-1)/(1.333+1))**2)
  self.assertEqual(float(fresnel(np.array([.2]),1.333,1)[0]),1.)
 def test_invalid(self):
  for kwargs in ({"mu":.1},{"radius":0},{"rho":-1},{"sigma":float("nan")},{"amplitude":.3},{"mu":-1}):
   with self.assertRaises(ValueError):Drop(**kwargs)
  with self.assertRaises(ValueError):Drop().mode(-1)
if __name__=='__main__':unittest.main()

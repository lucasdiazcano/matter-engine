import unittest,numpy as np
from vortex_fv import *
class Tests(unittest.TestCase):
 def test_divergence(self):
  s=Model(64);u,v=s.faces(s.state);div=(u-np.roll(u,1,-1)+v-np.roll(v,1,-2))/s.dx
  self.assertLess(np.max(abs(div)),1e-12)
 def test_flux_conservation(self):
  s=Model(64);u,v=s.faces(s.state)
  for limited in (True,False):
   r=flux_rhs(s.states[0],u,v,s.dx,s.kappa,limited)
   self.assertLess(np.max(abs(r.sum(axis=(-2,-1)))),1e-10)
 def test_uniform_invariance(self):
  s=Model(64);u,v=s.faces(s.state)
  for limited in (True,False):
   q=np.ones_like(s.states[0]);self.assertLess(np.max(abs(flux_rhs(q,u,v,s.dx,s.kappa,limited))),1e-12)
 def test_evolution(self):
  s=Model(64);a=s.metrics()
  for _ in range(50):s.advance(.01)
  b=s.metrics();np.testing.assert_allclose(a['mass'],b['mass'],rtol=1e-12)
  self.assertGreaterEqual(s.states.min(),-1e-12);self.assertLess(b['energy'],a['energy']);self.assertLess(b['enstrophy'],a['enstrophy'])
  self.assertLessEqual(b['max_cfl'],.90);self.assertLess(b['div_max'],1e-12)
 def test_timestep(self):
  a,b=Model(64),Model(64)
  for _ in range(50):a.advance(.01);b.advance(.005);b.advance(.005)
  err=np.sqrt(np.mean(abs(a.state-b.state)**2))/np.sqrt(np.mean(abs(b.state)**2))
  self.assertLess(err,1e-5)
if __name__=='__main__':unittest.main()

import unittest
import numpy as np
from darken import Model

class TestDarken(unittest.TestCase):
    def test_constant(self):
        m=Model(1,.16);r=m.simulate(64,[0,.1,.2],initial=np.full(64,.37))
        np.testing.assert_allclose(r["c"],.37,atol=1e-14)
        np.testing.assert_array_equal(r["markers"],0)
    def test_equal_diffusivity_marker_and_neumann_mode(self):
        m=Model(.58,.58);x,dx=m.grid(256);k=np.pi/(2*m.half_width)
        c=.5-.4*np.sin(k*x);r=m.simulate(256,[0,.2,.7],initial=c)
        np.testing.assert_array_equal(r["markers"],0)
        np.testing.assert_allclose(r["c"][-1],.5-.4*np.sin(k*x)*np.exp(-.58*k*k*.7),atol=2e-6)
    def test_mass_bounds_variance(self):
        m=Model(1,.16);r=m.simulate(128,np.linspace(0,1,21))
        np.testing.assert_allclose(r["c"].sum(axis=1),r["c"][0].sum(),atol=1e-10)
        self.assertGreaterEqual(r["c"].min(),.1-1e-12)
        self.assertLessEqual(r["c"].max(),.9+1e-12)
        self.assertTrue(np.all(np.diff(np.var(r["c"],axis=1))<0))
    def test_swap_species_reflects_marker(self):
        a=Model(1,.16).simulate(128,[0,.15,.45])
        b=Model(.16,1).simulate(128,[0,.15,.45])
        np.testing.assert_allclose(a["c"],1-b["c"][:,::-1],atol=1e-12)
        np.testing.assert_allclose(a["markers"],-b["markers"],atol=1e-12)
        self.assertLess(a["markers"][-1,0],0)
    def test_lab_flux_identity(self):
        m=Model(1,.16);x,dx=m.grid(64);c=m.initial(x)
        avg=(c[:-1]+c[1:])/2;g=np.diff(c)/dx
        ja=-m.da*g;jb=m.db*g;v=-(ja+jb)
        np.testing.assert_allclose(ja+avg*v,m.flux(c,dx)[1:-1],atol=1e-14)
        np.testing.assert_allclose(ja+avg*v+jb+(1-avg)*v,0,atol=1e-14)
    def test_marker_order(self):
        r=Model(1,.16).simulate(128,[0,.2,.5],markers=(-.3,0,.3))
        self.assertTrue(np.all(np.diff(r["markers"],axis=1)>0))
    def test_invalid(self):
        for a,b in [(0,1),(True,1),(np.nan,1),(1,np.inf)]:
            with self.assertRaises(ValueError):Model(a,b)
        m=Model(1,.16);x,dx=m.grid(64);c=m.initial(x)
        with self.assertRaises(ValueError):m.step(c,np.array([0.]),x,dx,dx*dx)
        with self.assertRaises(ValueError):m.simulate(64,[0,1,1])
        with self.assertRaises(ValueError):m.simulate(64,[0,.1],initial=np.full(64,1.1))
    def test_nonlinear_flux_exact_potential_difference(self):
        m=Model(1,.16);x,dx=m.grid(128);c=m.initial(x)
        np.testing.assert_allclose(m.flux(c,dx)[1:-1],-np.diff(m.potential(c))/dx,atol=2e-14)

if __name__=="__main__":
    unittest.main()

import unittest
import numpy as np
from model import Plate,SpectralPlate

class Tests(unittest.TestCase):
    def test_exact_linear_mode_growth(self):
        p=Plate(n=64,cubic=0,nx=2.5,ny=.9)
        s=SpectralPlate(p,.06)
        x=np.arange(p.n)*2*np.pi/p.n
        u=np.broadcast_to(np.cos(9*x),(p.n,p.n)).copy()
        k=9*2*np.pi/p.length
        rate=-p.bending*k**4+p.nx*k*k-p.foundation
        for _ in range(13):u=s.step(u)
        ref=np.broadcast_to(np.cos(9*x),(p.n,p.n))*np.exp(13*.06*rate)
        np.testing.assert_allclose(u,ref,atol=2e-13)
    def test_threshold_and_wavelength(self):
        p=Plate(nx=2,ny=1)
        self.assertEqual(p.critical_compression,2.)
        self.assertEqual(p.fastest_growth,0.)
        self.assertEqual(p.fastest_radial_wavenumber,1.)
    def test_exact_uniform_nonlinear_when_linear_zero_not_possible(self):
        p=Plate(n=32,nx=0,ny=0)
        s=SpectralPlate(p,.001)
        u=np.full((p.n,p.n),.2)
        # Exact uniform ODE u'=-K u-beta u^3.
        t=.1; exact=.2*np.exp(-t)/np.sqrt(1+8*.2**2*(1-np.exp(-2*t)))
        for _ in range(100):u=s.step(u)
        self.assertLess(np.max(np.abs(u-exact)),1e-8)
    def test_subcritical_decay(self):
        s=SpectralPlate(Plate(n=64,nx=1.7,ny=1.7))
        u=s.initial()
        before=np.linalg.norm(u)
        for _ in range(150):u=s.step(u)
        self.assertLess(np.linalg.norm(u),before*.3)
    def test_energy_and_angular_selection(self):
        r=SpectralPlate(Plate(n=64,nx=2.5,ny=.9))
        u=r.initial();last=r.energy(u)
        for _ in range(400):
            u=r.step(u);e=r.energy(u)
            self.assertLessEqual(e,last+1e-10);last=e
        self.assertGreater(r.spectrum(u)['anisotropy'],.8)
    def test_resolution_shared_seed(self):
        a=SpectralPlate(Plate(n=64)).initial()
        b=SpectralPlate(Plate(n=128)).initial()
        np.testing.assert_allclose(a,b[::2,::2],atol=1e-13)
    def test_symmetry_and_reproducibility(self):
        s=SpectralPlate(Plate(n=64))
        u=s.initial(5)
        np.testing.assert_array_equal(s.initial(5),u)
        np.testing.assert_allclose(s.step(u.T),s.step(u).T,atol=1e-13)
        np.testing.assert_allclose(s.step(np.roll(u,3,0)),np.roll(s.step(u),3,0),atol=1e-13)
    def test_variational_derivative(self):
        s=SpectralPlate(Plate(n=64,nx=2.5,ny=.9))
        u=s.initial(18);direction=s.initial(9)
        h=1e-5
        estimate=(s.energy(u+h*direction)-s.energy(u-h*direction))/(2*h)
        grad=-np.fft.ifft2(s.linear*np.fft.fft2(u)).real/s.p.mobility+s.p.cubic*u**3
        self.assertAlmostEqual(estimate,float(np.mean(grad*direction)),places=11)

    def test_invalid(self):
        with self.assertRaises(ValueError):SpectralPlate(Plate(n=32,length=1000)).initial()
        with self.assertRaises(ValueError):SpectralPlate(Plate(n=32,nx=100,ny=100,mobility=100),.5)
        for args in ({'n':65},{'nx':float('nan')},{'foundation':0},{'cubic':-1}):
            with self.assertRaises(ValueError):Plate(**args)
        s=SpectralPlate(Plate(n=32))
        for u in (np.zeros((31,31)),np.full((32,32),np.nan),np.zeros((32,32),np.int16)):
            with self.assertRaises(ValueError):s.step(u)

if __name__=='__main__':unittest.main()

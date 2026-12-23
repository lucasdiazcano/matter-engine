import unittest
import numpy as np
from wave import *

class WaveTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls): cls.m=modes((64,48,64))
    def test_dispersion(self):
        A,w,p,cg,k=self.m
        mask=abs(A)>1e-7
        self.assertTrue(np.all((w[mask]>0)&(w[mask]<=1)))
        self.assertLess(np.max(abs((k*cg).sum(axis=0)[mask])),1e-15)
        self.assertLess(np.max(abs((k*p).sum(axis=0)[mask])),1e-14)
    def test_projected_equations(self):
        h=1e-4; U,B=state(self.m,7)
        U1,B1=state(self.m,7+h);U0,B0=state(self.m,7-h)
        A,w,p,cg,k=self.m
        ez=np.array([0.,0.,1.])[:,None,None,None]
        kn=np.sum(k*k,axis=0)
        P=ez-np.divide(k*k[2],kn,out=np.zeros_like(k),where=kn>0)
        self.assertLess(np.max(abs((U1-U0)/(2*h)-P*B))/np.max(abs(U)),2e-9)
        self.assertLess(np.max(abs((B1-B0)/(2*h)+U[2]))/np.max(abs(B)),2e-9)
    def test_energy(self):
        a,_,_=diagnostics(self.m,0)
        for t in [3.,14.,42.]:
            b,d,_=diagnostics(self.m,t)
            self.assertLess(abs(a/b-1),1e-13);self.assertLess(d,1e-13)
    def test_center(self):
        A,w,p,cg,k=self.m; weights=abs(A)**2
        vg=(cg*weights).sum(axis=(1,2,3))/weights.sum()
        a=centroid(diagnostics(self.m,0)[2],(16,12,16))
        b=centroid(diagnostics(self.m,42)[2],(16,12,16))
        self.assertLess(np.linalg.norm((b-a)-42*vg),.005)
        self.assertGreater(b[2]-a[2],2.8)
        # Phase velocity has downwards component: opposite vertical motion.
        phasez=(weights*np.divide(w*k[2],(k*k).sum(axis=0),out=np.zeros_like(w),where=(k*k).sum(axis=0)>0)).sum()/weights.sum()
        self.assertLess(phasez,-.06)
    def test_rk4_convergence(self):
        errors=[rk4_error(n) for n in [40,80,160,320]]
        self.assertTrue(all(a/b>15.8 for a,b in zip(errors,errors[1:])))
        self.assertLess(errors[-1],1.3e-6)
    def test_grid_reproducible(self):
        a=scalar(modes((48,32,48)),19.)[0]
        b=scalar(modes((96,64,96)),19.)[0][::2,::2,::2]
        np.testing.assert_allclose(a,b,atol=3e-16,rtol=0)
    def test_displacement_buoyancy(self):
        xi,amp=scalar(self.m,3.)
        _,b=state(self.m,3.)
        np.testing.assert_allclose(xi,-np.fft.ifftn(b).real,atol=1e-16,rtol=0)
        self.assertTrue((1-np.gradient(xi,16/64,axis=2)>0).all())
    def test_frequency_scaling(self):
        b=modes((64,48,64),N=2.)
        a=scalar(self.m,14.)[0]; c=scalar(b,7.,N=2.)[0]
        np.testing.assert_allclose(a,2*c,atol=1e-16,rtol=0)
    def test_bad_geometry(self):
        for params in [dict(width=(1,0,1)),dict(size=(1,1,float('nan'))),dict(center=(-100,0,0)),dict(shape=(8.5,8,8))]:
            with self.assertRaises(ValueError):modes(**params)
    def test_bad_N(self):
        for n in [-1,0,float('nan')]:
            with self.assertRaises(ValueError):modes(N=n)
if __name__=='__main__':unittest.main()

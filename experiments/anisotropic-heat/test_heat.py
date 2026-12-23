import unittest
import numpy as np
from heat import PeriodicHeat,tensor,covariance,demo,gaussian
from reference import image_sum,moments,axis

class HeatTests(unittest.TestCase):
    def test_fourier_modes_mixed_sign(self):
        n=35;L=4.;D=demo()['anis'];x=axis(n,L);X,Y,Z=np.meshgrid(x,x,x,indexing='ij')
        for m in [np.array([2,1,3]),np.array([2,-1,3]),np.array([0,3,-5])]:
            k=2*np.pi*m/L;u=2+np.cos(k[0]*X+k[1]*Y+k[2]*Z);t=.4
            pred=2+(u-2)*np.exp(-t*(k@D@k))
            np.testing.assert_allclose(PeriodicHeat(n,L,D).evolve(u,t),pred,atol=2e-14)
    def test_conserve_and_semigroup(self):
        n=29;L=6.;D=demo()['anis'];r=np.random.default_rng(1).random((n,)*3)
        h=PeriodicHeat(n,L,D);a=h.evolve(r,.2);b=h.evolve(a,.4);c=h.evolve(r,.6)
        np.testing.assert_allclose(b,c,atol=2e-15);self.assertAlmostEqual(r.sum(),b.sum(),10)
        self.assertLess(np.linalg.norm(b),np.linalg.norm(a))
        np.testing.assert_allclose(h.evolve(r,0),r,atol=2e-15)
    def test_gaussian_images(self):
        p=demo();n=65;L=p['length'];s=p['sigma'];D=p['anis']
        a=image_sum(n,L,np.eye(3)*s*s);h=PeriodicHeat(n,L,D);t=1.2
        b=h.evolve(a,t);ref=image_sum(n,L,covariance(s,D,t))
        self.assertLess(np.linalg.norm(b-ref)/np.linalg.norm(ref),1e-9)
        mass,center,cv=moments(b,L);self.assertAlmostEqual(mass,1.,10);self.assertLess(np.linalg.norm(center),.002)
        self.assertLess(np.linalg.norm(cv-covariance(s,D,t))/np.linalg.norm(cv),.012)
    def test_two_pulses_and_periodic_wrap(self):
        n=65;L=6.;sigma=.23;D=demo()['anis'];t=.9
        a=image_sum(n,L,np.eye(3)*sigma*sigma);b=image_sum(n,L,covariance(sigma,D,t))
        shifts=[(29,-18,5),(-28,21,12)]
        initial=.3*np.roll(a,shifts[0],axis=(0,1,2))+.7*np.roll(a,shifts[1],axis=(0,1,2))
        ref=.3*np.roll(b,shifts[0],axis=(0,1,2))+.7*np.roll(b,shifts[1],axis=(0,1,2))
        out=PeriodicHeat(n,L,D).evolve(initial,t)
        self.assertLess(np.linalg.norm(out-ref)/np.linalg.norm(ref),1e-10)
        self.assertAlmostEqual(out.sum()*(L/n)**3,1.,10)
    def test_positive_tensor_and_cache_validation(self):
        for x in [np.zeros((3,3)),np.array([[1,2,0],[0,1,0],[0,0,1.]]),np.diag([1,2,-.5]),np.eye(3)*np.nan]:
            with self.assertRaises(ValueError):tensor(x)
        with self.assertRaises(ValueError):PeriodicHeat(32,4,np.eye(3))
        h=PeriodicHeat(9,3,np.eye(3))
        for x in [np.zeros((8,)*3),np.ones((9,)*3)*np.nan]:
            with self.assertRaises(ValueError):h.evolve(x,.1)
        with self.assertRaises(ValueError):h.evolve(np.ones((9,)*3),-1)
    def test_gaussian_normalization_and_rotation(self):
        p=demo();t=.7;D=p['anis'];R=p['axes'];s=p['sigma'];C=covariance(s,D,t);d=np.linspace(-.5,.5,20);a=np.column_stack((d,d*.4,d*.1))
        b=gaussian(a,C);c=gaussian(a@R,covariance(s,np.diag(p['eigen']),t))
        np.testing.assert_allclose(b,c,rtol=2e-14)
        self.assertAlmostEqual(np.trace(D),np.trace(p['iso']))
        self.assertGreater(np.linalg.norm(D-np.diag(np.diag(D))),.1)
    def test_image_reference_tail(self):
        C=covariance(.25,demo()['anis'],1.2)
        a=image_sum(33,6,C,1);b=image_sum(33,6,C,2)
        np.testing.assert_allclose(a,b,rtol=1e-13,atol=1e-16)
if __name__=='__main__':unittest.main()

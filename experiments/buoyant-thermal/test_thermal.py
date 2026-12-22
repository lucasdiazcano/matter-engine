import unittest
import numpy as np
from thermal import Thermal,initial,mc
from schlieren import gradient,images

class ThermalTests(unittest.TestCase):
    def test_seeded_initial_positive_partition(self):
        for profile in ("parcels","billows"):
            a=initial(24,42,profile);b=initial(24,42,profile)
            self.assertTrue(np.array_equal(a,b))
            self.assertTrue(np.isfinite(a).all() and a.min()>=0)
            self.assertLessEqual(float(a.sum(axis=0).max()),1.001)
        self.assertFalse(np.array_equal(initial(24),initial(24,43)))
    def test_mc_no_new_slope_across_extremum(self):
        a=np.array([1,-1,1,-1,0.]);b=np.array([-1,1,3,-3,4.])
        s=mc(a,b)
        self.assertTrue(np.array_equal(s,np.array([0,0,2,-2,0.])))
    def test_projected_velocity_and_face_divergence(self):
        s=Thermal(24,.006,.0008)
        rng=np.random.default_rng(11);u=rng.normal(size=(3,24,24,24)).astype(np.float32)
        U=s.project(s.forward(u));v=s.inverse(U)
        div=s.inverse(1j*np.sum(s.k*U,axis=0))
        self.assertLess(float(np.max(abs(div))),2e-5)
        faces=s.faces(v)
        check=sum((faces[i]-np.roll(faces[i],1,axis=i))/s.dx for i in range(3))
        self.assertLess(float(np.max(abs(check))),2e-5)
        self.assertLess(float(abs(v.mean(axis=(1,2,3))).max()),1e-6)
    def test_uniform_buoyancy_no_mean_acceleration(self):
        s=Thermal(24,.006,.0008)
        s.q.fill(.3);s.advance(.02)
        self.assertLess(float(abs(s.u).max()),1e-4)
        self.assertTrue(np.allclose(s.q,.3,atol=1e-6))
    def test_zero_force_only_diffuses(self):
        s=Thermal(24,.006,.0008,0)
        a=s.q.copy()
        for _ in range(10):s.advance(.025)
        self.assertTrue(np.array_equal(s.u,np.zeros_like(s.u)))
        self.assertLess(s.q.max(),a.max())
        self.assertLess(np.max(abs(s.q.astype(float).sum(axis=(1,2,3))/a.astype(float).sum(axis=(1,2,3))-1)),5e-7)
    def test_buoyancy_generates_motion_and_rise(self):
        s=Thermal(24,.006,.0008)
        initial_stats=s.stats()
        for _ in range(25):s.advance(.02)
        end=s.stats()
        self.assertGreater(end["centroid"][2],initial_stats["centroid"][2]+.08)
        self.assertGreater(end["energy"],.001)
        self.assertGreater(end["enstrophy"],.001)
        self.assertLess(end["max_cfl"],.88+1e-6)
        self.assertGreaterEqual(end["min_scalar"],-2e-6)
        self.assertLess(np.max(abs(np.array(end["mass"])/np.array(initial_stats["mass"])-1)),1e-6)
    def test_half_step_early_thermal_consistency(self):
        a=Thermal(24,.006,.0008);b=Thermal(24,.006,.0008)
        for _ in range(20):a.advance(.02)
        for _ in range(40):b.advance(.01)
        self.assertLess(abs(a.stats()["centroid"][2]-b.stats()["centroid"][2]),.003)
        self.assertLess(float(np.linalg.norm(a.q-b.q)/np.linalg.norm(b.q)),.004)
    def test_q_criterion_rotation_vs_strain(self):
        s=Thermal(24,.006,.0008)
        self.assertTrue(np.all(s.criterion()==0))
        x,y,z=s.xyz
        # Solenoidal Taylor-Green in x-y, both positive/negative Q regions.
        u=np.stack([np.sin(x)*np.cos(y),-np.cos(x)*np.sin(y),np.zeros_like(x)])
        s.u=s.project(s.forward(u))
        exact=(np.sin(x)*np.sin(y))**2-(np.cos(x)*np.cos(y))**2
        self.assertLess(float(np.max(abs(s.criterion()-exact))),2e-5)
        self.assertGreater(float(s.criterion().max()),.8)
        self.assertLess(float(s.criterion().min()),-.8)
    def test_schlieren_sign_and_zero_field(self):
        n=96;x=(np.arange(n)+.5-n/2)/n
        c=np.broadcast_to(.5+x[None,:],(n,n)).copy()
        g=gradient(c,1.)
        self.assertTrue(np.allclose(g[:,4:-4],-1,atol=1e-4))
        zero=np.zeros((n,n),np.float32)
        _,knife,g=images(zero,1.)
        self.assertEqual(float(np.max(abs(g))),0)
        self.assertTrue(np.all(np.array(knife)==128))

if __name__=="__main__":unittest.main()

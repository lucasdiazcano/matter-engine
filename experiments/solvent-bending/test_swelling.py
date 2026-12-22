import unittest
import numpy as np
from swelling import integrate,analytic,mechanical,map_point

class DiffusionTests(unittest.TestCase):
    def test_mass_and_bounds(self):
        for bc in ('one','both'):
            s,m=integrate(64,.00075,[0,.003,.03,.2,1.,2.4],bc,'rannacher')
            self.assertLess(m['mass_residual'],1e-10)
            self.assertGreaterEqual(m['min_c'],-1e-12)
            self.assertLessEqual(m['max_c'],1+1e-12)
            self.assertLess(m['max_reverse_mean'],1e-12)
            np.testing.assert_allclose(s.mean(1),m['ledger'],atol=1e-10,rtol=0)
    def test_constant_equilibrium(self):
        for bc in ('one','both'):
            s,m=integrate(32,.004,[0,.01,.1],bc,'be',np.ones(32))
            np.testing.assert_allclose(s,1,atol=1e-12)
            self.assertLess(m['mass_residual'],1e-12)
    def test_reference_convergence(self):
        for bc in ('one','both'):
            t=[0,.01,.1,.5]
            errors=[]
            for n in (16,32,64):
                s,_=integrate(n,.0001,t,bc,'rannacher')
                ref=np.array([analytic(n,x,bc,512) for x in t])
                errors.append(abs(s-ref).max())
            self.assertLess(errors[-1],errors[0]/4)
    def test_cn_reject_overshoot(self):
        _,m=integrate(128,.003,[0,.003,.1], 'one','cn')
        self.assertGreater(m['max_c'],1.1)
        _,good=integrate(128,.00075,[0,.003,.1],'one','rannacher')
        self.assertLessEqual(good['max_c'],1+1e-12)
    def test_bad_input(self):
        for call in (lambda:integrate(4,0,[0,.1],'one'),lambda:integrate(3,.1,[0,.2],'one'),
                     lambda:integrate(32,.1,[.01,.2],'both'),lambda:integrate(32,.1,[0,.2],'bad')):
            with self.assertRaises(ValueError):call()

class MechanicsTests(unittest.TestCase):
    def test_uniform_and_symmetry(self):
        s,_=integrate(64,.00075,[0,.03,.1,.4,2.4],'both','rannacher')
        r=mechanical(s)
        self.assertLess(abs(r['kappa']).max(),1e-10)
        self.assertGreater(r['stretch'][-1],1.119)
        np.testing.assert_allclose(mechanical(np.ones((1,64)))['stretch'],[1.12],atol=1e-13)
    def test_transient_bending_relaxes(self):
        s,_=integrate(128,.00075,[0,.02,.08,.3,2.4],'one','rannacher')
        r=mechanical(s)
        self.assertGreater(r['kappa'].max(),.1)
        self.assertLess(abs(r['kappa'][-1]),.001)
        self.assertGreater(r['min_jacobian'].min(),.95)
        self.assertLess(abs(r['force']).max(),1e-13)
        self.assertLess(abs(r['moment']).max(),1e-13)
        self.assertGreaterEqual(r['energy'].min(),-1e-13)
        self.assertLess(abs(r['tip_angle']).max(),2*np.pi)
        # Swap wet face to reverse curvature with same uptake.
        np.testing.assert_allclose(mechanical(s[:,::-1])['kappa'],-r['kappa'],atol=1e-12)
    def test_mapping_stretch_and_jacobian(self):
        s=np.linspace(-10,10,121);h=1e-5
        for k in (0.,1e-10,.115,-.115):
            for z in (-.5,0,.5):
                p=map_point(s+h,1,z,1.05,k);q=map_point(s-h,1,z,1.05,k)
                np.testing.assert_allclose(np.linalg.norm((p-q)/(2*h),axis=1),1.05+k*z,atol=1e-9)
    def test_energy_minimality(self):
        c=np.linspace(0,1,128)[None,:];r=mechanical(c)
        z=(np.arange(128)+.5)/128-.5
        for d,k in ((.01,0),(0,.02),(.01,-.02)):
            E=.5*np.mean((r['stretch'][0]-1+d+(r['kappa'][0]+k)*z-.12*c[0])**2)
            E+=.5*(r['kappa'][0]+k)**2/(12*128**2)
            self.assertGreater(E,r['energy'][0])


class SpectralTests(unittest.TestCase):
    def test_modal_profile_and_moments(self):
        from swelling import spectral_profile,exact_mechanics
        for bc in ('one','both'):
            for t in (8.206e-7,.002,.085,.5,2.4):
                c,mean,moment,c2,count=spectral_profile(128,t,bc)
                ref,mean2,moment2,c22,_=spectral_profile(128,t,bc,tail_log=64)
                np.testing.assert_allclose(c,ref,atol=2e-12,rtol=0)
                self.assertAlmostEqual(mean,c.mean(),places=12)
                self.assertAlmostEqual(mean,mean2,places=12)
                self.assertAlmostEqual(moment,moment2,places=12)
                self.assertAlmostEqual(c2,c22,places=12)
                # Independent fine-cell quadrature of the first moment,
                # not the coarse display integration.
                fine=analytic(2048,t,bc,count)
                z=(np.arange(2048)+.5)/2048-.5
                self.assertLess(abs(np.mean(fine*z)-moment),3e-8)
            s,m,_=exact_mechanics([0,.02,.085,.3,2.4],bc)
            self.assertGreaterEqual(m['min_jacobian'].min(),.95)
            if bc=='both':self.assertEqual(abs(m['kappa']).max(),0.)

    def test_independent_integral_of_boundary_flux(self):
        from scipy.integrate import quad
        from swelling import spectral_profile
        for bc in ('one','both'):
            def rate_in_s(s):
                # t=s² substitution removes the short-time flux singularity.
                if s<1e-5:return (2 if bc=='one' else 4)/np.sqrt(np.pi)
                count=max(32,int(np.ceil(7/(np.pi*s)))+8);j=np.arange(count)
                k=(j+.5)*np.pi if bc=='one' else (2*j+1)*np.pi
                return 2*s*(2 if bc=='one' else 8)*np.exp(-k*k*s*s).sum()
            for t in (.000001,.005,.085,.8,2.4):
                integ,_=quad(rate_in_s,0,np.sqrt(t),epsabs=1e-11)
                _,mean,_,_,_=spectral_profile(32,t,bc)
                self.assertAlmostEqual(integ,mean,places=9)

if __name__=='__main__':unittest.main()

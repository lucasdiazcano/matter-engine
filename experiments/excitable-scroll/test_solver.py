"""Tests of the compiled local witness, independent analytic controls."""
import argparse,json,math
from pathlib import Path
import os,sys,tempfile,subprocess,unittest
import numpy as np
from scipy.integrate import solve_ivp
sys.path.insert(0,str(Path(__file__).resolve().parent))
from analysis import parameters,state,winding,ring_harmonic

BIN=Path(os.environ.get("BARKLEY_BIN","/tmp/matter-excitable/barkley"))
ENV=dict(os.environ,OMP_NUM_THREADS="3")


class NumericalTests(unittest.TestCase):
    def run_case(self,root,n,nz,twist,t,dt,snap,mode,extra=()):
        subprocess.run([str(BIN),str(n),str(nz),str(twist),str(t),str(dt),str(snap),mode,str(root),*map(str,extra)],check=True,env=ENV,stdout=subprocess.DEVNULL)
        return np.array(state(root,snap-1))

    def test_rest(self):
        with tempfile.TemporaryDirectory() as tmp:
            self.assertTrue(np.all(self.run_case(tmp,24,11,1,2,.003,3,"rest")==0))

    def test_homogeneous_reference(self):
        def rhs(t,y):
            u,v=y;return [u*(1-u)*(u-(v+.05)/.55)/.02,u-v]
        ref=solve_ivp(rhs,(0,2),(.75,.1),rtol=1e-11,atol=1e-13).y[:,-1]
        with tempfile.TemporaryDirectory() as tmp:
            coarse=self.run_case(Path(tmp)/"coarse",16,5,0,2,.006,3,"homogeneous")[:,0,0,0]
            fine=self.run_case(Path(tmp)/"fine",16,5,0,2,.003,3,"homogeneous")[:,0,0,0]
            self.assertLess(np.max(abs(fine-ref)),1e-4)
            self.assertLess(np.max(abs(fine-ref)),np.max(abs(coarse-ref))*.5)

    def test_diffusion_eigenmode(self):
        n=40;t=.8
        with tempfile.TemporaryDirectory() as tmp:
            out=self.run_case(tmp,n,7,0,t,.003,3,"diffusion")
            h=40/n;lam=-4/h**2*math.sin(math.pi/(2*n))**2
            ref=.5+.2*np.cos(math.pi*(np.arange(n)+.5)/n)*math.exp(lam*t)
            self.assertLess(np.max(abs(out[0]-ref)),2e-5)
            self.assertAlmostEqual(float(out[0].mean()),.5,places=6)
            self.assertTrue(np.all(out[1]==0))

    def test_z_invariance(self):
        with tempfile.TemporaryDirectory() as tmp:
            a=self.run_case(Path(tmp)/"2d",32,1,0,4,.003,3,"broken")
            b=self.run_case(Path(tmp)/"3d",32,13,0,4,.003,3,"broken")
            self.assertTrue(np.array_equal(np.broadcast_to(a,b.shape),b))

    def test_periodic_shift(self):
        # Winding along z derived from known harmonic fields.
        n=64;nz=48;z=np.arange(nz)[:,None,None];y,x=np.mgrid[:n,:n];th=np.arctan2(y-(n-1)/2,x-(n-1)/2)
        for turns in (-2,0,1,2):
            u=.5+.4*np.cos(th[None]-math.tau*turns*z/nz)
            self.assertEqual(ring_harmonic(u,np.zeros_like(u))["winding"],turns)

    def test_charge(self):
        y,x=np.mgrid[:32,:32];x=x-15.5;y=y-15.5
        q=winding(.5+x*.01,.225+y*.01)
        self.assertEqual(int(q.sum()),1)
        self.assertEqual(int(np.sum(q!=0)),1)
        self.assertEqual(int(winding(.5+x*.01,.225-y*.01).sum()),-1)

    def test_bad_steps_fail_closed(self):
        with tempfile.TemporaryDirectory() as tmp:
            ret=subprocess.run([str(BIN),"96","96","1","8",".02","3","broken",tmp],env=ENV,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            self.assertNotEqual(ret.returncode,0)
            self.assertFalse((Path(tmp)/"state-0000.f32").exists())

    def test_diffusion_control_conserves(self):
        with tempfile.TemporaryDirectory() as tmp:
            result=self.run_case(tmp,32,12,0,1,.003,3,"broken-diffusion")
            initial=np.array(state(tmp,0))
            self.assertAlmostEqual(float(result[0].mean()),float(initial[0].mean()),places=6)
            self.assertTrue(np.array_equal(result[1],initial[1]))


if __name__=="__main__":unittest.main()

import unittest, tempfile, pathlib, gzip, sys
from dataclasses import replace
import numpy as np
from model import Config,lattice,run,spring_state
from mesh import Reconstructor
from pack import compact,unpack
from compact_motion import encode
from stress import principal,bond_stress

class FractureTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.base=Config(nx=40,ny=24,dt=.08,duration=100,ramp_duration=60,opening=1.2,frames=24)
        cls.high=run(cls.base);cls.low=run(replace(cls.base,opening=.1))
    def test_lattice(self):
        p,e,t=lattice(self.base)
        self.assertEqual(len(p),40*24)
        np.testing.assert_allclose(np.linalg.norm(p[e[:,0]]-p[e[:,1]],axis=1),1.,atol=1e-12)
        self.assertEqual(len(e),len(np.unique(e,axis=0)))
        r=Reconstructor(p,e,t)
        self.assertTrue(np.all(np.bincount(r.te.ravel(),minlength=len(e))<=2))
    def test_force_gradient_and_momentum(self):
        p,e,_=lattice(Config(nx=8,ny=6));rng=np.random.default_rng(7);p=p+rng.normal(0,.015,p.shape)
        alive=rng.random(len(e))>.15
        ext,f=spring_state(p,e,alive)
        np.testing.assert_allclose(f.sum(0),0,atol=1e-12)
        dir=rng.normal(size=p.shape);eps=1e-6
        def energy(q):
            ext,_=spring_state(q,e,alive)
            return .5*np.sum(ext[alive]**2)
        self.assertAlmostEqual((energy(p+eps*dir)-energy(p-eps*dir))/(2*eps),-np.sum(f*dir),places=7)
    def test_failure_irreversible_and_tensile(self):
        d=self.high;b=d['rupture_step'];new=b>0
        self.assertGreater(new.sum(),0);self.assertEqual((self.low['rupture_step']>0).sum(),0)
        self.assertTrue(np.all(d['rupture_stretch'][new]>d['threshold'][new]))
        self.assertTrue(np.all(~d['alive'][1:]|d['alive'][:-1]))
        steps=np.rint(d['time']/self.base.dt).astype(int)
        np.testing.assert_array_equal(d['alive'],(b[None]<0)|(b[None]>steps[:,None]))
    def test_energy_ledger(self):
        d=self.high['ledger'];self.assertTrue(np.isfinite(d).all())
        self.assertTrue(np.all(np.diff(d[:,2:4],axis=0)>=-1e-12))
        self.assertLess(np.max(d[:,6]),1e-10)
        self.assertLess(abs(d[-1,:4].sum()-d[-1,4])/d[-1,4],.04)
    def test_reproducible(self):
        d=run(self.base)
        for k in ['positions','alive','ledger','rupture_step','rupture_stretch']:np.testing.assert_array_equal(d[k],self.high[k])
    def test_reject_params(self):
        for opt in [dict(dt=1),dict(stiffness=0),dict(opening=float('nan')),dict(ny=21),dict(frames=99999),dict(notch_fraction=1.1)]:
            with self.subTest(opt=opt),self.assertRaises(ValueError):run(replace(self.base,**opt))
    def test_dual_reference_area_and_intact_edges(self):
        p,e,t=lattice(self.base);r=Reconstructor(p,e,t);alive=np.ones(len(e),bool)
        q=r.cells(p,alive).reshape(-1,4,2)
        a=.5*(q[:,:,0]*np.roll(q[:,:,1],-1,axis=1)-q[:,:,1]*np.roll(q[:,:,0],-1,axis=1)).sum(1)
        self.assertAlmostEqual(float(a.sum()),len(t)*np.sqrt(3)/4,places=9)
        _,_,signed=r.triangulate(q);self.assertTrue(np.all(signed>0))
        self.assertEqual(len(r.surface(p,alive)[1][r.surface(p,alive)[1]==2]),0)
    def test_adaptive_diagonal_and_fail_closed(self):
        # concave but simple quad: one valid diagonal, one inverted.
        quad=np.array([[[0,0],[1,0],[.4,.35],[0,1]]],float)
        _,_,a=Reconstructor.triangulate(quad);self.assertGreater(a[0],0)
        bow=np.array([[[0,0],[1,1],[0,1],[1,0]]],float)
        with self.assertRaises(ValueError):Reconstructor.triangulate(bow)
    def test_stress_zero_and_affine(self):
        p,e,_=lattice(Config(nx=10,ny=8));alive=np.ones(len(e),bool)
        self.assertLess(float(np.max(principal(bond_stress(p,e,alive)))),1e-12)
        A=np.diag([1.035,1.008]);q=p@A.T
        s=bond_stress(q,e,alive)
        directions=np.array([[1.,0.],[.5,np.sqrt(3)/2],[-.5,np.sqrt(3)/2]])
        d=directions@A.T;l=np.linalg.norm(d,axis=1)
        expected=((l-1)/l)[:,None,None]*(d[:,:,None]*d[:,None,:])/(np.sqrt(3)/2)
        M=expected.sum(0)
        np.testing.assert_allclose(s[35],[M[0,0],M[1,1],M[0,1]],atol=1e-12)
    def test_quantization(self):
        d=self.low;r=Reconstructor(d['rest'],d['edges'],d['tri'])
        p=d['positions'][-1];a=d['alive'][-1]
        tri,k,field=r.surface(p,a,field=bond_stress(p,d['edges'],a))
        blob,e,arr,_,_=compact(tri,k,field)
        dec=unpack(blob)
        self.assertLessEqual(float(e[:3].max()),1/1024+1e-8)
        self.assertLessEqual(float(e[3:6].max()),5.001e-6)
        np.testing.assert_array_equal(arr[:,6],dec[:,6])
    def test_motion_clock_and_codec(self):
        z,m=encode(self.low,self.base.dt)
        self.assertEqual(gzip.decompress(z)[:4],b'BFM1')
        self.assertTrue(m['break_clock_exact']);self.assertLess(m['position_error'],1/65536+.00000001)
        self.assertGreater(m['min_signed_triangle_area'],0)
        d=self.low.copy();d['alive']=d['alive'].copy();d['alive'][0,0]^=True
        with self.assertRaises(ValueError):encode(d,self.base.dt)
if __name__=='__main__':unittest.main()

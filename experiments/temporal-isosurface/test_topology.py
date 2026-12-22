import unittest
import numpy as np
from pack import support,active
from topology import vertices,triangles,compact_indexed,decode_edges

class TopologyTests(unittest.TestCase):
 def test_interval_bound_random_crossings(self):
  rng=np.random.default_rng(42)
  for n in (3,5,9):
   a,b=rng.random((2,n,n,n),dtype=np.float32)
   candidate=support(np.minimum(a,b),np.maximum(a,b))
   for t in np.linspace(0,1,17):
    ref=active(np.float32(1-t)*a+np.float32(t)*b)
    assert np.all(np.isin(ref,candidate))
 def test_birth_real_topology_change(self):
  n=7;z,y,x=np.mgrid[-1:1:7j,-1:1:7j,-1:1:7j]
  a=np.zeros((n,n,n),np.float32);b=.9-np.sqrt(x*x+y*y+z*z)
  cand=support(np.minimum(a,b),np.maximum(a,b));ids,_=vertices(cand,n)
  self.assertEqual(len(triangles(ids,a)),0)
  self.assertGreater(len(triangles(ids,b)),0)
 def test_exact_vertex_ties(self):
  # Entire isosurface on lattice x=1, exact half is common in RGBA16F.
  a=np.broadcast_to(np.array([0,.5,1],np.float32),(3,3,3)).copy()
  cand=active(a);ids,_=vertices(cand,3);tr=triangles(ids,a)
  code,ix,removed=compact_indexed(tr,a,3);e=decode_edges(code,3)
  self.assertGreater(removed,0)
  self.assertTrue(np.all(e[:,0]==e[:,1]))
  self.assertEqual(len(e),9)
  self.assertEqual(len(ix)//3,8)
  self.assertTrue(np.all(np.sort(ix.reshape(-1,3),axis=1)[:,1:]!=np.sort(ix.reshape(-1,3),axis=1)[:,:-1]))
 def test_unique_edge_continuity(self):
  n=13;z,y,x=np.mgrid[-1:1:13j,-1:1:13j,-1:1:13j];u=.5+.65-np.sqrt(x*x+y*y+z*z)
  ids,_=vertices(active(u),n);tri=triangles(ids,u)
  code,ix,_=compact_indexed(tri,u,n);edges=decode_edges(code,n)
  self.assertEqual(len(np.unique(code)),len(code))
  self.assertTrue(np.all(ix<len(code)))
  # Closed inward/outward oriented surface, undirected mesh edges exactly twice.
  tri=ix.reshape(-1,3);pair=np.sort(tri[:,[[0,1],[1,2],[2,0]]].reshape(-1,2),axis=1)
  _,counts=np.unique(pair,axis=0,return_counts=True);self.assertTrue((counts==2).all())
 def test_bad_fields_fail_closed(self):
  for a,b in ((np.zeros((2,3,4)),np.zeros((2,3,4))),(np.full((2,2,2),np.nan),np.ones((2,2,2))),(np.ones((2,2,2)),np.zeros((2,2,2)))):
   with self.assertRaises(ValueError):support(a,b)

class NarrowBandTests(unittest.TestCase):
 def test_threshold_sign_and_continuous_edges(self):
  from narrow_band import edge_mask,encode,decode
  from quantization import crossings
  rng=np.random.default_rng(9)
  a,b=rng.random((2,11,11,11),dtype=np.float32).astype('<f2').astype(np.float32)
  aux=rng.random(a.shape,dtype=np.float32)
  for iso in (.28,.5,.73):
   iso=np.float32(iso);m=edge_mask(a,b,iso)
   x,_,_=decode(encode(a,aux,m,iso),a.shape[0],iso)
   y,_,_=decode(encode(b,aux,m,iso),b.shape[0],iso)
   self.assertTrue(np.array_equal(x>=iso,a>=iso));self.assertTrue(np.array_equal(y>=iso,b>=iso))
   for t in np.linspace(0,1,17,dtype=np.float32):
    ka,fa=crossings((1-t)*a+t*b,iso);kb,fb=crossings((1-t)*x+t*y,iso)
    self.assertTrue(np.array_equal(ka,kb));self.assertTrue(np.array_equal(fa,fb))
 def test_sparse_region_preservation(self):
  from narrow_band import edge_mask,encode,decode
  a=np.full((8,8,8),.1,np.float16).astype(np.float32);b=a.copy();b[3,3,3]=float(np.float16(.9))
  m=edge_mask(a,b,.5)
  self.assertLess(m.sum(),16)
  x,_,mr=decode(encode(b,a,m),8)
  self.assertTrue(np.array_equal(x[m],b[m]));self.assertTrue(np.array_equal(x>=.5,b>=.5));self.assertTrue(np.array_equal(m,mr))
 def test_invalid_decode(self):
  from narrow_band import edge_mask,encode,decode
  a=np.full((3,3,3),np.float16(.1),np.float32);m=edge_mask(a,a)
  data=encode(a,a,m,.28)
  for b,n,iso in ((data,4,.28),(data,3,.5),(data[:-4],3,.28),(b'junk',3,.28)):
   with self.assertRaises((ValueError,EOFError,OSError)):decode(b,n,iso)

class FilmTests(unittest.TestCase):
 def test_airy_energy_bounds(self):
  # Symmetric dielectric film, s/p reflectance formula independently
  # evaluated in CPU double precision for edge cases.
  from math import sqrt,cos,pi
  def r(c,d,l,n=1.37):
   c1=sqrt(max(0.,1.-(1-c*c)/n**2));rs=(c-n*c1)/(c+n*c1);rp=(n*c-c1)/(n*c+c1)
   m=1-cos(4*pi*n*d*c1/l)
   return .5*sum(2*x*x*m/((1-x*x)**2+2*x*x*m) for x in (rs,rp))
  for d in (0.,100.,200.,400.,800.):
   for l in (460.,535.,610.):
    for c in (.0001,.1,.4,.7,1.):
     v=r(c,d,l);self.assertGreaterEqual(v,0.);self.assertLessEqual(v,1.);self.assertAlmostEqual(v+(1-v),1.)
     if d==0:self.assertEqual(v,0.)
  self.assertAlmostEqual(r(1,535/(2*1.37),535),0.,places=13)
class FlyingEdgesTests(unittest.TestCase):
 def test_sphere_shared_axis_crossings_and_manifold(self):
  from flying import extract
  n=25;z,y,x=np.mgrid[-1:1:25j,-1:1:25j,-1:1:25j]
  u=(.5+.61-np.sqrt((x-.03)**2+y*y+z*z)).astype(np.float32)
  c,i,info=extract(u);ids,_=vertices(active(u),n);t,_ix,_=compact_indexed(triangles(ids,u),u,n)
  self.assertTrue(np.all(np.isin(c,t)));self.assertLess(info['max_point_error'],1e-4)
  tri=i.reshape(-1,3);pairs=np.sort(tri[:,[[0,1],[1,2],[2,0]]].reshape(-1,2),axis=1)
  _,k=np.unique(pairs,axis=0,return_counts=True);self.assertTrue(np.all(k==2))
 def test_empty_birth(self):
  from flying import extract
  c,i,r=extract(np.zeros((7,7,7),np.float32));self.assertEqual(len(c),0);self.assertEqual(len(i),0);self.assertEqual(r['triangles'],0)

if __name__=='__main__':unittest.main()

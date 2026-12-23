import unittest,numpy as np, json
from collections import Counter
from pathlib import Path
from geometry import *
from model import *
class GeometryTests(unittest.TestCase):
 def test_closed_positive_welded(self):
  for t in (0,2,4,8):
   q,_=MODELS[1].history(LOAD).sample(t)
   p,n=positions(dict(a=q.a*1000,h=q.h*1000,R=q.R*1000,theta=q.theta*180/pi))
   merged,indices=np.unique(np.round(p,10),axis=0,return_inverse=True)
   fs=indices[topology()]
   edges=Counter(tuple(sorted((a,b))) for tri in fs for a,b in zip(tri,np.roll(tri,-1)))
   self.assertEqual(set(edges.values()),{2})
   self.assertGreater(volume(p,topology()),0)
   self.assertLess(abs(volume(p,topology())/(q.volume*1e9)-1),.0013)
   np.testing.assert_allclose(np.linalg.norm(n,axis=1),1,atol=1e-13)
 def test_adaptive_general(self):
  n=31;poses=[np.array([[i/n,0,.1*(i/n)**2]]) for i in range(n)]
  stiff=[np.array([[i/n,0,(i/n)**2]]) for i in range(n)]
  self.assertEqual(len(select_keys(stiff,tolerance_mm=.0009)),n) # unsimplifiable clock
  keys=select_keys(poses,tolerance_mm=.0009)
  self.assertEqual(keys[0],0);self.assertEqual(keys[-1],n-1)
  self.assertLess(len(keys),n)
  for a,b in zip(keys,keys[1:]):
   for i in range(a,b+1):
    u=(i-a)/(b-a);self.assertLessEqual(np.linalg.norm((1-u)*poses[a]+u*poses[b]-poses[i]),.0009001)
if __name__=="__main__":unittest.main()

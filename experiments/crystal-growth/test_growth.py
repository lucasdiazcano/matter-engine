from snow import *
import unittest
class GrowthTests(unittest.TestCase):
 def test_no_growth_without_source(self):
  x,m=simulate(0,0,N=41,limit=30,target_radius=10)
  self.assertEqual(m['count'],1)
 def test_growth_and_symmetry(self):
  x,m=simulate(.4,.001,N=101,limit=500,target_radius=25)
  self.assertGreater(m['count'],50);self.assertTrue(all(a<=b for a,b in zip(m['counts'],m['counts'][1:])))
  c=len(x)//2;r,q=np.nonzero(x>=0);A=set(zip(q-c,r-c));B={(-j,i+j) for i,j in A}
  self.assertGreater(len(A&B)/len(A|B),.99)
 def test_final_saved_habits(self):
  j=json.loads((P/'growth.json').read_text())
  for k,m in enumerate(j):
   x=np.load(P/f'birth-{k}.npy');c=len(x)//2;r,q=np.nonzero(x>=0);A=set(zip(q-c,r-c));B={(-j,i+j) for i,j in A}
   iou=len(A&B)/len(A|B)
   assert abs(len(A)-m['count'])==0
   print(k,'rotation IoU',iou,'cells',m['count'],'steps',m['iterations'])
   self.assertGreater(iou,.98)
if __name__=='__main__':unittest.main()

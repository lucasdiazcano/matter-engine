import unittest, numpy as np
from photoelastic import *
class Physics(unittest.TestCase):
 def test_center(self):
    P=780
    actual=point_stress(0,0,P)
    scale=P/(np.pi*RADIUS*THICKNESS)
    np.testing.assert_allclose(actual,[scale,-3*scale,0],rtol=1e-13,atol=1e-10)
    # exact analytic finite radial arc integral with prescribed vertical force
    a=ARC;expected=scale*np.array([(np.sin(2*a)-a)/np.sin(a),(-np.sin(2*a)-a)/np.sin(a),0])
    np.testing.assert_allclose(arc_stress(0,0,P),expected,rtol=1e-12,atol=1e-8)
 def test_boundary_traction(self):
    angle=np.linspace(0,2*np.pi,200,endpoint=False)
    # avoid both contact arcs; all remaining circular circumference traction-free
    angle=angle[np.abs(np.cos(angle))>np.sin(ARC+.03)]
    x,y=np.cos(angle),np.sin(angle)
    xx,yy,xy=arc_stress(x*RADIUS,y*RADIUS,1000)
    traction=np.hypot(xx*x+xy*y,xy*x+yy*y)
    self.assertLess(traction.max()/(1000/(np.pi*RADIUS*THICKNESS)),1e-10)
 def test_equilibrium(self):
    x=np.array([-.018,.005,.015,-.01]);y=np.array([.003,.013,-.015,.019])
    h=1e-6;f=1000
    dx=(arc_stress(x+h,y,f)-arc_stress(x-h,y,f))/(2*h)
    dy=(arc_stress(x,y+h,f)-arc_stress(x,y-h,f))/(2*h)
    s=f/(np.pi*RADIUS*THICKNESS)
    self.assertLess(np.max(np.abs([dx[0]+dy[2],dx[2]+dy[1]]))/(s/RADIUS),2e-6)
 def test_intensity(self):
    l=532e-9
    self.assertAlmostEqual(intensity(l,l),0.,places=14)
    self.assertAlmostEqual(intensity(l/2,l),1.,places=14)
    self.assertAlmostEqual(intensity(l/2,l,0.),0.)
    self.assertAlmostEqual(intensity(l/2,l,np.pi/4),1.)
    lut,max_opd=spectral_lut()
    self.assertTrue(np.all(lut[0]==0))
    self.assertTrue(np.isfinite(lut).all())
 def test_scaled_load_and_quadrature(self):
    x=np.array([.01,.016,-.018]);y=np.array([.012,.008,-.01])
    a=arc_stress(x,y,250,nodes=24);b=arc_stress(x,y,500,nodes=64)
    np.testing.assert_allclose(a*2,b,rtol=1e-12,atol=1e-8)
 def test_axis_wrap_in_tensor_coordinates(self):
    # Principal axes differing by 178° are almost identical, not orthogonal.
    theta=np.deg2rad([89.,-89.]);v=np.stack([np.cos(2*theta),np.sin(2*theta)],axis=-1).mean(axis=0)
    self.assertGreater(np.linalg.norm(v),.999)
    self.assertAlmostEqual(abs(.5*np.arctan2(v[1],v[0])),np.pi/2,places=12)
    self.assertEqual(float(theta.mean()),0.)
if __name__=='__main__':unittest.main()

"""An idealized photoelastic disk, normal incidence, linearly elastic plane stress.
Analytic diametral point-load solution superposed across finite radial loading arcs.
Spectral Jones intensity in a crossed plane or ideal circular polariscope.
"""
import math
import numpy as np
RADIUS=0.035
THICKNESS=0.006
STRESS_OPTIC=65e-12  # illustrative isotropic coefficient, not calibrated to a specimen
ARC=np.deg2rad(7.0)
def point_stress(x,y,force=1.,radius=RADIUS,thickness=THICKNESS):
    x,y=np.asarray(x),np.asarray(y)
    a=radius-y;b=radius+y
    r1=(x*x+a*a)**2;r2=(x*x+b*b)**2
    k=2*force/(np.pi*thickness)
    # A small epsilon is permitted only outside the physical interior or at the
    # exact singular points; the valid region excludes the boundaries of contact.
    r1=np.maximum(r1,np.finfo(float).tiny);r2=np.maximum(r2,np.finfo(float).tiny)
    xx=-k*(a*x*x/r1+b*x*x/r2-1/(2*radius))
    yy=-k*(a*a*a/r1+b*b*b/r2-1/(2*radius))
    xy=k*(x*a*a/r1-x*b*b/r2)
    return xx,yy,xy
def arc_stress(x,y,force=1.,radius=RADIUS,thickness=THICKNESS,half_arc=ARC,nodes=48):
    x,y=np.broadcast_arrays(np.asarray(x,dtype=float),np.asarray(y,dtype=float))
    if not all(np.isfinite(v) and v>0 for v in [radius,thickness]) or not np.isfinite(force) or force<0 or not 0<=half_arc<np.pi/2:raise ValueError('nonphysical input')
    if half_arc==0:return point_stress(x,y,force,radius,thickness)
    q,w=np.polynomial.legendre.leggauss(nodes)
    result=np.zeros((3,)+x.shape)
    for ang,weight in zip(q*half_arc,w*half_arc*force/(2*np.sin(half_arc))):
        c,s=np.cos(ang),np.sin(ang)
        u=c*x+s*y;v=-s*x+c*y
        xx,yy,xy=point_stress(u,v,weight,radius,thickness)
        result[0]+=c*c*xx+s*s*yy-2*c*s*xy
        result[1]+=s*s*xx+c*c*yy+2*c*s*xy
        result[2]+=c*s*(xx-yy)+(c*c-s*s)*xy
    return result
def principal(stress):
    xx,yy,xy=stress
    return np.hypot(xx-yy,2*xy),.5*np.arctan2(2*xy,xx-yy)
def intensity(opd,wavelength,theta=None,axis=0.):
    if np.any(np.asarray(wavelength)<=0):raise ValueError('wavelength must be positive')
    retardance=np.sin(np.pi*np.asarray(opd)/wavelength)**2
    return retardance if theta is None else retardance*np.sin(2*(theta-axis))**2
def cmf_approx(wavelength_nm):
    # Piecewise Gaussian fit: Wyman, Sloan and Shirley, JCGT 2(2), Eq. 4 (2013).
    l=np.asarray(wavelength_nm)
    def g(center,left,right):
        u=(l-center)*np.where(l<center,left,right)
        return np.exp(-.5*u*u)
    return np.stack([.362*g(442.,.0624,.0374)+1.056*g(599.8,.0264,.0323)-.065*g(501.1,.0490,.0382),
                     .821*g(568.8,.0213,.0247)+.286*g(530.9,.0613,.0322),
                     1.217*g(437.,.0845,.0278)+.681*g(459.,.0385,.0725)],axis=-1)
XYZ_RGB=np.array([[3.2406,-1.5372,-.4986],[-.9689,1.8758,.0415],[.0557,-.2040,1.0570]])
def spectral_lut(samples=8193,max_opd=20e-6,step_nm=2):
    nm=np.arange(380.,781.,step_nm);lam=nm*1e-9
    # Planckian spectrum at 6500 K, not measured D65. White balance neutralizes
    # unfiltered incident light. No artistic hue assignment by fringe order.
    spd=lam**-5/np.expm1(1.438776877e-2/(lam*6500))
    spd/=spd.max()
    w=cmf_approx(nm)*spd[:,None]
    incident=w.sum(axis=0)@XYZ_RGB.T
    opds=np.linspace(0,max_opd,samples)
    xyz=intensity(opds[:,None],lam[None,:])@w
    rgb=(xyz@XYZ_RGB.T)/incident
    # Negative RGB components are out of gamut; clamp only after linear conversion.
    return np.clip(rgb,0,1),max_opd
def sample_lut(opd,lut,max_opd):
    idx=opd*(len(lut)-1)/max_opd
    if (idx<0).any() or (idx>len(lut)-1+1e-6).any():raise ValueError('OPD outside precalculated spectrum')
    lo=np.minimum(len(lut)-2,np.floor(idx).astype(np.int32))
    return lut[lo]+(lut[lo+1]-lut[lo])*(idx-lo)[...,None]
def srgb(x):
    x=np.clip(x,0,1);return np.where(x<.0031308,12.92*x,1.055*x**(1/2.4)-.055)

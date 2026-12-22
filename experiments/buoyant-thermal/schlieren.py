"""Straight-ray, weak deflection schlieren proxy from the same 3D scalar.
Boussinesq positive thermal scalar means lighter density perturbation;
n-n0 is proportional to -q for constant composition via Gladstone-Dale.
Column is integral q ds. A fixed signed transverse gradient, not a slice.
"""
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image

def gradient(column,scale,axis=1):
    if column.ndim!=2 or column.shape[0]!=column.shape[1] or not np.isfinite(column).all():
        raise ValueError("finite square scalar projection required")
    if axis not in (0,1) or not scale>0:
        raise ValueError("invalid gradient")
    # Pixel low-pass models a finite-resolution optical system; 0.7px fixed,
    # not a new inferred flow structure. Screen +y is downward, +x right.
    smooth=gaussian_filter(column,.7,mode="nearest")
    return np.gradient(-smooth,scale/column.shape[0],axis=axis)

def images(column,scale,gain=.22,projected_gradient=None):
    g=gradient(column,scale) if projected_gradient is None else projected_gradient
    if g.shape!=column.shape or not np.isfinite(g).all() or gain<=0:raise ValueError("invalid projected gradient")
    # Finite linear knife edge transfer (zero gradient transmits 50%).
    knife=np.clip(.5+gain*g,0,1)
    # Alternate false color uses fixed continuous positive/negative ramp,
    # not wavelength emission, phase contrast, or calibrated real refraction.
    v=np.tanh(gain*2*g);mag=np.abs(v)
    bg=np.array([.032,.043,.068]);warm=np.array([1.,.66,.25]);cold=np.array([.14,.8,1.])
    color=bg[None,None,:]+(np.where((v>0)[...,None],warm,cold)-bg[None,None,:])*mag[...,None]**.72
    def rgb8(a):return np.uint8(np.clip(a,0,1)*255+.5)
    return Image.fromarray(rgb8(color),"RGB"),Image.fromarray(rgb8(knife),"L"),g

if __name__=="__main__":
    import argparse
    p=argparse.ArgumentParser();p.add_argument("column",type=Path);p.add_argument("out",type=Path);p.add_argument("--size",type=int,default=640);p.add_argument("--scale",type=float,default=5.3);p.add_argument("--gain",type=float,default=.22);p.add_argument("--gradient",type=Path)
    a=p.parse_args();q=np.fromfile(a.column,dtype="<f4").reshape(a.size,a.size)
    gp=None if a.gradient is None else np.fromfile(a.gradient,dtype="<f4").reshape(a.size,a.size)
    c,k,g=images(q,a.scale,a.gain,gp);c.save(a.out);k.save(a.out.with_name(a.out.stem+"-knife.png"));print("gradient range",g.min(),g.max(),"clipped fraction",float(np.mean(abs(g*a.gain)>.5)))

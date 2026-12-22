"""Same camera, geometry and incident radiance; only spectral evaluation differs.
Thin film thickness field is prescribed (not simulated drainage)."""
import numpy as np
from PIL import Image, ImageDraw
from spectral import lookup,rgb3
import time
W,H=640,480
yy,xx=np.mgrid[0:H,0:W].astype(float); x=(xx-W/2)/(H/2); y=(H/2-yy)/(H/2)
# Black studio, low pale blue ambient.
bg=np.zeros((H,W,3))+np.array([.0012,.0018,.0033])+np.exp(-(x*x+(y+.3)**2)*1.6)[...,None]*[.008,.011,.018]
def studio(rx,ry,rz):
    # broad light panels reflected in a curved shell; no additive bloom
    main=np.exp(-((rx+.53)/.27)**8-((ry-.52)/.48)**8)* np.clip((rz+.4)/.25,0,1)
    rim=np.exp(-((rx-.78)/.15)**8-((ry-.17)/.59)**8)
    bottom=np.exp(-((rx-.08)/.56)**8-((ry+.80)/.14)**8)
    broad=(.18+.12*np.clip(ry,0,1))
    return broad+main*5.0+rim*3.8+bottom*1.6
def display(v):
    # Fixed exposure/soft compression, display sRGB. No per-frame normalization.
    v=np.maximum(v,0);v=v/(1+v)
    return np.uint8(np.clip(np.where(v<.0031308,12.92*v,1.055*v**(1/2.4)-.055)*255+.5,0,255))
def film_field(nx,ny,nz,t):
    # Convected striation/gradual downward thickness increase. No noise flicker.
    a=np.arctan2(nz,nx); v=(ny+1)/2
    wave=.5+.5*np.sin(12*v + 2.1*np.sin(3*a+.6*t) - .7*t + .48*np.sin(7*a-1.2*t))
    ribbons=.5+.5*np.sin(5*a + 8*v + 1.7*np.sin(5*v+.5*t)-.7*t)
    d=55+690*(1-v)**1.8+165*wave+90*ribbons
    # narrowing black-film cap arises when thickness tends toward zero
    cap=np.clip((v-(.82+.035*np.sin(a*3+t)))/.14,0,1)
    return d*(1-cap**2)*(.95+.05*np.cos(t*.4))
def render(t,table=None):
    out=bg.copy()
    for cx,cy,r,dt in [( .63,.36,.34,1.7),(-.10,-.03,.83,0)]:
        X=(x-cx-.025*np.sin(t*.9+dt))/r; Y=(y-cy-.022*np.cos(t*.8+dt))/r
        rad=X*X+Y*Y; mask=rad<1
        nx=X[mask];ny=Y[mask]; nz=np.sqrt(1-rad[mask]); d=film_field(nx,ny,nz,t+dt)
        R=rgb3(nz,d) if table is None else lookup(table,nz,d)
        # Transmission, second membrane single-reflection witness; not full multiple scattering.
        d2=film_field(nx,ny,-nz,t+dt+.5)
        R2=rgb3(nz,d2) if table is None else lookup(table,nz,d2)
        # For RGB approximate colorimetry negative components are gamut-clipped after transport.
        E=studio(2*nx*nz,2*ny*nz,2*nz*nz-1)
        E2=studio(-2*nx*nz,-2*ny*nz,2*nz*nz-1)*.20
        val=R*E[:,None]+(1-R)**2*R2*E2[:,None]+(1-R)*(1-R2)*out[mask]
        coverage=np.clip((1-np.sqrt(rad[mask]))*r*H/2,0,1)[:,None]
        out[mask]=val*coverage+out[mask]*(1-coverage)
    return display(out)
if __name__=='__main__':
    table=np.load('lut-0.npy'); filtered=np.load('lut-25.npy'); coarse=rgb3((.001+.999*np.linspace(0,1,193)**1.5)[:,None],(1600*np.linspace(0,1,641)**1.5)[None,:]).astype('float32')
    t0=time.perf_counter()
    for i in range(48):
        t=i/16
        a=render(t,coarse);b=render(t,table);c=render(t,filtered)
        frame=np.concatenate([a,b,c],axis=1)
        im=Image.fromarray(frame);d=ImageDraw.Draw(im);d.text((15,14),'3 wavelengths',fill=(180,185,190));d.text((655,14),'Spectrally integrated film',fill=(180,185,190));d.text((1295,14),'Spectral + 25 nm footprint',fill=(180,185,190))
        im.save(f'compare-{i:03d}.png')
    print('render seconds',time.perf_counter()-t0)

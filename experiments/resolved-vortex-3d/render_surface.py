"""Fixed camera absorption/emission visualization of resolved vorticity magnitude.
Spherical display window is a viewing crop, not a physical boundary.
Colors represent signed z vorticity, not a simulated dye or actual emitted light.
"""
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter
from PIL import Image,ImageDraw,ImageFont
import json
n=48; R=210; D=100
axis=np.linspace(-1.66,1.66,R,dtype=np.float32); depths=np.linspace(-1.67,1.67,D,dtype=np.float32)
x,y,z=np.meshgrid(axis,-axis,depths,indexing='ij')
# image coordinates, fixed orthonormal projection
a=.63; b=.38
X=x*np.cos(a)+z*np.sin(a)
Y=y*np.cos(b)-(-x*np.sin(a)+z*np.cos(a))*np.sin(b)
Z=y*np.sin(b)+(-x*np.sin(a)+z*np.cos(a))*np.cos(b)
coords=np.stack([X,Y,Z])*(n/3.6)+n/2
r=np.sqrt(x*x+y*y+z*z)
window=np.clip((1.48-r)/.21,0,1)**2
del x,y,z,X,Y,Z,r
Path('surface').mkdir(exist_ok=True)
cold=np.array([.09,.60,.98],np.float32); hot=np.array([1.,.26,.095],np.float32)
for j,f in enumerate(sorted(Path('res48').glob('w*.npy'))):
    w=np.load(f)
    # Visualize vorticity and sign, threshold fixed for all frames.
    mag=np.linalg.norm(w,axis=0)
    q=map_coordinates(mag,coords,order=1,mode='grid-wrap')
    sign=map_coordinates(w[2],coords,order=1,mode='grid-wrap')
    density=np.maximum(q-.55,0)**1.6*window
    warm=.5+.5*np.tanh(sign*1.8)
    rgb=cold[None,None,None,:]*(1-warm[...,None])+hot[None,None,None,:]*warm[...,None]
    # Thresholded vorticity isosurface: first intersection, gradient normals.
    # No claim this surface is a material interface. Display crop fades at edge.
    mask=(q>1.03)&(window>.18)
    hit=mask.any(axis=2); idx=np.argmax(mask,axis=2)
    ix,iy=np.indices(idx.shape)
    # Inward sample gradient -> outward normal; project on fixed studio rig.
    gx,gy,gz=np.gradient(q)
    normal=-np.stack([gx[ix,iy,idx],gy[ix,iy,idx],gz[ix,iy,idx]],axis=-1)
    normal/=np.maximum(np.linalg.norm(normal,axis=-1,keepdims=True),1e-8)
    key=np.array([-.46,-.50,-.73]); key/=np.linalg.norm(key)
    lam=np.maximum(0,np.sum(normal*key,axis=-1))
    rim=np.maximum(0,1-abs(normal[...,2]))**3
    color=rgb[ix,iy,idx]
    image=(color*(.22+.85*lam[...,None])+rim[...,None]*np.array([.22,.27,.32]))*hit[...,None]
    image+=np.array([.009,.016,.028],np.float32)*(~hit[...,None])
    # output sRGB, no per-frame gain
    image=np.clip(image,0,1)**(1/2.2)
    im=Image.fromarray((image.transpose(1,0,2)*255).astype('uint8')).resize((660,660),Image.Resampling.LANCZOS)
    canvas=Image.new('RGB',(960,700),(18,25,38)); canvas.paste(im,(270,20))
    dr=ImageDraw.Draw(canvas); font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
    F=lambda s:ImageFont.truetype(font,s)
    dr.text((30,52),'VORTEX',font=F(34),fill='#f6e9cc');dr.text((30,92),'STRETCHING',font=F(26),fill='#f6e9cc')
    dr.text((30,155),'3-D Navier–Stokes',font=F(19),fill='#c7cce2')
    dr.text((30,187),'Taylor–Green flow',font=F(18),fill='#a7b4c8')
    dr.text((30,235),f't = {j*.16:.2f}',font=F(25),fill='#fff0dd')
    dr.text((30,285),'Color = spin sign',font=F(17),fill='#a7b4c8')
    dr.rectangle((30,315,46,331),fill='#5bbcfb');dr.text((55,311),'negative z',font=F(16),fill='#c7cce2')
    dr.rectangle((30,348,46,364),fill='#fba064');dr.text((55,344),'positive z',font=F(16),fill='#c7cce2')
    dr.text((30,610),'|ω| > 1.03 isosurface\n48³ periodic grid\nSpherical view crop',font=F(16),fill='#a7b4c8',spacing=6)
    canvas.save(f'surface/{j:04}.png')
    print(j,flush=True)

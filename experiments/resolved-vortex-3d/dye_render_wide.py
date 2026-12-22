"""Same fixed camera, same optical coefficients, only transport varies.
False-color absorptive scattering illustration; no claim of calibrated material.
"""
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates,shift
from PIL import Image,ImageDraw,ImageFont
R=220; D=130; n=48
axis=np.linspace(-3.85,3.85,R,dtype=np.float32); depths=np.linspace(-3.85,3.85,D,dtype=np.float32)
x,y,z=np.meshgrid(axis,-axis,depths,indexing='ij'); a=.48;b=.32
X=x*np.cos(a)+z*np.sin(a)
Y=y*np.cos(b)-(-x*np.sin(a)+z*np.cos(a))*np.sin(b)
Z=y*np.sin(b)+(-x*np.sin(a)+z*np.cos(a))*np.cos(b)
coords=np.stack([X,Y,Z])*(n/(2*np.pi))+n/2
view_mask=np.prod(np.clip(np.minimum(coords, n-1-coords)/2,0,1),axis=0)
del x,y,z,X,Y,Z
colors=np.array([[1,.13,.34],[.05,.65,1]],dtype=np.float32)
def render(q):
    # Incident illumination from upper-left; approximate 8-tap optical depth in world.
    total=q.sum(axis=0); tau=np.zeros_like(total)
    for k in range(1,9):tau+=shift(total,(-k*.64,k*.74,-k*.30),order=1,mode='grid-wrap')
    light=np.exp(-tau*.48)
    a=np.maximum(0,map_coordinates(q[0],coords,order=3,mode='grid-wrap'))
    b=np.maximum(0,map_coordinates(q[1],coords,order=3,mode='grid-wrap'))
    a*=view_mask; b*=view_mask
    dens=a+b; illum=map_coordinates(light,coords,order=1,mode='grid-wrap')
    rgb=(a[...,None]*colors[0]+b[...,None]*colors[1])/np.maximum(dens[...,None],1e-8)
    extinction=dens*.55
    T=np.exp(-np.cumsum(extinction,axis=2)+extinction)
    alpha=-np.expm1(-extinction)
    source=rgb*(.25+1.3*illum[...,None])+illum[...,None]*.04
    result=np.sum(T[...,None]*alpha[...,None]*source,axis=2)
    result+=np.array([.005,.009,.017])*np.exp(-np.sum(extinction,axis=2))[...,None]
    result=np.clip(result,0,1)**(1/2.2)
    return Image.fromarray((result.transpose(1,0,2)*255).astype('uint8')).resize((470,470),Image.Resampling.LANCZOS)
Path('dye_wide').mkdir(exist_ok=True);files=sorted(Path('dye').glob('*.npz'))
for j in [len(files)-1,0,15]+[i for i in range(1,len(files)-1) if i!=15]:
    f=files[j]
    with np.load(f) as data: left=render(data['donor']);right=render(data['mc'])
    c=Image.new('RGB',(1000,580),(18,25,38));c.paste(left,(20,85));c.paste(right,(510,85))
    d=ImageDraw.Draw(c);font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
    F=lambda s:ImageFont.truetype(font,s)
    d.text((20,12),'RESOLVED 3D FLOW  /  CONSERVATIVE PIGMENT',font=F(24),fill='#e9e3d4')
    d.text((20,52),'Donor Cell',font=F(19),fill='#a7b4c8');d.text((510,52),'MC-limited flux',font=F(19),fill='#a7b4c8')
    d.text((880,53),f't={j*.16:.2f}',font=F(17),fill='#a7b4c8')
    d.text((20,557),'Same velocity · same light · same initial condition',font=F(14),fill='#a7b4c8')
    c.save(f'dye_wide/{j:04}.png');print(j,flush=True)

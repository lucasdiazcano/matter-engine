"""Reproduce visual witness, no GPU or external data required."""
from pathlib import Path
import time,subprocess,json,math
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from photoelastic import *
ROOT=Path(__file__).parent;OUT=ROOT/'witness';OUT.mkdir(exist_ok=True)
SIZE=432;FPS=24;FRAMES=144;FMAX=1200.
W,H=1024,700
FONTS='/usr/share/fonts/truetype/dejavu/'
def f(size,b=False):return ImageFont.truetype(FONTS+('DejaVuSans-Bold.ttf' if b else 'DejaVuSans.ttf'),size)
def smooth(q):
    q=np.clip(q,0,1);return q*q*(3-2*q)
# Model stress only for disk interior. Exclude a narrow rim where idealized
# radial traction discontinuity and sampling on exactly R need special care.
grid=(np.arange(SIZE)+.5-SIZE/2)/(SIZE*.48)
X,Y=np.meshgrid(grid,-grid)
rad=np.hypot(X,Y)
valid=rad<.985
model_start=time.perf_counter()
S=arc_stress(X[valid]*RADIUS,Y[valid]*RADIUS,FMAX,nodes=64)
delta,theta=principal(S)
opd=STRESS_OPTIC*THICKNESS*delta
lut,max_opd=spectral_lut(samples=8193,max_opd=8e-6,step_nm=2)
# Pixel-accurate sampling comparison against a higher spectral quadrature
hi,_=spectral_lut(samples=8193,max_opd=8e-6,step_nm=1)
lut_error=float(np.max(np.abs(hi-lut)))
assert opd.max()<max_opd and lut_error<.008,(opd.max(),lut_error)
model_time=time.perf_counter()-model_start
# Render the actual optical radiance interior; casing/rim are an illustrative
# front-view optical bench, not a FEM mesh or geometrically deformed specimen.
u=np.clip((rad-.977)/.025,0,1)
rim= (np.exp(-((rad-.993)/.009)**2)*.24+np.exp(-((rad-1.011)/.006)**2)*.05)
key=(.48+.52*np.clip(-Y*.58-X*.34+.25,0,1))
ring_rgb=np.stack((rim*key*.73,rim*key*.86,rim*key),axis=-1)
alpha=np.clip((1.02-rad)*SIZE*.48,0,1)
specimen=np.zeros((SIZE,SIZE,3),np.float32)
def tile(load,mode):
    linear=sample_lut(opd*load/FMAX,lut,max_opd)
    if mode=='plane':
        linear*=np.sin(2*(theta-math.radians(12)))[:,None]**2
    specimen.fill(0)
    specimen[valid]=linear*.9
    # Small non-polarized leak for legibility of unloaded specimen; calibrated-free
    # display garnish is fixed, physically modeled spectral region dominates.
    specimen[:]=specimen*(1-u[...,None])+.0025*(rad[...,None]<.99)+ring_rgb
    # glass edge highlight near top, outside the quantitative disk interior
    px=np.uint8(np.clip(srgb(specimen)*255+.5,0,255))
    return Image.fromarray(np.dstack([px,np.uint8(alpha*255)]),'RGBA')
yy,xx=np.mgrid[:H,:W];v=np.exp(-((xx-W/2)/(W*.58))**2-((yy-H*.45)/(H*.70))**2)
bg=np.stack([7+8*v,10+11*v,16+15*v],axis=-1)
bg=Image.fromarray(bg.astype('uint8'),'RGB')
def jaw(im,cx,cy,top):
    # Simple metallic press jaw and contact tip, separate from optical model.
    d=ImageDraw.Draw(im);width=156;height=25
    y0=cy if top else cy-height
    for iy in range(height):
        g=.50+.38*math.sin(math.pi*(iy+.5)/height)+.12*math.cos(iy*.65)
        g*=.8 if iy<2 or iy>height-3 else 1
        c=(int(44+72*g),int(52+80*g),int(64+88*g))
        d.line((cx-width//2,y0+iy,cx+width//2,y0+iy),fill=c,width=1)
    d.rectangle((cx-12,cy-2,cx+12,cy+2),fill=(158,170,183))
def frame(k):
    t=k/FPS;frac=smooth((t-.40)/3.6)*smooth((6.05-t)/.8);load=FMAX*frac
    im=bg.copy();d=ImageDraw.Draw(im)
    d.text((36,22),'STRESS IN COLOR',font=f(29,True),fill=(237,242,250))
    d.text((37,63),'Same disk, same force — two polarization arrangements',font=f(15),fill=(152,174,195))
    cy=342
    for i,(cx,mode,label) in enumerate([(260,'plane','CROSSED LINEAR'),(764,'circular','CROSSED CIRCULAR')]):
        im.paste(tile(load,mode),(cx-SIZE//2,cy-SIZE//2),tile(load,mode))
        d=ImageDraw.Draw(im)
        # Metal pressing tips correspond to top and bottom radial contact arcs.
        # The elastic stress solution changes with force; no exaggerated displacement.
        top=cy-int(SIZE*.48);bottom=cy+int(SIZE*.48)
        jaw(im,cx,top,False);jaw(im,cx,bottom,True)
        d.text((cx,top-36),label,font=f(15,True),fill=(213,223,234),anchor='ms')
        d.text((cx,bottom+44),'Principal-axis modulation' if mode=='plane' else 'Principal stress difference',font=f(14),fill=(133,156,177),anchor='mt')
    d=ImageDraw.Draw(im)
    d.rounded_rectangle((36,638,988,676),radius=9,fill=(20,29,42))
    d.text((50,648),f'Force  {load:4.0f} N',font=f(15,True),fill=(236,228,209))
    d.rounded_rectangle((240,651,962,664),radius=5,fill=(42,55,73))
    if load>0:d.rounded_rectangle((240,651,240+722*frac,664),radius=5,fill=(109,191,212))
    return im
start=time.perf_counter()
out=OUT/'Photoelastic-disk.mp4'
p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{W}x{H}','-framerate',str(FPS),'-i','-','-c:v','libx264','-threads','2','-preset','fast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(out)],stdin=subprocess.PIPE)
for i in range(FRAMES):
    im=frame(i)
    if i in (0,36,72,108,132):im.save(OUT/f'frame-{i:03d}.png')
    p.stdin.write(im.tobytes())
p.stdin.close();assert p.wait()==0
# Re-render a clean specimen closeup at max load
im=frame(108);im.save(OUT/'Full-load.png')
center=principal(arc_stress(0,0,FMAX))[0]
report=dict(force_max_N=FMAX,arc_deg=float(np.degrees(ARC)),center_stress_difference_Pa=float(center),center_opd_m=float(center*STRESS_OPTIC*THICKNESS),peak_opd_m=float(opd.max()),lut_2nm_vs_1nm_max_linear_rgb_error=lut_error,model_seconds=model_time,render_seconds=time.perf_counter()-start,frames=FRAMES,fps=FPS,view='Ideal crossed polariscope, front normal incidence, plane stress, illustrated jaws; uncalibrated coefficient')
(OUT/'metrics.json').write_text(json.dumps(report,indent=2));print(report)

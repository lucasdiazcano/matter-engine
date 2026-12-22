from vortex_fv import *
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import subprocess,time,json
def img(q):
 a,b=q;den=a+b;op=1-np.exp(-4*den)
 # two dye concentrations with identical exposure in both methods
 color=(a[...,None]*np.array([.93,.15,.39])+b[...,None]*np.array([.08,.62,.91]))/np.maximum(den[...,None],1e-12)
 # color in linear light, soft transmission through slab; not a 3D fluid volume
 rgb=np.array([.004,.008,.017])*(1-op[...,None])+color*op[...,None]
 srgb=np.where(rgb<=.0031308,12.92*rgb,1.055*np.maximum(rgb,0)**(1/2.4)-.055)
 return Image.fromarray((np.clip(srgb,0,1)*255+.5).astype(np.uint8))
def font(n,b=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
def frame(s):
 out=Image.new('RGB',(1040,620),(5,10,20));d=ImageDraw.Draw(out)
 d.text((22,18),'VORTEX INTERACTION / TRANSPORT',font=font(22,True),fill='#e5f5ff')
 d.text((22,47),'Identical resolved velocity, viscosity and pigment diffusivity',font=font(14),fill='#a2bcdc')
 # Crop centrally from simulation domain (same fixed spatial crop both)
 for i,q in enumerate(s.states):
  p=img(q);n=p.width;r=int(.34*n);mid=n//2;p=p.crop((mid-r,mid-r,mid+r,mid+r))
  x=26+520*i;out.paste(p.resize((468,468),Image.Resampling.BICUBIC),(x,78))
  d.text((x,557),['First order / donor cell','Second order / limited flux'][i],font=font(17,True),fill=['#b3c6d7','#8bdef5'][i])
  d.text((x,580),f'Tracer variance: {q.var(axis=(-2,-1)).mean():.6f}',font=font(12),fill='#a8bed1')
 d.text((830,20),f'Model t = {s.t:.2f}',font=font(13),fill='#efca94')
 return out
if __name__=='__main__':
 start=time.monotonic()
 s=Model(n=160);dt=.01;frames=144;steps=6
 p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1040x620','-r','24','-i','-','-an','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','vortex-transport.mp4'],stdin=subprocess.PIPE)
 metrics=[]
 for i in range(frames):
  im=frame(s)
  if i%24==0 or i==frames-1:metrics.append(s.metrics());print(i,metrics[-1],flush=True)
  if i in (0,24,48,96,143):im.save(f'frame-{i:03}.png')
  p.stdin.write(im.tobytes())
  if i!=frames-1:
   for _ in range(steps):s.advance(dt)
 p.stdin.close();assert p.wait()==0
 Path('metrics.json').write_text(json.dumps({'seconds':time.monotonic()-start,'samples':metrics},indent=2))

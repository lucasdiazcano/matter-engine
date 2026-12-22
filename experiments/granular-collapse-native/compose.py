"""Comparison plate at native 24 fps; explicit 23-frame hold after t=2.5 s."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import csv, subprocess
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans'
def font(s,b=False):return ImageFont.truetype(FONT+('-Bold' if b else '')+'.ttf',s)
hist={m:list(csv.DictReader(open(f'rough-sim/{m}/history.csv'))) for m in ('low','high')}
def render(vertical):
 w,h=(720,1280) if vertical else (1280,720)
 size=500 if vertical else 540
 positions=[(110,112),(110,696)] if vertical else [(70,111),(670,111)]
 out='Granular-collapse-vertical.mp4' if vertical else 'Granular-collapse-horizontal.mp4'
 cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{w}x{h}','-framerate','24','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',out]
 with subprocess.Popen(cmd,stdin=subprocess.PIPE) as p:
  for i in range(84):
   f=min(60,i);im=Image.new('RGB',(w,h),'#101720');d=ImageDraw.Draw(im)
   d.text((30,18),'GRANULAR COLLAPSE',font=font(28,True),fill='#f2f5fb')
   d.text((30,51),f'1,525 spheres  /  same initial state  /  t = {f/24:.2f} s'+('  •  held' if i>60 else ''),font=font(17),fill='#b8c7de')
   for m,(x,y),label,color in zip(('low','high'),positions,('LOW FRICTION  μ = 0.10','HIGH FRICTION  μ = 0.60'),('#edbb7a','#91c6ef')):
    img=Image.open(f'motion-{m}/{f:03d}.ppm').resize((size,size),Image.Resampling.LANCZOS)
    im.paste(img,(x,y));d.text((x,y-30),label,font=font(20,True),fill=color)
    r=hist[m][f];d.text((x,y+size+10),f"R95 {float(r['r95'])*100:5.1f} cm   |   H99 {float(r['h99'])*100:4.1f} cm",font=font(19),fill='#e4eaf3')
   d.text((30,h-26),'R95: 95th-percentile radius  /  H99: 99th-percentile height',font=font(15),fill='#899bb1')
   p.stdin.write(im.tobytes())
  p.stdin.close()
  if p.wait()!=0:raise RuntimeError(out)
if __name__=='__main__':
 render(False);render(True)

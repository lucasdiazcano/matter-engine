"""Two independently framed native capture layouts, plus actual central slices.
At t=180 the second shot revisits prior times from a different view, explicitly labelled.
"""
import json,sys,subprocess
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
OUT=Path('output');data=json.load(open(OUT/'results.json'))
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
BOLD='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def font(size,b=False):return ImageFont.truetype(BOLD if b else FONT,size)
def fit(im,box):
 w,h=box;im.thumbnail((w,h),Image.Resampling.LANCZOS);return im
def run(layout):
 W,H=(1920,1080) if layout=='H' else (1080,1920)
 dest=OUT/'compose'/layout;dest.mkdir(parents=True,exist_ok=True)
 cols=['#85d6e1','#dcb281'];names=['symmetric','minority'];label=['EQUAL MIXTURE · mean 0','MINORITY PHASE · mean −0.45']
 for k in range(120):
  i=k if k<73 else k-47 # 0..71 for 3D then actual central sections 24..71, replay disclosed
  im=Image.new('RGB',(W,H),'#0b101b');d=ImageDraw.Draw(im)
  d.text((38,24),'MATTER ENGINE / CONSERVED PHASE FIELD',font=font(24,True),fill='#81b0c7')
  d.text((38,62),'How domains emerge from a mixture',font=font(45 if layout=='H' else 39,True),fill='#e8edf5')
  for j,name in enumerate(names):
   if layout=='H': x=34+j*944;y=135;ww=920;hh=740
   else:x=40;y=142+j*819;ww=1000;hh=724
   d.text((x+10,y),label[j],font=font(27,True),fill=cols[j])
   if k<73:
    p=OUT/'capture'/layout/f'{name}-{i:03d}.png';a=Image.open(p).convert('RGB');a=fit(a,(ww,hh-46))
    im.paste(a,(x+(ww-a.width)//2,y+37))
    s=Image.open(OUT/'mesh'/name/f'{i:03d}.png').resize((130 if layout=='H' else 148,)*2,Image.Resampling.BICUBIC)
    im.paste(s,(x+ww-s.width-18,y+hh-s.height-15))
   else:
    s=Image.open(OUT/'mesh'/name/f'{i:03d}.png').resize((590 if layout=='H' else 650,)*2,Image.Resampling.BICUBIC)
    im.paste(s,(x+(ww-s.width)//2,y+44));d.text((x+20,y+hh-30),'CENTRAL SECTION · replay',font=font(21,True),fill='#93b8d1')
   q=data[name]['stats'][i]
   d.text((x+10,y+hh+4),f"Free energy {q['energy']:.4f}  |  scale {q['length']:.2f}  |  t = {q['t']:.1f}",font=font(23 if layout=='H' else 25),fill='#d2dce3')
  d.text((38,H-61),'Phase interface at +0.20 · spherical observation crop · dimensionless model',font=font(23 if layout=='H' else 20),fill='#95a4b3')
  d.rectangle((38,H-22,W-38,H-18),fill='#243344');d.rectangle((38,H-22,38+(W-76)*(k+1)/120,H-18),fill='#8ad2e0')
  im.save(dest/f'{k:03}.png')
 subprocess.run(['ffmpeg','-v','error','-y','-framerate','24','-i',str(dest/'%03d.png'),'-c:v','libx264','-preset','fast','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',str(OUT/f'Phase-{layout}.mp4')],check=True)
 print(layout,flush=True)
if __name__=='__main__':run(sys.argv[1])

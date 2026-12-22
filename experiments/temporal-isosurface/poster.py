"""Evidence plate composed from actual matched capture pixels."""
import argparse,json
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
def main():
 p=argparse.ArgumentParser();p.add_argument('proof',type=Path);a=p.parse_args();d=a.proof
 W,H=1600,1040;im=Image.new('RGB',(W,H),(10,17,27));dr=ImageDraw.Draw(im)
 def font(n,b=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
 def tx(x,y,text,n=24,fill=(223,238,246),bold=False):dr.text((x,y),text,font=font(n,bold),fill=fill)
 tx(48,30,'MATTER ENGINE / OPTICAL RECONSTRUCTION',29,(124,196,221),True)
 tx(48,78,'Same computed wave. Different renderer.',42,bold=True)
 tx(48,140,'96³ Barkley field · identical camera, time, viewport and lighting · software WebGL2, not hardware GPU FPS',22,(142,173,194))
 names=['bench-barkley96-ray-960x540.png','bench-barkley96-flying-960x540.png'];medians=[]
 labels=['UNIFORM RAY / 192 SAMPLES','INDEXED FLYING EDGES']
 for i,(f,label) in enumerate(zip(names,labels)):
  x=48+i*768;y=200
  tx(x,y-2,label,25,(157,207,227),True)
  src=Image.open(d/f).convert('RGB')
  im.paste(src.resize((720,405),Image.Resampling.LANCZOS),(x,y+42))
  # Display exact nearest magnification, no retouching.
  crop=src.crop((471,65,591,185)).resize((204,204),Image.Resampling.NEAREST)
  im.paste(crop,(x+496,y+470))
  dr.rectangle((x+496,y+470,x+699,y+673),outline=(78,130,154),width=2)
  tx(x+495,y+680,'SAME EDGE ×1.7',17,(133,173,195))
  bench=json.loads((d/'benchmark-metrics.json').read_text())['res']
  rec=next(r for r in bench if r['name']=='barkley96' and r['w']==960 and r['h']==540 and r['mode']==('ray' if i==0 else 'flying'))
  med=np.median(rec['timings']);medians.append(float(med))
  tx(x,y+466,f'{med:,.0f} ms',48,bold=True)
  tx(x,y+531,'median draw + full readback',20,(155,184,200))
  tx(x,y+563,('1 proxy triangle; ray loop' if i==0 else f"{rec['triangles']:,} surface triangles; 1 draw"),19,(155,184,200))
  tx(x,y+605,('Adaptive volume is not shown here.' if i==0 else 'No per-pixel ray traversal.'),20,(155,184,200))
 dr.line((48,928,1552,928),fill=(54,81,103),width=1)
 iou=next(r['iou'] for r in json.loads((d/'image-comparison.json').read_text())['comparisons'] if r['res']=='960x540' and r['n']==96 and r['mode']=='ray')
 tx(48,949,f'{medians[0]/medians[1]:.1f}× lower measured software draw/readback time · {100*iou:.2f}% foreground-mask overlap',25,(223,238,246),True)
 tx(48,988,'Transport and topology updates excluded. Same solved scalar, different interpolation; no deployment yet.',19,(142,173,194))
 im.save(d/'raster-comparison.jpg',quality=94)
if __name__=='__main__':main()

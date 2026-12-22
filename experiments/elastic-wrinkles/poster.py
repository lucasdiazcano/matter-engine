"""Assemble actual Cycles proof rasters and computed growth curves."""
import argparse
import json
import math
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
F='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def text(d,xy,s,size,color,anchor='la',bold=False):
    d.text(xy,s,font=ImageFont.truetype(FB if bold else F,size),fill=color,anchor=anchor)

def run(root,out):
    bg=(6,11,18);ink=(230,238,248);muted=(148,170,194);gold=(225,187,129);cyan=(101,186,239)
    im=Image.new('RGB',(1600,1050),bg);d=ImageDraw.Draw(im)
    text(d,(64,48),'ELASTIC INSTABILITY',48,ink,bold=True)
    text(d,(64,111),'A compressed film selects its own wrinkle wavelength',26,muted)
    source=Image.open(root/'cycles-hero/H-095.png').convert('RGB')
    control=Image.open(root/'cycles-control/H-095.png').convert('RGB')
    crops=[control.crop((30,100,470,440)),source.crop((75,210,940,885)),
           source.crop((980,210,1845,885))]
    cols=[(64,'BELOW THRESHOLD','Nₓ = Nᵧ = 1.7',muted),
          (560,'ONE SUPERCRITICAL AXIS','Nₓ = 2.5, Nᵧ = 0.9',cyan),
          (1056,'TWO SUPERCRITICAL AXES','Nₓ = Nᵧ = 2.5',gold)]
    metrics=json.loads((root/'metrics.json').read_text())
    for (x,title,subtitle,c),tile,key in zip(cols,crops,['subcritical','uniaxial','biaxial']):
        tile.thumbnail((440,315),Image.Resampling.LANCZOS)
        im.paste(tile,(x+(440-tile.width)//2,162+(315-tile.height)//2))
        text(d,(x,500),title,25,ink,bold=True)
        text(d,(x,544),subtitle,24,c)
        amplitude=metrics[key]['snapshots'][-1]['rms']
        text(d,(x,582),f'Final RMS height  {amplitude:.4g}',21,muted)
    # Exact logarithmic graph: values from solver samples, no smoothing.
    x0,y0,x1,y1=120,680,1480,948
    for e in [-5,-4,-3,-2,-1,0]:
        y=y1-(e+5)/5*(y1-y0)
        d.line((x0,y,x1,y),fill=(40,56,75),width=1)
        text(d,(x0-12,y),f'10^{e}',17,muted,'rm')
    for t in [0,5,10,15,19]:
        x=x0+(x1-x0)*t/19
        d.line((x,y0,x,y1),fill=(27,39,55),width=1)
        text(d,(x,y1+15),str(t),17,muted,'ma')
    for key,c in [('subcritical',muted),('uniaxial',cyan),('biaxial',gold)]:
        points=[]
        for s in metrics[key]['snapshots']:
            x=x0+(x1-x0)*s['t']/19
            value=math.log10(s['rms'])
            y=y1-(value+5)/5*(y1-y0)
            points.append((round(x),round(y)))
        d.line(points,fill=c,width=4)
    text(d,(64,635),'MODEL HEIGHT RMS  ·  logarithmic',21,ink,bold=True)
    text(d,((x0+x1)//2,y1+43),'Time (model units)',17,muted,'ma')
    text(d,(64,1020),'N critical = 2 · shared initial seed · periodic plate-on-foundation model · native Cycles stills',21,muted)
    im.save(out)

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('root',type=Path);p.add_argument('out',type=Path);a=p.parse_args();run(a.root,a.out)

"""Compose native H/V captures with actual temperature/phase sections."""
import sys,json,subprocess
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
OUT=Path('output')
data=json.load(open(OUT/'results.json'))
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';BOLD='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def font(s,b=False):return ImageFont.truetype(BOLD if b else FONT,s)
def run(layout):
    W,H=(1920,1080) if layout=='H' else (1080,1920)
    dest=OUT/'compose'/layout;dest.mkdir(parents=True,exist_ok=True)
    names=['uniform','asymmetric'];labels=['01 / Uniform wall heating','02 / Localized wall heating'];colors=['#badef5','#ffb774']
    for k in range(144):
        i=k%72;im=Image.new('RGB',(W,H),'#080d17');d=ImageDraw.Draw(im)
        d.text((42,26),'MATTER ENGINE   /   THERMAL TRANSPORT',font=font(24,True),fill='#83a8c1')
        d.text((42,64),'Sculpted by heat',font=font(55,True),fill='#e8f3ff')
        d.text((44,128),'Latent heat drives each front · independent time scales' if k<72 else 'Central thermal sections / replay of the same simulation',font=font(27),fill='#9cb5c9')
        for j,name in enumerate(names):
            x,y,ww,hh=(36+j*942,193,906,710) if layout=='H' else (40,194+j*803,1000,688)
            d.text((x+10,y),labels[j],font=font(30,True),fill=colors[j])
            if k<72:
                a=Image.open(OUT/'capture'/layout/f'{name}-{i:03d}.png').convert('RGB')
                a.thumbnail((ww,hh-46),Image.Resampling.LANCZOS)
                im.paste(a,(x+(ww-a.width)//2,y+44))
                s=Image.open(OUT/'mesh'/name/f'{i:03d}.png').resize((176 if layout=='H' else 170,)*2,Image.Resampling.LANCZOS)
                px=x+ww-s.width-10;py=y+hh-s.height-4
                d.rectangle((px-2,py-2,px+s.width+2,py+s.height+2),fill='#526674');im.paste(s,(px,py))
                d.text((px,py-27),'CENTRAL SLICE',font=font(17,True),fill='#c1d5df')
            else:
                s=Image.open(OUT/'mesh'/name/f'{i:03d}.png').resize((596 if layout=='H' else 594,)*2,Image.Resampling.LANCZOS)
                im.paste(s,(x+(ww-s.width)//2,y+45))
            q=data[name]['stats'][i];py=y+hh+4
            pct=100*q["melt"];pct_text=f"{pct:.4f}" if 99.9<pct<100 else f"{pct:5.1f}"
            d.text((x+10,py),f"{pct_text}% liquid     t = {q['t']:.3f}",font=font(30,True),fill='#e3eaf4')
            d.text((x+10,py+42),f"Latent energy {q['latent']:.3f}    Sensible energy {q['sensible']:.3f}",font=font(22),fill='#a2b9cd')
        by=H-82
        for m,(color,label) in enumerate([('#bee3f6','Ice'),('#1e567b','Melt at 0'),('#ffae4b','Warmer melt')]):
            x=42+m*(248 if layout=='V' else 275)
            d.rounded_rectangle((x,by,x+26,by+26),radius=4,fill=color);d.text((x+38,by-2),label,font=font(22),fill='#d7e3ef')
        d.text((42,H-39),'Dimensionless conduction model · fixed vessel · no fluid flow',font=font(21),fill='#8c9caf')
        im.save(dest/f'{k:03}.png')
    subprocess.run(['ffmpeg','-v','error','-y','-framerate','24','-i',str(dest/'%03d.png'),'-c:v','libx264','-threads','3','-preset','fast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(OUT/f'Thermal-{layout}.mp4')],check=True)
if __name__=='__main__':run(sys.argv[1])

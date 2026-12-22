"""Presentation of measured growth, never generates new shape states.
48 native states followed by explicit 1.5 s endpoint inspection hold."""
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import subprocess
font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def f(n,b=False):return ImageFont.truetype(bold if b else font,n)
modes=[('plate0','BRANCHING PLATE','μ = 0.005'),('plate1','FACETED PLATE','μ = 0.010'),('col','HOLLOW COLUMN','Different growth regime')]
for lay,w,h in [('H',1280,720),('V',720,1280)]:
    root=Path('comp-'+lay);root.mkdir()
    for i in range(84):
        ii=min(i,47)
        canvas=Image.new('RGB',(w,h),(9,15,25));d=ImageDraw.Draw(canvas)
        d.text((32,25),'MATTER ENGINE   /   CRYSTAL LAB',font=f(18,True),fill=(110,189,219))
        d.text((32,53),'How ice structures emerge',font=f(39 if lay=='H' else 36,True),fill=(239,246,253))
        if lay=='H':
            for k,(code,name,desc) in enumerate(modes):
                x=28+415*k;y=135
                im=Image.open(f'frames-{code}/{ii:03}.ppm').resize((395,395),Image.Resampling.LANCZOS)
                canvas.paste(im,(x,y))
                d.text((x+10,y+410),name,font=f(20,True),fill=(233,240,247))
                d.text((x+10,y+438),desc,font=f(19),fill=(135,172,194))
            d.text((32,631),'The two plates reach the same radius. Only surface-layer melting differs.',font=f(20),fill=(202,218,230))
            d.text((32,666),'Normalized simulated growth time • no pre-drawn crystal shapes',font=f(16),fill=(141,166,186))
        else:
            for k,(code,name,desc) in enumerate(modes):
                x=30;y=120+358*k
                im=Image.open(f'frames-{code}/{ii:03}.ppm').resize((340,340),Image.Resampling.LANCZOS)
                canvas.paste(im,(x,y))
                d.text((391,y+118),name,font=f(19,True),fill=(233,240,247))
                d.text((391,y+153),desc,font=f(17),fill=(135,172,194))
                if k<2:d.text((391,y+188),'Matched radius',font=f(15),fill=(173,193,207))
            d.text((32,1210),'Normalized simulation time • actual solved geometry',font=f(17),fill=(151,174,194))
        canvas.save(root/f'{i:03}.png')
    subprocess.run(['ffmpeg','-v','error','-framerate','24','-i',f'{root}/%03d.png','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart','-threads','2',f'Crystal-Growth-{lay}.mp4'],check=True)
    # actual rendered endpoint made into standalone evidence image
    canvas.save(f'Crystal-Growth-{lay}-proof.png')

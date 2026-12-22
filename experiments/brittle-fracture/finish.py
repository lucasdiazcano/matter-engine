"""Editorial lab overlays. Native canvases are not resized or frame-interpolated."""
from pathlib import Path
import json,argparse,subprocess
from PIL import Image,ImageDraw,ImageFont
import numpy as np
FONTS=Path('/usr/share/fonts/truetype/dejavu')
def font(size,bold=False):
    return ImageFont.truetype(str(FONTS/('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf')),size)
WHITE=(238,245,252);GOLD=(233,196,137);MUTED=(139,162,180);ACC=(126,220,250)
def type_(d,xy,s,size,fill=WHITE,bold=False):
    d.text(xy,s,font=font(size,bold),fill=fill)
def layout(path,k,meta,fmt):
    im=Image.open(path).convert('RGB');w,h=im.size;d=ImageDraw.Draw(im)
    f=meta[k];n=len(meta);t=f['time'];b=f['broken']
    if fmt=='H':
        type_(d,(92,58),'MATTER ENGINE  /  MATERIAL LAB',22,GOLD,True)
        type_(d,(90,100),'When a crack releases stress',57,WHITE,True)
        type_(d,(91,174),'One simulated specimen. Two ways to illuminate it.',29,MUTED)
        type_(d,(96,338),'01   REFLECTED LIGHT',22,GOLD,True)
        type_(d,(806,228),'02   CROSSED CIRCULAR POLARIZERS',22,ACC,True)
        type_(d,(807,257),'Stress changes transmitted colour',20,MUTED)
        d.line((94,862,1825,862),fill=(37,57,70),width=2)
        d.line((94,862,94+int(1730*k/(n-1)),862),fill=ACC,width=4)
        type_(d,(94,900),f'Model time  {t:06.2f}     /     New failed bonds  {b:03d}',32,WHITE,True)
        phrase=('No load: crossed polarizers extinguish the light.' if t==0 else 'Tension builds from the unloaded state.' if t<20 else 'Stress concentrates at the seeded notch.' if b==0 else 'First bonds break at the notch tip.' if b<20 else 'Crack growth redistributes the stress field.' if b<80 else 'The crack branches; stress redistributes around the tips.')
        type_(d,(95,953),phrase,26,MUTED)
        type_(d,(1310,1017),'Reduced lattice · illustrative optical scale',19,MUTED)
    else:
        type_(d,(74,65),'MATTER ENGINE / MATERIAL LAB',23,GOLD,True)
        type_(d,(72,110),'When a crack',58,WHITE,True)
        type_(d,(72,182),'releases stress',58,WHITE,True)
        type_(d,(74,270),'One simulated specimen. Two optical views.',27,MUTED)
        type_(d,(75,335),'01   CROSSED CIRCULAR POLARIZERS',24,ACC,True)
        type_(d,(75,898),'Stress changes transmitted colour.',28,MUTED)
        type_(d,(75,1054),'02   REFLECTED LIGHT',24,GOLD,True)
        d.line((74,1695,1006,1695),fill=(37,57,70),width=2)
        d.line((74,1695,74+int(932*k/(n-1)),1695),fill=ACC,width=4)
        type_(d,(74,1720),f'Model time  {t:06.2f}',30,WHITE,True)
        type_(d,(74,1766),f'New failed bonds  {b:03d}',30,WHITE,True)
        phrase=('Unloaded: crossed polarizers block light.' if t==0 else 'Tension builds from zero.' if t<20 else 'Stress concentrates at the notch.' if b==0 else 'First bonds break near the notch tip.' if b<20 else 'Crack growth redistributes stress.' if b<80 else 'Stress redistributes as the crack branches.')
        type_(d,(74,1820),phrase,25,MUTED)
        type_(d,(74,1865),'Reduced lattice · illustrative optical scale',23,MUTED)
    return im
def crop_plate(im):
    arr=np.array(im.convert('RGB'));mask=np.abs(arr.astype(int)-arr[0,0].astype(int)).max(2)>3
    yy,xx=np.where(mask);return im.crop((max(0,xx.min()-10),max(0,yy.min()-10),min(im.width,xx.max()+11),min(im.height,yy.max()+11)))
def poster(native,out):
    im=Image.new('RGB',(1800,1320),(5,9,15));d=ImageDraw.Draw(im)
    type_(d,(65,50),'MATTER ENGINE / FRACTURE',25,GOLD,True)
    type_(d,(64,95),'Stress before and after a crack',55,WHITE,True)
    type_(d,(66,169),'Simulated circular polariscope · identical colour scale and geometry convention',26,MUTED)
    for key,x,y,title,desc in [('notch',65,240,'01 / BEFORE FAILURE','Stress concentrates at an existing notch.'),('propagation',930,240,'02 / PROPAGATION','New bonds fail; stress shifts with the tip.'),('low',65,750,'03 / LOWER OPENING','No additional failed bonds.'),('high',930,750,'04 / HIGHER OPENING','194 additional failed bonds; still connected.')]:
        type_(d,(x,y),title,25,ACC,True)
        art=Image.open(native/(key+'.png')).crop((145,105,1455,795))
        art.thumbnail((805,412),Image.Resampling.LANCZOS)
        im.paste(art,(x+(805-art.width)//2,y+53))
        type_(d,(x,y+479),desc,24,MUTED)
    im.save(out)
def main():
    p=argparse.ArgumentParser();p.add_argument('native',type=Path);p.add_argument('meta',type=Path);p.add_argument('out',type=Path);a=p.parse_args()
    meta=json.loads(a.meta.read_text())['frames'];a.out.mkdir(parents=True,exist_ok=True)
    for fmt in ('H','V'):
        target=a.out/f'frames-{fmt}';target.mkdir(exist_ok=True)
        for k in range(len(meta)):
            im=layout(a.native/fmt/f'{k:03d}.png',k,meta,fmt);im.save(target/f'{k:03d}.png',compress_level=2)
        video=a.out/f'Fracture-{fmt}.mp4'
        subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-framerate','24','-i',str(target/'%03d.png'),'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-color_range','tv','-movflags','+faststart',str(video)],check=True)
    poster(a.native,a.out/'Fracture-Comparison.png')
if __name__=='__main__':main()

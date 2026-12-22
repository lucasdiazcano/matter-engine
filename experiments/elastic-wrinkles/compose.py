"""Label native browser renders, encode two 4s comparison clips and decode QA."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import numpy as np
from PIL import Image,ImageDraw,ImageFont

FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
BOLD='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def text(draw,xy,s,size,color,anchor='la',bold=False):
    draw.text(xy,s,font=ImageFont.truetype(BOLD if bold else FONT,size),
              fill=color,anchor=anchor)
def overlay(im,layout,i):
    d=ImageDraw.Draw(im);w,h=im.size
    ink=(232,239,251);muted=(153,171,194);gold=(225,193,143)
    if layout=='H':
        text(d,(104,70),"ELASTIC INSTABILITY",44,ink,bold=True)
        text(d,(104,127),"Identical starting surface · different compression",27,muted)
        text(d,(w*.265,830),"ONE AXIS ABOVE THRESHOLD",30,ink,'ma',True)
        text(d,(w*.265,878),"Parallel wrinkles",25,muted,'ma')
        text(d,(w*.735,830),"TWO AXES ABOVE THRESHOLD",30,ink,'ma',True)
        text(d,(w*.735,878),"Labyrinthine wrinkles",25,muted,'ma')
        text(d,(104,h-79),"MATTER ENGINE  /  reduced elastic plate model",24,gold)
        text(d,(w-104,h-79),f"MODEL TIME  {i*.2:04.1f}",24,muted,'ra')
    else:
        text(d,(66,62),"ELASTIC INSTABILITY",42,ink,bold=True)
        text(d,(66,120),"Identical surface, different compression",25,muted)
        text(d,(w*.5,872),"ONE AXIS ABOVE THRESHOLD",31,ink,'ma',True)
        text(d,(w*.5,917),"Parallel wrinkles",25,muted,'ma')
        text(d,(w*.5,1700),"TWO AXES ABOVE THRESHOLD",31,ink,'ma',True)
        text(d,(w*.5,1744),"Labyrinthine wrinkles",25,muted,'ma')
        text(d,(66,h-94),"MATTER ENGINE    ·    reduced plate model",22,gold)
        text(d,(66,h-57),f"MODEL TIME  {i*.2:04.1f}",22,muted)
    return im

def run(root,out):
    out.mkdir(parents=True,exist_ok=True);results={}
    for l,w,h in [('H',1920,1080),('V',1080,1920)]:
        dest=out/f'Elastic-Wrinkles-{l}.mp4'
        cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}',
             '-r','24','-i','-','-an','-c:v','libx264','-threads','3','-preset','medium','-crf','17',
             '-pix_fmt','yuv420p','-movflags','+faststart',str(dest)]
        p=subprocess.Popen(cmd,stdin=subprocess.PIPE);src_hashes=[];adjacent=[];prior=None;proof={}
        try:
            for i in range(96):
                im=Image.open(root/f'{l}-{i:03}.png').convert('RGB')
                if im.size!=(w,h):raise ValueError('non-native size')
                rgb=np.asarray(im);src_hashes.append(hashlib.sha256(rgb).hexdigest())
                if prior is not None:
                    mask=(np.max(rgb,axis=2)>25)|(np.max(prior,axis=2)>25)
                    adjacent.append(float(np.mean(np.abs(rgb[mask].astype(np.int16)-prior[mask]))))
                prior=rgb.copy()
                labeled=overlay(im.copy(),l,i);buf=np.asarray(labeled)
                if i in [0,16,32,48,64,80,95]:
                    proof[i]=buf.copy()
                    labeled.save(out/f'{l}-still-{i:03}.png')
                p.stdin.write(buf.tobytes())
            p.stdin.close()
            if p.wait():raise RuntimeError('encode failed')
        finally:
            if p.poll() is None:p.kill();p.wait()
        # Decode complete stream, compare real delivered frame rasters, not merely metadata.
        proc=subprocess.Popen(['ffmpeg','-v','error','-i',str(dest),'-pix_fmt','rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE)
        decoded=[];errors=[];thumbs=[]
        try:
            n=0
            while True:
                b=proc.stdout.read(w*h*3)
                if not b:break
                if len(b)!=w*h*3:raise RuntimeError('truncated decoded frame')
                decoded.append(hashlib.sha256(b).hexdigest())
                if n in proof:
                    a=np.frombuffer(b,np.uint8).reshape(h,w,3)
                    errors.append(float(np.mean(np.abs(a.astype(np.int16)-proof[n]))))
                    image=Image.fromarray(a);image.thumbnail((440,440));thumbs.append(image)
                n+=1
            if proc.wait():raise RuntimeError('decode failed')
        finally:
            if proc.poll() is None:proc.kill();proc.wait()
        if len(src_hashes)!=96 or len(set(src_hashes))!=96 or len(decoded)!=96 or len(set(decoded))!=96:
            raise RuntimeError('unexpected repeated or dropped frames')
        tw,th=thumbs[0].size;cols=4
        sheet=Image.new('RGB',(tw*cols,th*2),(4,8,15))
        for j,thumb in enumerate(thumbs):sheet.paste(thumb,((j%cols)*tw,(j//cols)*th))
        sheet.save(out/f'{l}-decoded-contact.jpg',quality=92)
        meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries',
           'stream=codec_name,width,height,avg_frame_rate,nb_frames,duration','-of','json',str(dest)]))['streams'][0]
        assert meta['avg_frame_rate']=='24/1' and int(meta['nb_frames'])==96 and float(meta['duration'])==4.
        results[l]={'native_frames':len(src_hashes),'native_unique':len(set(src_hashes)),
                    'decoded_frames':len(decoded),'decoded_unique':len(set(decoded)),
                    'min_adjacent_material_mae':min(adjacent),'max_reference_rgb_mae':max(errors),
                    'stream':meta,'sha256':hashlib.sha256(dest.read_bytes()).hexdigest(),'bytes':dest.stat().st_size}
    (out/'video-metrics.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('frames',type=Path);p.add_argument('out',type=Path);a=p.parse_args();run(a.frames,a.out)

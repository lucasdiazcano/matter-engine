"""Compose native material panels and measured concentration profiles; verify decoded output."""
import argparse,json,math,hashlib,subprocess
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import numpy as np
BG='#080f19';TEXT='#e8f3fb';MUTED='#96aabd';CYAN='#81e3ee';GOLD='#e4ad71';PANEL='#142331'
def font(n,bold=False):
    return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf',n)
def label(d,pos,text,size=25,color=TEXT,bold=False):d.text(pos,text,fill=color,font=font(size,bold))
def graph(d,rect,profile,bc):
    x,y,w,h=rect
    d.rounded_rectangle((x,y,x+w,y+h),radius=17,fill=PANEL)
    label(d,(x+15,y+8),'SOLVENT THROUGH THICKNESS',18,MUTED,True)
    left=x+32;right=x+w-26;top=y+42;bottom=y+h-32
    d.line((left,bottom,right,bottom),fill='#75889b',width=1)
    d.line((left,top,left,bottom),fill='#75889b',width=1)
    for frac in (0,.5,1):
        xx=left+(right-left)*frac;d.line((xx,top,xx,bottom),fill='#314252',width=1)
    v=np.array(profile,dtype=float)
    # Explicit imposed boundary values and numerical cell averages.
    zs=np.r_[0,(np.arange(len(v))+.5)/len(v),1.]
    cs=np.r_[1 if bc=='both' else v[0],v,1]
    d.line([(left+z*(right-left),bottom-c*(bottom-top)) for z,c in zip(zs,cs)],fill=CYAN,width=4)
    label(d,(left-4,bottom+6),'bottom',16,MUTED);label(d,(right-28,bottom+6),'top',16,MUTED)
    label(d,(x+7,top-10),'1',14,MUTED);label(d,(x+7,bottom-9),'0',14,MUTED)
def stats(d,xy,case,frame):
    x,y=xy
    label(d,(x,y),f'{abs(case["tip_angle"][frame])*180/math.pi:5.1f}°',42,CYAN,True)
    label(d,(x,y+49),'end-to-end tangent rotation',21,MUTED)
    label(d,(x,y+84),f'{100*case["mean"][frame]:5.1f}% mean uptake',27)
    label(d,(x,y+122),f'{(case["stretch"][frame]-1)*100:4.1f}% neutral stretch',23,MUTED)
def compose(data,source,out):
    out.mkdir(parents=True,exist_ok=True)
    for layout in ('wide','portrait'):
        folder=out/layout;folder.mkdir(exist_ok=True)
        w,h=(1920,1080) if layout=='wide' else (1080,1920)
        for i,tau in enumerate(data['times']):
            frame=Image.new('RGB',(w,h),BG);d=ImageDraw.Draw(frame)
            label(d,(48,27),'MATTER ENGINE  /  DIFFUSION–DEFORMATION LAB',24,MUTED,True)
            label(d,(48,62),'When solvent bends a gel',46,TEXT,True)
            a,b=data['cases']['one'],data['cases']['both']
            im0=Image.open(source/layout/'one'/f'{i:03d}.png').convert('RGB')
            im1=Image.open(source/layout/'both'/f'{i:03d}.png').convert('RGB')
            assert im0.size==im1.size==((900,650) if layout=='wide' else (960,620))
            if layout=='wide':
                label(d,(36,113),'ONE WET FACE',25,CYAN,True);label(d,(984,113),'BOTH FACES WET',25,GOLD,True)
                frame.paste(im0,(36,145));frame.paste(im1,(984,145))
                graph(d,(42,818,410,204),a['states'][i],'one');stats(d,(480,826),a,i)
                graph(d,(990,818,410,204),b['states'][i],'both');stats(d,(1428,826),b,i)
                label(d,(42,1040),f'Fourier clock τ = D t / h² = {tau:.4f}   ·   same material, boundary changes   ·   front face false-colour: dry amber → wet cyan',21,MUTED)
            else:
                label(d,(60,150),'ONE WET FACE',30,CYAN,True);frame.paste(im0,(60,195))
                stats(d,(60,832),a,i);graph(d,(545,830,475,177),a['states'][i],'one')
                label(d,(60,1020),'BOTH FACES WET',30,GOLD,True);frame.paste(im1,(60,1065))
                stats(d,(60,1698),b,i);graph(d,(545,1698,475,177),b['states'][i],'both')
                label(d,(60,1878),f'τ = D t / h² = {tau:.4f}  ·  amber dry / cyan wet (false colour)',19,MUTED)
            frame.save(folder/f'{i:03d}.png',compress_level=3)
        video=out/f'gel-swelling-{layout}.mp4'
        subprocess.run(['ffmpeg','-v','error','-y','-framerate','24','-i',str(folder/'%03d.png'),'-frames:v','144','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',str(video)],check=True)

def verify(data,source,out):
    reports=[]
    for layout in ('wide','portrait'):
        video=out/f'gel-swelling-{layout}.mp4';w,h=(1920,1080) if layout=='wide' else (1080,1920)
        stream=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_streams','-of','json',str(video)]))['streams'][0]
        assert (stream['width'],stream['height'],stream['nb_frames'],stream['avg_frame_rate'])==(w,h,'144','24/1')
        times=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_frames','-show_entries','frame=best_effort_timestamp_time','-of','json',str(video)]))['frames']
        assert all(abs(float(x['best_effort_timestamp_time'])-i/24)<1e-6 for i,x in enumerate(times)) and len(times)==144
        pipe=subprocess.Popen(['ffmpeg','-v','error','-i',str(video),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
        full=set();panes={'one':set(),'both':set()};native={'one':set(),'both':set()};maes=[];peaks={}
        positions=((36,145,900,650),(984,145,900,650)) if layout=='wide' else ((60,195,960,620),(60,1065,960,620))
        for i in range(144):
            b=pipe.stdout.read(w*h*3);assert len(b)==w*h*3;full.add(hashlib.sha256(b).hexdigest())
            frame=Image.frombytes('RGB',(w,h),b)
            for mode,box in zip(('one','both'),positions):
                x,y,pw,ph=box;decoded=np.asarray(frame.crop((x,y,x+pw,y+ph)),dtype=np.uint8)
                im=np.asarray(Image.open(source/layout/mode/f'{i:03d}.png').convert('RGB'))
                panes[mode].add(hashlib.sha256(decoded.tobytes()).hexdigest())
                native[mode].add(hashlib.sha256(im.tobytes()).hexdigest())
                if i in (0,24,47,72,100,143):
                    maes.append(float(abs(decoded.astype(np.int16)-im.astype(np.int16)).mean()))
                    peaks[f'{mode}_{i}']=float(decoded.mean())
            if i in (0,24,47,72,100,143):
                frame.thumbnail((960,960));frame.save(out/f'decoded-{layout}-{i:03d}.jpg',quality=93)
        assert pipe.stdout.read(1)==b'' and pipe.wait()==0 and len(full)==144
        # A uniformly wet control physically stops moving; count duplicates
        # transparently rather than invent movement to make pixels unique.
        reports.append(dict(layout=layout,decoded_full_frames=len(full),native_material_unique={k:len(v) for k,v in native.items()},
             decoded_material_unique={k:len(v) for k,v in panes.items()},sampled_rgb_mae_max=max(maes),decoded_sample_means=peaks,
             sha256=hashlib.sha256(video.read_bytes()).hexdigest(),bytes=video.stat().st_size))
    (out/'video-validation.json').write_text(json.dumps(reports,indent=2)+'\n');print(json.dumps(reports,indent=2))
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('data',type=Path);p.add_argument('native',type=Path);p.add_argument('out',type=Path);p.add_argument('--verify-only',action='store_true');a=p.parse_args()
    data=json.loads((a.data/'states.json').read_text())
    if not a.verify_only:compose(data,a.native,a.out)
    verify(data,a.native,a.out)

"""Evidence cut with actual native frames; no interpolation or fake motion."""
import json,subprocess,sys,hashlib,statistics
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
data=json.loads(Path(sys.argv[1]).read_text());out=Path(sys.argv[2])
frames=len(data['clock_s']);fps=24
colors={'subcritical':'#83bfe9','supercritical':'#edb46d'}
fonts={}
def font(n,b=False):
    if (n,b) not in fonts:fonts[n,b]=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
    return fonts[n,b]
def text(d,xy,s,n,c='#d0dce6',b=False):d.text(xy,s,font=font(n,b),fill=c)
def graph(d,xy,size,i):
    x,y=xy;w,h=size
    d.rounded_rectangle((x,y,x+w,y+h),radius=12,fill='#101c29',outline='#384c62',width=1)
    left=x+74;right=x+w-24;top=y+42;bottom=y+h-32
    peak=max(max(data['systems'][m]['rms_um']) for m in colors);lim=100.
    if peak>lim:lim=math.ceil(peak/20)*20
    for val in (0,50,100):
        if val>lim:continue
        yy=bottom-(bottom-top)*val/lim;d.line((left,yy,right,yy),fill='#304255',width=1);text(d,(x+10,yy-10),str(val),15,'#849bb0')
    text(d,(x+15,y+8),'RMS SURFACE HEIGHT (µm)',18,'#c2dae9',True)
    for m,c in colors.items():
        q=data['systems'][m]['rms_um'];ts=data['clock_s']
        pts=[(left+(right-left)*ts[k]/ts[-1],bottom-(bottom-top)*q[k]/lim) for k in range(i+1)]
        if len(pts)>1:d.line(pts,fill=c,width=3)
        d.ellipse((pts[-1][0]-4,pts[-1][1]-4,pts[-1][0]+4,pts[-1][1]+4),fill=c)
    xp=left+(right-left)*data['clock_s'][i]/data['clock_s'][-1]
    d.line((xp,top,xp,bottom),fill='#78919f',width=1)
    text(d,(left,bottom+5),'0 s',15,'#849bb0');text(d,(right-55,bottom+5),f'{data["clock_s"][-1]:.2f}s',15,'#849bb0')
import math
summary={}
for layout in ('H','V'):
    H,V=layout=='H',layout=='V'; W,HH=(1920,1080) if H else (1080,1920)
    x1,y1=(64,224) if H else (60,200);x2,y2=(1016,224) if H else (60,938)
    movie=out/f'Faraday-{layout}.mp4'
    p=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{HH}','-r','24','-i','-','-c:v','libx264','-threads','3','-preset','fast','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',str(movie)],stdin=subprocess.PIPE)
    native_hashes={m:set() for m in colors}
    for i in range(frames):
        b=Image.new('RGB',(W,HH),'#080f19');d=ImageDraw.Draw(b)
        text(d,(64 if H else 60,35),'MATTER ENGINE / EXPERIMENT',20,'#78c3d1',True)
        text(d,(64 if H else 60,72),'WHEN VIBRATION MAKES WAVES',47 if H else 37,'#eff6ff',True)
        text(d,(64 if H else 60,134),f'Faraday instability · {data["drive_hz"]:.2f} Hz drive · selected wavelength {data["target_wavelength_mm"]:.2f} mm',24 if H else 20)
        stage='PHASE-LOCKED TIME-LAPSE' if i<data['strobe_frames'] else '10× SLOW MOTION'
        if H:text(d,(1350,42),stage,20,'#c7dceb',True)
        else:text(d,(720,38),stage,15,'#91b8ca',True)
        for m,(x,y) in zip(colors,[(x1,y1),(x2,y2)]):
            src=Image.open(out/f'{layout}-{m}-{i:03}.png').convert('RGB')
            assert src.size==((840,640) if H else (960,640))
            native_hashes[m].add(hashlib.sha256(src.tobytes()).hexdigest())
            b.paste(src,(x,y));d.rectangle((x-1,y-1,x+src.width,y+src.height),outline='#354d62',width=1)
            tag='BELOW THRESHOLD' if m=='subcritical' else 'ABOVE THRESHOLD'
            a=data['metrics'][m]['acceleration_m_s2'];q=data['systems'][m]['rms_um'][i]
            text(d,(x,y-40),f'{tag}   {a:.2f} m/s²',25,colors[m],True)
            text(d,(x+17,y+172),'Bottom irradiance',16,'#c0d8e5')
            text(d,(x+17,y+192),'0.80 — 1.08 (relative)',14,'#92afc4')
            # Numeric current height, outside tank region.
            text(d,(x+19,y+588),f'{q:5.1f} µm RMS',25,colors[m],True)
        t=data['clock_s'][i]
        if H:
            graph(d,(64,891),(1210,162),i)
            text(d,(1320,906),f'{t:.3f} s physical time',27,'#f0f5fb',True)
            text(d,(1320,947),'Same initial perturbation and optics',20,'#8fafc2')
            text(d,(1320,984),'Reduced linear model · no CFD claim',19,'#8fafc2')
        else:
            graph(d,(60,1618),(960,198),i)
            text(d,(60,1840),f'{t:.3f} s physical time    ·    reduced linear model',20,'#c0d8e5')
        p.stdin.write(b.tobytes())
    p.stdin.close()
    if p.wait():raise RuntimeError('encode failed')
    f=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-threads','2','-i',str(movie),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    hashes=set();picks=[];mae=[];separate={m:set() for m in colors}
    select={0,frames//6,data['strobe_frames']-1,data['strobe_frames']+8,frames-16,frames-1}
    for i in range(frames):
        buf=f.stdout.read(W*HH*3)
        if len(buf)!=W*HH*3:raise RuntimeError('decode truncated')
        hashes.add(hashlib.sha256(buf).hexdigest());rgb=np.frombuffer(buf,np.uint8).reshape(HH,W,3)
        for m,(x,y) in zip(colors,[(x1,y1),(x2,y2)]):
            sw=840 if H else 960; crop=rgb[y:y+640,x:x+sw]
            separate[m].add(hashlib.sha256(crop.tobytes()).hexdigest())
            # Actual decoded source comparison over tank's central ROI, excluding
            # labels/inset and no comparison against a synthetic target.
            if i in select:
                a=np.asarray(Image.open(out/f'{layout}-{m}-{i:03}.png').convert('RGB'))
                ref=a[220:560,150:sw-130].astype(float)
                candidate=crop[220:560,150:sw-130].astype(float)
                mae.append(float(np.mean(abs(ref-candidate))))
        if i in select:picks.append(Image.fromarray(rgb).resize((720,405) if H else (405,720)))
    if f.stdout.read(1) or f.wait()!=0:raise RuntimeError('extra decode bytes')
    probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_streams','-show_frames','-of','json',str(movie)]))
    pts=[float(z['best_effort_timestamp_time']) for z in probe['frames']]
    assert len(pts)==frames and all(abs(t-i/24)<1.1e-6 for i,t in enumerate(pts))
    assert len(hashes)==frames and max(mae)<4.
    assert len(native_hashes['supercritical'])==frames
    cw,ch=picks[0].size;b=Image.new('RGB',(cw*3,ch*2),'#080f19')
    for k,im in enumerate(picks):b.paste(im,(k%3*cw,k//3*ch))
    b.save(out/f'Contact-{layout}.jpg',quality=92)
    summary[layout]=dict(width=W,height=HH,fps=fps,frame_count=frames,duration_s=frames/fps,decoded_unique=len(hashes),unique_native={m:len(v) for m,v in native_hashes.items()},unique_decoded_panes={m:len(v) for m,v in separate.items()},max_sampled_rgb_mae=max(mae),sha256=hashlib.sha256(movie.read_bytes()).hexdigest())
(out/'film.json').write_text(json.dumps(summary,indent=2));print(json.dumps(summary,indent=2))

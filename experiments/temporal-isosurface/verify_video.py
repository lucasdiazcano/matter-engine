"""Decode every output frame and check cadence, framing and visual changes."""
import argparse,hashlib,json,subprocess,math
from pathlib import Path
import numpy as np
from PIL import Image

def inspect(path,source,contact):
    probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_frames','-select_streams','v:0','-show_entries','stream=width,height,nb_frames,r_frame_rate,duration:frame=best_effort_timestamp_time','-of','json',str(path)]))
    s=probe['streams'][0];w,h=s['width'],s['height'];pts=[float(f['best_effort_timestamp_time']) for f in probe['frames']]
    assert len(pts)==96 and max(abs(t-i/24) for i,t in enumerate(pts))<2e-6 and s['r_frame_rate']=='24/1'
    tw=400 if w>h else 225;th=round(tw*h/w)
    sheet=Image.new('RGB',(4*tw,2*th),(8,12,21))
    boxes=[];hashes=set();native=set();prev=None;motion=[];mae=[]
    proc=subprocess.Popen(['ffmpeg','-v','error','-i',str(path),'-map','0:v:0','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    for i in range(96):
        b=proc.stdout.read(w*h*3)
        if len(b)!=w*h*3:raise RuntimeError('short video')
        hashes.add(hashlib.sha256(b).hexdigest());x=np.frombuffer(b,np.uint8).reshape(h,w,3)
        q=np.array(Image.open(source/f'frame-{i:03d}.png').convert('RGB'))
        native.add(hashlib.sha256(q.tobytes()).hexdigest())
        # Measure meaningful changes on foreground shared / union masks.
        # Ignore minuscule codec background noise.
        delta=np.abs(x.astype(np.int16)-x[0,0].astype(np.int16));mask=delta.max(2)>8
        ys,xs=np.where(mask)
        assert len(xs)>100 and xs.min()>1 and ys.min()>1 and xs.max()<w-2 and ys.max()<h-2
        boxes.append([int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())])
        raw=np.abs(x.astype(np.int16)-q.astype(np.int16))
        mae.append(float(raw[mask].mean()))
        if prev is not None:
            p,pm=prev;m=mask|pm
            motion.append(float(np.abs(x[m].astype(np.int16)-p[m].astype(np.int16)).mean()))
        prev=(x.copy(),mask)
        if i%12==0:
            sheet.paste(Image.fromarray(x).resize((tw,th),Image.Resampling.LANCZOS),((i//12%4)*tw,(i//12//4)*th))
    assert not proc.stdout.read(1) and proc.wait()==0
    assert len(hashes)==96 and len(native)==96 and min(motion)>.1
    sheet.save(contact,quality=94)
    return dict(width=w,height=h,frames=len(pts),unique_native=len(native),unique_decoded=len(hashes),
                max_pts_error=max(abs(t-i/24) for i,t in enumerate(pts)),min_foreground_transition_mae=min(motion),median_foreground_transition_mae=float(np.median(motion)),
                max_rgb_mae_from_native=max(mae),min_bounds=np.min(boxes,axis=0).tolist(),max_bounds=np.max(boxes,axis=0).tolist())

def main():
    p=argparse.ArgumentParser();p.add_argument('proof',type=Path);a=p.parse_args();d=a.proof
    r={}
    for k in ('wide','vertical'):
        r[k]=inspect(d/f'excitable-wave-raster-{k}.mp4',d/f'hd-{k}',d/f'decoded-{k}-contact.jpg')
    (d/'video-verification.json').write_text(json.dumps(r,indent=2)+'\n');print(json.dumps(r,indent=2))
if __name__=='__main__':main()

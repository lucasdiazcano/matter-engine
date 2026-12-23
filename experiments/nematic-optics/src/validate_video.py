import hashlib,json,subprocess
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import label

data=json.loads(Path('browser/data.json').read_text())
rgb=lambda x:np.round(255*np.where(np.asarray(x)<=.0031308,12.92*np.asarray(x),1.055*np.asarray(x)**(1/2.4)-.055)).astype(int)
records=[]
for fmt in ('H','V'):
    path=Path('deliver')/f'Nematic-{fmt}.mp4'
    probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(path)]))
    s=probe['streams'][0];w,h=s['width'],s['height']
    assert len(probe['streams'])==1 and s['codec_name']=='h264' and s['avg_frame_rate']=='24/1' and int(s['nb_frames'])==192 and abs(float(s['duration'])-8)<1e-8
    assert (w,h)==((1920,1080) if fmt=='H' else (1080,1920))
    first=np.array(Image.open(f'evidence/{fmt}-final/0000.png').convert('RGB'))
    # Search for the two large exact-color rectangles per computed optical tile.
    bounds=(slice(int(.30*h),int(.82*h)),slice(0,int(.53*w))) if fmt=='H' else (slice(int(.30*h),int(.50*h)),slice(0,w))
    crop=first[bounds];points=[]
    for c in data['frozen']:
        target=rgb(c['rgb']);m=np.all(crop==target,axis=2);labels,count=label(m)
        sizes=np.bincount(labels.ravel());sizes[0]=0;top=np.argsort(sizes)[-2:]
        assert sizes[top[0]]>500,(fmt,target,sizes[top[0]])
        coords=[]
        for i in top:
            y,x=np.where(labels==i);coords.append((int(np.mean(y))+bounds[0].start,int(np.mean(x))+bounds[1].start))
        points.append(sorted(coords))
    # Native decode one frame at a time; no rescale or inferred timestamps.
    proc=subprocess.Popen(['ffmpeg','-v','error','-i',str(path),'-pix_fmt','rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE)
    errors=[];fixed=[];changes=[];sheets=[]
    prior=None
    for i,frame in enumerate(data['clips']):
        raw=proc.stdout.read(w*h*3);assert len(raw)==w*h*3
        im=np.frombuffer(raw,np.uint8).reshape(h,w,3)
        row=[]
        for j,((yt,xt),(yb,xb)) in enumerate(points):
            for y,x,target,bucket in [(yt,xt,rgb(data['frozen'][j]['rgb']),fixed),(yb,xb,rgb(frame['cells'][j]['rgb']),errors)]:
                val=np.mean(im[y-3:y+4,x-3:x+4],axis=(0,1))
                bucket.extend(abs(val-target))
                if y==yb:row.extend(val)
        if prior is not None:changes.append(float(np.max(abs(np.array(row)-prior))))
        prior=np.array(row)
        if i in [0,32,40,56,95,128,160,191]:
            sheets.append(Image.fromarray(im).resize((480,270) if fmt=='H' else (270,480)))
    assert proc.wait()==0
    tw,th=sheets[0].size;sheet=Image.new('RGB',(2*tw,4*th),'#08121d')
    for i,p in enumerate(sheets):sheet.paste(p,(i%2*tw,i//2*th))
    sheet.save(f'evidence/{fmt}-decoded-sheet.jpg',quality=92)
    rec=dict(format=fmt,frames=192,seconds=8,decoded_rgb_mean_abs=float(np.mean(errors)),decoded_rgb_max_abs=float(np.max(errors)),
             fixed_rgb_mean_abs=float(np.mean(fixed)),source_tiles_changed_frames=int(np.count_nonzero(np.array(changes)>3)),
             bytes=path.stat().st_size,sha256=hashlib.sha256(path.read_bytes()).hexdigest())
    assert rec['decoded_rgb_mean_abs']<3 and rec['fixed_rgb_mean_abs']<3,rec
    records.append(rec)
print(records);Path('evidence/video.json').write_text(json.dumps(records,indent=2))

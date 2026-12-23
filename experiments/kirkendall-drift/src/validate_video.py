import hashlib,json,subprocess
from pathlib import Path
import numpy as np
from PIL import Image
root=Path(__file__).resolve().parents[1]
out=[]
for fmt in 'HV':
    p=root/'deliver'/f'Kirkendall-{fmt}.mp4'
    doc=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]));v=doc['streams'][0]
    assert len(doc['streams'])==1 and v['codec_name']=='h264' and v['avg_frame_rate']=='24/1' and int(v['nb_frames'])==192
    assert abs(float(v['duration'])-8)<1e-8 and (v['width'],v['height'])==((1920,1080) if fmt=='H' else (1080,1920))
    w,h=(640,360) if fmt=='H' else (360,640)
    arr=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt','rgb24','-']),np.uint8).reshape(192,h,w,3)
    boxes=[(.08,.47,.47,.70),(.53,.47,.92,.70)] if fmt=='H' else [(.10,.32,.90,.46),(.10,.69,.90,.82)]
    checks=[]
    for x0,y0,x1,y1 in boxes:
        region=arr[:,int(y0*h):int(y1*h),int(x0*w):int(x1*w)].astype(np.int16)
        delta=np.abs(np.diff(region,axis=0)).mean(axis=(1,2,3))
        checks.append(dict(changed=int(np.count_nonzero(delta>0)),minMeanAbsDelta=float(delta.min()),medianMeanAbsDelta=float(np.median(delta))))
    assert all(r['changed']==191 for r in checks)
    images=[Image.fromarray(arr[i]) for i in (0,47,95,143,191)]
    tw,th=(480,270) if fmt=='H' else (270,480)
    sheet=Image.new('RGB',(tw*3,th*2),'#080d15')
    for i,im in enumerate(images):sheet.paste(im.resize((tw,th)),((i%3)*tw,(i//3)*th))
    sheet.save(root/'evidence'/f'{fmt}-decoded-sheet.jpg',quality=92)
    out.append(dict(format=fmt,width=v['width'],height=v['height'],frames=192,seconds=8,roi=checks,bytes=p.stat().st_size,sha256=hashlib.sha256(p.read_bytes()).hexdigest()))
print(json.dumps(out,indent=2))
(root/'evidence'/'video-validation.json').write_text(json.dumps(out,indent=2))

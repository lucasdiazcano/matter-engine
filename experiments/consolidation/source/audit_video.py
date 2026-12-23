import subprocess,json,hashlib,re,numpy as np
from pathlib import Path
root=Path(__file__).resolve().parent.parent
capture=json.loads((root/'evidence/capture.json').read_text());assert len(capture)==384
out={}
for tag,name,w,h in [('H','wide',1920,1080),('V','vertical',1080,1920)]:
    path=root/f'deliver/consolidation-{name}.mp4'
    probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(path)]))
    v=probe['streams'][0];assert len(probe['streams'])==1 and (v['width'],v['height'],v['nb_frames'],v['r_frame_rate'])==(w,h,'192','24/1') and float(v['duration'])==8.
    x,y=w//6,h//6
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',str(path),'-vf',f'scale={x}:{y}','-f','rawvideo','-pix_fmt','rgb24','-'])
    ar=np.frombuffer(raw,dtype=np.uint8).reshape(192,y,x,3)
    hashes={hashlib.sha256(f.tobytes()).hexdigest() for f in ar}
    if tag=='H':roi=ar[:,int(y*.22):int(y*.77),int(x*.30):int(x*.71)]
    else:roi=ar[:,int(y*.35):int(y*.68),int(x*.10):int(x*.92)]
    changes=np.mean(np.abs(np.diff(roi.astype(np.float32),axis=0)),axis=(1,2,3))
    ssim=subprocess.run(['ffmpeg','-hide_banner','-framerate','24','-i',str(root/tag/'%04d.png'),'-i',str(path),'-lavfi','ssim','-f','null','-'],capture_output=True,text=True,check=True)
    quality=float(re.findall(r'All:([0-9.]+)',ssim.stderr)[-1])
    c=[r for r in capture if r['name']==tag];assert len(c)==192 and all(r['glError']==0 and r['frame']==r['i'] for r in c)
    out[tag]=dict(frames=192,duration=8,width=w,height=h,unique_decoded=len(hashes),subject_motion_frames=int(np.sum(changes>.01)),subject_mean_transition=float(changes.mean()),SSIM=quality,software_capture_median_ms=float(np.median([r['ms'] for r in c])),draw_calls=sorted({r['drawCalls'] for r in c}))
    assert len(hashes)==192 and quality>.99 and np.sum(changes>.01)>180
print(out);json.dump(out,open(root/'evidence/video.json','w'),indent=2)

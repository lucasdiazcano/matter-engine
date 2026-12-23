import json, subprocess, sys,hashlib
from PIL import Image, ImageDraw
from pathlib import Path
import numpy as np
out=[]
for fmt in ['H','V']:
 f=Path('deliver')/f'Yield-Stress-{fmt}.mp4';source=Path('evidence')/f'{fmt}-final'
 probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(f)]))
 v=probe['streams'][0];assert v['codec_name']=='h264' and v['avg_frame_rate']=='24/1' and int(v['nb_frames'])==192
 assert (v['width'],v['height'])==((1920,1080) if fmt=='H' else (1080,1920))
 assert abs(float(v['duration'])-8)<1e-6 and len(probe['streams'])==1
 w,h=(640,360) if fmt=='H' else (360,640)
 raw=subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt','rgb24','-'])
 a=np.frombuffer(raw,dtype=np.uint8).reshape(192,h,w,3)
 # Material-only ROI far from clock, profile, and text. Check each tube separately.
 boxes=[(.30,.35,.70,.48),(.30,.68,.70,.81)] if fmt=='H' else [(.10,.28,.90,.41),(.10,.67,.90,.79)]
 changes=[]
 for x0,y0,x1,y1 in boxes:
  roi=a[:,int(y0*h):int(y1*h),int(x0*w):int(x1*w)].astype(np.int16)
  diff=np.mean(np.abs(np.diff(roi,axis=0)),axis=(1,2,3));changes.append(dict(changed=int(np.sum(diff>0)),medianMeanAbsDifference=float(np.median(diff)),minMeanAbsDifference=float(np.min(diff))))
 assert all(x['changed']==191 for x in changes)
 ims=[Image.fromarray(a[i]) for i in (0,48,96,144,191)]
 if fmt=='H':
  thumb=(480,270);sheet=Image.new('RGB',(960,810),'#060a12')
  for i,im in enumerate(ims):sheet.paste(im.resize(thumb),((i%2)*480,(i//2)*270))
 else:
  thumb=(270,480);sheet=Image.new('RGB',(1350,480),'#060a12')
  for i,im in enumerate(ims):sheet.paste(im.resize(thumb),(i*270,0))
 sheet.save(Path('evidence')/f'{fmt}-decoded-sheet.jpg',quality=90)
 result=dict(format=fmt,width=v['width'],height=v['height'],fps=v['avg_frame_rate'],frames=int(v['nb_frames']),seconds=float(v['duration']),materialROIChanges=changes,sha256=hashlib.sha256(f.read_bytes()).hexdigest(),bytes=f.stat().st_size)
 out.append(result)
print(json.dumps(out,indent=2))

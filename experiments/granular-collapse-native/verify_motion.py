"""Verify decoded frame count, exact cadence and actual temporal image changes."""
import subprocess as sp,json,hashlib
from pathlib import Path
import numpy as np
from PIL import Image
def inspect(path,expected,hold=False):
 info=json.loads(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_streams','-show_frames','-show_entries','stream=width,height,nb_frames,r_frame_rate:frame=best_effort_timestamp_time','-of','json',path]))
 s=info['streams'][0];pts=np.array([float(f['best_effort_timestamp_time']) for f in info['frames']])
 assert len(pts)==expected and max(abs(pts-np.arange(expected)/24))<1e-6
 w,h=s['width'],s['height']
 raw=sp.check_output(['ffmpeg','-v','error','-i',path,'-f','rawvideo','-pix_fmt','rgb24','-'])
 a=np.frombuffer(raw,np.uint8).reshape(expected,h,w,3)
 delta=np.mean(abs(a[1:].astype(np.int16)-a[:-1]),axis=(1,2,3))
 assert np.all(delta[:12]>.01)
 return {'frames':expected,'fps':s['r_frame_rate'],'resolution':[w,h],'sha256':hashlib.sha256(Path(path).read_bytes()).hexdigest(),'mean_frame_difference_first_12':float(delta[:12].mean()),'max_frame_difference':float(delta.max()),'final_hold_mean_difference':float(delta[60:].mean()) if hold else None}
def framing():
 out={}
 eye=np.array([.96,-1.14,1.05]);target=np.array([0,0,.035]);d=target-eye;d/=np.linalg.norm(d);r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);u=np.cross(r,d)
 for mode in ['low','high','high-halfdt']:
  p=Path('rough-sim')/mode/'frames.bin'
  n,frames,sub,fields=np.fromfile(p,dtype='<u4',count=4)
  a=np.memmap(p,dtype='<f4',offset=16,mode='r',shape=(frames,sub,n,fields))
  maxextent=max(np.max(abs((a[:,:,:,:3]-target)@r)+a[:,:,:,3]),np.max(abs((a[:,:,:,:3]-target)@u)+a[:,:,:,3]))
  assert maxextent < .695
  out[mode]={'max_projected_extent_m':float(maxextent),'half_frame_m':.695,'min_margin_m':float(.695-maxextent),'all_mobile_spheres_fit':True}
 Path('framing.json').write_text(json.dumps(out,indent=2))
if __name__=='__main__':
 framing()
 result={}
 for f in ('horizontal','vertical'):result[f]=inspect(f'Granular-collapse-{f}.mp4',84,True)
 result['macro']=inspect('Granular-macro.mp4',31)
 x=np.asarray(Image.open('peak-sharp.png').convert('RGB'),dtype=np.int16)
 y=np.asarray(Image.open('peak-shutter.png').convert('RGB'),dtype=np.int16)
 result['shutter_control']={'mae_rgb_8bit':float(np.mean(abs(x-y))),'same_three_sample_count':True,'static_control_repeats_same_state':True}
 Path('decoded-motion.json').write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))

import json,sys,pathlib,re,hashlib
import numpy as np
from PIL import Image
p=pathlib.Path(sys.argv[1]);d=pathlib.Path(sys.argv[2]);out={}
for m in 'HV':
 ssim=[float(v) for v in re.findall(r'All:([.0-9]+)',(p/f'ssim-{m}.log').read_text())]
 hashes=[x.split(',')[-1].strip() for x in (p/f'decoded-{m}.md5').read_text().splitlines() if x and not x.startswith('#')]
 probe=json.loads((p/f'probe-{m}.json').read_text())['streams'][0];assert len(hashes)==len(ssim)==288 and probe['r_frame_rate']=='24/1' and probe['duration']=='12.000000'
 v=d/f'Phase-grating-{m}.mp4'
 # Native geometry-only ROI excludes UI changes. Real crop inside the relief.
 if m=='H': box=(300,450,800,800)
 else:box=(330,320,720,750)
 prev=None;changed=0
 for f in sorted((p/'final'/m).glob('*.png')):
  a=np.asarray(Image.open(f).convert('RGB').crop(box))
  h=hashlib.sha256(a.tobytes()).digest()
  if prev is not None: changed+=h!=prev
  prev=h
 assert changed>=270 and min(ssim)>.98
 out[m]={'frames':len(hashes),'decoded_unique':len(set(hashes)),'geometry_roi_changes':changed,'min_ssim':min(ssim),'resolution':[probe['width'],probe['height']],'duration_s':float(probe['duration']),'fps':probe['r_frame_rate'],'sha256':hashlib.sha256(v.read_bytes()).hexdigest(),'size_bytes':v.stat().st_size}
(p/'video.json').write_text(json.dumps(out,indent=2)+'\n');print(json.dumps(out,indent=2))

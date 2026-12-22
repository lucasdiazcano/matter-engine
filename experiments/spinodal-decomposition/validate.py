from pathlib import Path
import json, subprocess, hashlib, struct
import numpy as np
from scipy.ndimage import map_coordinates
out=Path('output')
res=json.load(open(out/'results.json'));cap=json.load(open(out/'capture/full.json'));assert not cap['errors'] and len(cap['results'])==292
summary=dict(model={},render={},mesh={},controls=json.load(open(out/'extra.json')),comparison_small=json.load(open(out/'control/results.json')),ui=json.load(open('browser/ui.log')))
for name in ['symmetric','minority']:
 r=res[name];s=r['stats'];assert len(s)==73 and r['rejected']==0 and r['max_rise']<=1e-12
 summary['model'][name]=dict(first=s[0],last=s[-1],max_mass_drift=max(abs(x['mean']-s[0]['mean']) for x in s),max_energy_rise=max(b['energy']-a['energy'] for a,b in zip(s,s[1:])),grid_refine=r['grid_refine'],seconds=r['seconds'],fine_run=r['fine_run'],steps=r['steps'],rejected=r['rejected'])
 fields=np.load(out/f'{name}.npz')['fields'];rows=[]
 for i in [0,6,18,36,54,72]:
  b=(out/'mesh'/name/f'{i:03}.bin').read_bytes();n,k=struct.unpack('<II',b[:8]);p=np.frombuffer(b[8:8+28*n],'<f4').reshape(n,7);idx=np.frombuffer(b[8+28*n:],'<u4')
  assert len(idx)==k and k%3==0 and len(b)==8+28*n+4*k
  if not n:continue
  assert idx.max()<n and np.isfinite(p).all()
  coords=(p[:,:3].T+1)*fields.shape[1]/2
  err=abs(map_coordinates(fields[i],coords,order=1,mode='wrap')-.2)
  radius=np.linalg.norm(p[:,:3],axis=1);norm=np.linalg.norm(p[:,3:6],axis=1)
  rows.append(dict(i=i,n=int(n),triangles=int(k//3),p95_iso_error=float(np.percentile(err,95)),max_iso_error=float(err.max()),radius_max=float(radius.max()),min_normal=float(norm.min()),max_normal=float(norm.max())))
  assert radius.max()<.912 and np.max(err)<.055
 summary['mesh'][name]=rows
for l in ['H','V']:
 samples=[v for v in cap['results'] if v['layout']==l]
 assert all(v['glError']==0 for v in samples)
 p=out/f'Phase-{l}.mp4'
 ff=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]));v=ff['streams'][0]
 assert v['nb_frames']=='120' and v['avg_frame_rate']=='24/1' and abs(float(ff['format']['duration'])-5)<1e-9
 assert (v['width'],v['height'])==((1920,1080) if l=='H' else (1080,1920))
 md=subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-f','framemd5','-']).decode();hashes=[x.split(',')[-1].strip() for x in md.splitlines() if not x.startswith('#')]
 assert len(hashes)==120 and len(set(hashes))==120
 summary['render'][l]=dict(frames=120,size=p.stat().st_size,sha256=hashlib.sha256(p.read_bytes()).hexdigest(),native_capture_count=len(samples),unique_native={n:len({v['sha'] for v in samples if v['name']==n}) for n in ['symmetric','minority']},median_capture_ms={n:float(np.median([v['ms'] for v in samples if v['name']==n])) for n in ['symmetric','minority']},max_triangles=max(v['triangles'] for v in samples),draw_calls=sorted({v['draws'] for v in samples}))
# Keep concise benchmark rows, full small-grid trajectory reproducible from experiment.py.
for k in ['symmetric','minority']:summary['comparison_small'][k]['stats']=[summary['comparison_small'][k]['stats'][0],summary['comparison_small'][k]['stats'][-1]]
Path('RESULTS.json').write_text(json.dumps(summary,indent=2))
print(json.dumps({k:summary[k] for k in ['model','render','mesh']},indent=2))

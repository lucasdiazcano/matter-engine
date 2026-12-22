from solver import *
from extract import periodic_components
import json
from pathlib import Path
out={}
for seed in [2026,12122026]:
 for mean,name in [(0.,'symmetric'),(-.45,'minority')]:
  m=Model(n=96,length=48,mean=mean)
  if seed==2026:
   f=np.load('output/'+name+'.npz')['fields'];a=f[-1];s=json.load(open('output/results.json'))[name]['stats'][-1]
  else:
   f,stats,info=m.run(m.initial(seed),.5,180,frame_count=2);a=f[-1];s=stats[-1]
  out[f'{seed}-{name}']=dict(positive=periodic_components(a>0),negative=periodic_components(a<=0),volume_fraction=float(np.mean(a>0)),stats=s)
  print(seed,name,out[f'{seed}-{name}'],flush=True)
# Independent executable rejected baseline, not a binary fixture.
from negative_control import Unprojected
out['negative_control']=Unprojected().run_unsafe()
Path('output/extra.json').write_text(json.dumps(out,indent=2))

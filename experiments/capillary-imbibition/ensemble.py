"""Seed sweep independent of the showcased specimen. No new visual assets."""
import numpy as np,json
from capillary import Tube,Fluid
from pathlib import Path
k=np.linspace(0,.006,25);fluid=Fluid(.12,.035,30)
errors=[];fast=slow=0;ratios=[];delays=[]
for seed in range(32):
    rng=np.random.default_rng(seed)
    for i in range(12):
        p=rng.uniform(0,2*np.pi)
        r=(105+24*np.sin(2*np.pi*k/.006+p)+13*np.cos(4*np.pi*k/.006+p*.7))
        throat=rng.uniform(.22,.78)
        r*=1-rng.uniform(.27,.53)*np.exp(-((k/.006-throat)/.10)**2)
        r*=rng.uniform(.87,1.14)
        t=Tube(k,r*1e-6,fluid);c=t.uniform_volume_control()
        ratios.append(t.T[-1]/c.T[-1]);errors.append(abs(c.T[-1]-t.T[-1])/t.T[-1])
        fast+=t.T[-1]<c.T[-1];slow+=t.T[-1]>c.T[-1]
        for z in np.linspace(.0001,.006,5):assert abs(t.front(t.at_x(z)[2])-z)<1e-14
summary={'seeds':32,'channels':len(ratios),'variable_faster_count':fast,'variable_slower_count':slow,
'median_arrival_ratio_variable_to_control':float(np.median(ratios)),'min_ratio':min(ratios),'max_ratio':max(ratios),
'median_control_absolute_relative_arrival_error':float(np.median(errors))}
print(json.dumps(summary,indent=2));Path('ensemble-metrics.json').write_text(json.dumps(summary,indent=2))

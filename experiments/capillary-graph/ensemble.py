"""Seeded search for topology-sensitive front order; preserve all outcomes.

Search was exploratory, not population inference. Negative or zero branch
flow requires additional contact-angle/topology physics and is rejected.
Only common pre-breakthrough times are compared.
"""
import random,json
from pathlib import Path
import numpy as np
from network import Edge,Front,Network
rng=random.Random(42);rows=[]
for i in range(200):
    a,b,c=[rng.uniform(x,y)*1e-6 for x,y in [(85,150),(85,160),(60,150)]]
    ra,rb=[rng.uniform(x,y)*1e-6 for x,y in [(75,110),(105,140)]]
    row=dict(i=i,radii_um=[v*1e6 for v in (a,b,c,ra,rb)])
    edges=[Edge(0,1,.003,a),Edge(0,2,.003,b)]
    fs=[Front(1,.006,ra,.0015),Front(2,.006,rb,.0015)]
    try:
        n0=Network(3,edges,fs);n1=Network(3,edges+[Edge(1,2,.004,c)],fs)
        s0=n0.integrate(rtol=1e-6);s1=n1.integrate(rtol=1e-6)
        t=min(s0.t[-1],s1.t[-1])
        x=s0.sol(t)[:-1];y=s1.sol(t)[:-1]
        row.update(status='valid',time_s=float(t),closed_mm=(x*1e3).tolist(),open_mm=(y*1e3).tolist(),
                   reversal=bool((x[0]-x[1])*(y[0]-y[1])<0))
    except ValueError as e:
        row.update(status='rejected',reason=str(e))
    rows.append(row)
valid=[x for x in rows if x['status']=='valid']
inv=[x for x in valid if x['reversal']]
summary=dict(seed=42,trials=len(rows),valid=len(valid),rejected=len(rows)-len(valid),reversals=len(inv),
             reasons={r:sum(x.get('reason')==r for x in rows) for r in set(x.get('reason') for x in rows if x['status']=='rejected')})
Path('ensemble.json').write_text(json.dumps(dict(summary=summary,records=rows),separators=(',',':'))+'\n')
print(summary)

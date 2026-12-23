import json,numpy as np
from pathlib import Path
root=Path(__file__).resolve().parent.parent
frames=json.loads((root/'browser/frames.json').read_text())
poses=json.loads((root/'evidence/pose.json').read_text())
def rgb(c):
    x=np.array([int(c[i:i+2],16) for i in (0,2,4)])/255
    return np.where(x<=.04045,x/12.92,((x+.055)/1.055)**2.4)
a,b=rgb('aa8a68'),rgb('60c9e8')
heights=[];matrix=[];colors=[];reservoir=[]
assert len(poses['poses'])==192
for i,row in enumerate(poses['poses']):
    assert row['frame']==i and row['status']['glError']==0
    for j in range(2):
        f=frames[i]['columns'][j]; z=np.arange(17)/16;z=3.2*(z-3*(z-np.array(f['z'])))
        heights.append(abs(row['status']['heights'][j]-z[-1]))
        reservoir.append(abs(row['status']['fluid'][j]-max(.0001,1.18*sum(f['drain']))))
        for k,actual in enumerate(row['pose'][j]):
            matrix.extend([abs(actual['cy']-(z[k]+z[k+1])/2),abs(actual['height']-(z[k+1]-z[k])*.9995)])
            colors.extend(abs(np.array(actual['rgb'])-(a*(1-f['p'][k])+b*f['p'][k])))
r=dict(states=192,layer_checks=192*32,max_piston_error=max(heights),max_matrix_error=max(matrix),max_rgb_error=max(colors),max_gauge_error=max(reservoir),mobile=poses['mobile'])
assert r['max_matrix_error']<2e-7 and r['max_rgb_error']<1e-7 and r['max_piston_error']<1e-12 and r['max_gauge_error']<1e-12
print(r);json.dump(r,open(root/'evidence/pose-summary.json','w'),indent=2)

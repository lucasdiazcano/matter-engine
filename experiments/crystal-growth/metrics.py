"""Native geometry and conserved mass audit. No image-based morphology inference."""
from pathlib import Path
from mesh import boundary,diagnostics,NEIGHBORS
import csv,json,math,numpy as np
result={}
for path in sorted(Path('.').glob('full*/crystal.csv')):
    name=path.parent.name
    data=np.genfromtxt(path,delimiter=',',names=True)
    history=np.genfromtxt(path.parent/'history.csv',delimiter=',',names=True)
    q,r,z,b=(data[k].astype(int) for k in ('q','r','z','birth'))
    radius=np.maximum.reduce([abs(q),abs(r),abs(q+r)])
    at=int(np.min(b[radius>=75]))
    mask=b<=at
    cells=set(zip(q[mask],r[mask],z[mask]))
    points=set((a,b) for a,b,c in cells)
    projected_area=len(points)*math.sqrt(3)/2
    exposed=sum((a+dq,b+dr) not in points for a,b in points for dq,dr in NEIGHBORS)
    perimeter=exposed/math.sqrt(3)
    verts,faces=boundary(cells);md=diagnostics(verts,faces)
    volume_expected=len(cells)*math.sqrt(3)/2
    md['volume_relative_error']=float(abs(md['volume']-volume_expected)/volume_expected)
    result[name]={'matched_radius_step':at,'actual_radius':int(radius[mask].max()),'cells':len(cells),'layers':int(z[mask].max()-z[mask].min()+1),
      'projected_area_units2':projected_area,'perimeter_units':perimeter,'perimeter_area_index':perimeter**2/(4*math.pi*projected_area),
      'mesh':md,'max_mass_relative_error':float(abs(history['relative_error']).max()),
      'min_mass':float(history['min'].min()),'monotone_ice':bool(np.all(np.diff(history['ice'])>=0)),
      'total_steps':int(history['step'][-1]),'final_vapor':float(history['vapor'][-1]),'initial_total':float(history['total'][0])}
Path('metrics.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result,indent=2))

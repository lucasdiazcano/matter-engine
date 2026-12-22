import numpy as np,math,json
from mesh import boundary,diagnostics
from pathlib import Path
from PIL import Image,ImageDraw
a=np.genfromtxt('col4/crystal.csv',delimiter=',',names=True)
h=np.genfromtxt('col4/history.csv',delimiter=',',names=True)
cells=set((int(x),int(y),int(z)) for x,y,z in zip(a['q'],a['r'],a['z']))
v,p=boundary(cells);d=diagnostics(v,p)
r={'cells':len(cells),'radius':int(h['radius'][-1]),'height_layers':int(2*h['zextent'][-1]+1),'max_mass_relative_error':float(abs(h['relative_error']).max()),'min_mass':float(h['min'].min()),'monotone_ice':bool(np.all(np.diff(h['ice'])>=0)), 'mesh':d,'relative_volume_error':float(abs(d['volume']-len(cells)*math.sqrt(3)/2)/(len(cells)*math.sqrt(3)/2)),'axial_sections':{str(z):{'cells':int(sum(c[2]==z for c in cells)), 'axis_occupied':(0,0,z) in cells} for z in [-23,-15,-10,0,10,15,20,22,23]}}
Path('column-metrics.json').write_text(json.dumps(r,indent=2))
def read(path,rad=75):
 a=np.genfromtxt(path+'/crystal.csv',delimiter=',',names=True);q,r,z,b=[a[k].astype(int) for k in ('q','r','z','birth')]
 R=np.maximum.reduce([abs(q),abs(r),abs(q+r)]);t=int(min(b[R>=rad]));c=set(zip(q[b<=t],r[b<=t],z[b<=t]));return t,c
t,a=read('full0');u,b=read('refined0')
x={(q,r) for q,r,z in a};y={(q,r) for q,r,z in b}
h=np.genfromtxt('refined0/history.csv',delimiter=',',names=True)
res={'full_step':t,'larger_step':u,'volume_jaccard':len(a&b)/len(a|b),'projection_jaccard':len(x&y)/len(x|y),'count_full':len(a),'count_larger':len(b),'larger_max_mass_relative_error':float(abs(h['relative_error']).max())}
Path('domain-sensitivity.json').write_text(json.dumps(res,indent=2))
print(r,res)
a=np.genfromtxt('refined0/crystal.csv',delimiter=',',names=True);im=Image.new('RGB',(600,600),(9,14,23));d=ImageDraw.Draw(im)
cells={}
for q,r in zip(a['q'],a['r']):cells[int(q),int(r)]=cells.get((int(q),int(r)),0)+1
for (q,r),n in cells.items():
 x=300+2.3*(q+r*.5);y=300+2.3*.866*r;d.ellipse((x-1.5,y-1.5,x+1.5,y+1.5),fill=(min(240,n*70),min(255,n*90),min(255,n*110)))
im.save('refined-projection.png')

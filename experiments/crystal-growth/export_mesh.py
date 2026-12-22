import csv,sys,struct
from pathlib import Path
from mesh import boundary
source,out,step,*options=sys.argv[1:];step=int(step)
scale=float(options[0]) if options else .037
with open(source) as f:
    cells=[(int(a['q']),int(a['r']),int(a['z'])) for a in csv.DictReader(f) if int(a['birth'])<=step]
v,faces=boundary(cells,scale)
tri=[(f[0],f[i],f[i+1]) for f in faces for i in range(1,len(f)-1)]
with open(out,'wb') as o:
    o.write(struct.pack('<II',len(v),len(tri)))
    for p in v:o.write(struct.pack('<fff',*p))
    for f in tri:o.write(struct.pack('<III',*f))

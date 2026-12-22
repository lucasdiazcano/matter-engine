import sys
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates
P=Path(__file__).parent
sys.path.insert(0,str(P.parent/'advected-billow'))
from flowmap import initial
N=144;n=24
a,b=initial(N)
if '--compact' in sys.argv:
 x=np.linspace(0,N-1,N,dtype=np.float32);g=np.array(np.meshgrid(x,x,x,indexing='ij'));g=(g-(N-1)/2)/.82+(N-1)/2
 a,b=(map_coordinates(q,g,order=1,mode='constant',cval=0,prefilter=False) for q in (a,b))

np.savez_compressed(P/'initial.npz',a=a,b=b)
# cell-centre at i/n. Mapping from unit periodic sim box to [-1,1] art coordinates.
x=np.arange(n,dtype=np.float32)/n*(N-1);coords=np.array(np.meshgrid(x,x,x,indexing='ij'))
u=map_coordinates(a,coords,order=1,prefilter=False);v=map_coordinates(b,coords,order=1,prefilter=False)
d=np.stack((u,np.zeros_like(u),v,u+v),axis=-1).astype('<f4')
d.tofile(P/'coarse-density.f32')

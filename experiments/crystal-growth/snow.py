"""Reiter-style hex-lattice snow growth, 2D, no calibrated vapor physics."""
import numpy as np
from scipy.ndimage import map_coordinates,distance_transform_edt
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import json
P=Path(__file__).parent
# axial coordinates p=(q,r) with 60deg basis. 6 nearest neighbor shifts.
NEIGH=((1,0),(-1,0),(0,1),(0,-1),(1,-1),(-1,1))
def simulate(beta,gamma,N=321,limit=5000,target_radius=105,frames=60):
 m=N//2;R,Q=np.mgrid[-m:m+1,-m:m+1];rad=np.sqrt(Q*Q+R*R+Q*R)
 boundary=rad>m*.86
 s=np.full((N,N),beta,np.float32);s[m,m]=1
 birth=np.full_like(s,-1,dtype=np.int32);birth[m,m]=0
 count=np.zeros(limit+1,np.int32);count[0]=1;rec=[];next_r=0
 def shift(a,d):return np.roll(a,d,axis=(0,1))
 def frozen():return (s>=1)&~boundary
 maxr=0
 for i in range(1,limit+1):
  ice=frozen();receptive=ice.copy()
  for d in NEIGH:receptive|=shift(ice,d)
  mobile=np.where(receptive,0,s);stored=np.where(receptive,s+gamma,0)
  s=stored+.5*mobile
  for d in NEIGH:s+=(1/12)*shift(mobile,d)
  s[boundary]=beta
  now=frozen();birth[(birth<0)&now]=i
  assert np.all(now[ice]),'ice must persist'
  count[i]=np.count_nonzero(now);maxr=float(rad[now].max())
  if maxr>=target_radius or i==limit:break
 # Use exact birth step, not radial reveal; model outputs when each cell froze.
 return birth,{'beta':beta,'gamma':gamma,'iterations':i,'max_radius':maxr,'count':int(count[i]),'counts':count[:i+1].tolist()}
def raster(birth,side=448,radius=116):
 N=len(birth);m=N//2
 # nearest hex site via cube rounding. q,r axial projection; input y on raster from bottom to top.
 x=np.linspace(-radius,radius,side,dtype=np.float32);Y,X=np.meshgrid(x,x,indexing='ij')
 r=2*Y/np.sqrt(3);q=X-.5*r;s=-q-r
 rq=np.round(q);rr=np.round(r);rs=np.round(s)
 dq=np.abs(rq-q);dr=np.abs(rr-r);ds=np.abs(rs-s)
 mq=(dq>dr)&(dq>ds);mr=(~mq)&(dr>ds)
 rq[mq]=-rr[mq]-rs[mq];rr[mr]=-rq[mr]-rs[mr]
 q=np.clip(rq.astype(int)+m,0,N-1);r=np.clip(rr.astype(int)+m,0,N-1)
 return birth[r,q]
if __name__=='__main__':
 params=[(.35,.0001),(.40,.001),(.40,.002),(.8,.002)]
 results=[]
 im=Image.new('RGB',(800,800),(8,15,24));d=ImageDraw.Draw(im)
 for k,(b,g) in enumerate(params):
  birth,m=simulate(b,g);results.append(m);np.save(P/f'birth-{k}.npy',birth)
  x=raster(birth,384);rgb=np.zeros((384,384,3),np.uint8);rgb[:]=[8,17,28];rgb[x>=0]=[192,228,253]
  p=Image.fromarray(rgb[::-1]);im.paste(p,((k%2)*400,16+(k//2)*400));d.text(((k%2)*400+12,(k//2)*400+2),f'beta={b} gamma={g}  n={m["count"]}',fill='white')
  print({key:v for key,v in m.items() if key!='counts'},flush=True)
 im.save(P/'habits.png');(P/'growth.json').write_text(json.dumps(results,indent=2))

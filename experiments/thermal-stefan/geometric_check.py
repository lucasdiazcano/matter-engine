from solver import *
from generate import extract
import json
def mesh_volume(p,idx):
    if not len(idx):return 0.
    a,b,c=np.asarray(p[:,:3],float)[idx.reshape(-1,3)].transpose(1,0,2)
    return abs(np.einsum('ij,ij->',a,np.cross(b,c))/6)/8
def run():
    result={}
    for name in ('uniform','asymmetric'):
        e=Enthalpy(48,3,2,walls(48,name));rows=[]
        for t in (0,.025,.05,.10,.145):
            e.advance(t)
            f=e.fraction()
            a,i,_=extract(f,0);b,j,_=extract(f)
            v1,v2=mesh_volume(a,i),mesh_volume(b,j)
            # mesh smoothing adjusts display only; volume difference absolute fraction of domain.
            rows.append(dict(time=t,enthalpy_solid=float(1-f.mean()),raw_volume=v1,display_volume=v2,absolute_volume_change=abs(v1-v2)))
        result[name]=rows
    print(json.dumps(result,indent=2))
    open('geometry.json','w').write(json.dumps(result,indent=2)+'\n')
if __name__=='__main__':run()

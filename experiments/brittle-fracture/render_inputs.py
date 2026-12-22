import argparse, pathlib, json
import numpy as np
from mesh import Reconstructor
def export(input,output,frame):
    d=np.load(input);r=Reconstructor(d['rest'],d['edges'],d['tri'])
    f,k=r.surface(d['positions'][frame],d['alive'][frame],thickness=2.2)
    # Deduplicate surface vertices for Blender; preserve class ids.
    v,inv=np.unique(np.round(f.reshape(-1,3),6),axis=0,return_inverse=True)
    np.savez_compressed(output,vertices=v,faces=inv.reshape(-1,3),material=k,time=d['time'][frame],broken=d['ledger'][frame,5])
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('input');p.add_argument('output');p.add_argument('frame',type=int);a=p.parse_args();export(a.input,a.output,a.frame)

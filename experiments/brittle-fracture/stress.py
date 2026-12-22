"""Bond virial/reconstructed stress, in dimensionless model units.
Use only as an illustrative plane-stress optical diagnostic. Thickness=1
for stress calculation, not a calibrated material coefficient.
"""
import numpy as np
def bond_stress(p,edges,alive,stiffness=1.,smooth=0):
    i,j=edges.T;n=len(p); d=p[j]-p[i]; length=np.linalg.norm(d,axis=1)
    scale=.5*stiffness*(length-1)*alive/np.maximum(length,1e-12)/(np.sqrt(3)/2)
    elem=np.stack([d[:,0]**2,d[:,1]**2,d[:,0]*d[:,1]],axis=1)*scale[:,None]
    v=np.stack([np.bincount(i,elem[:,a],minlength=n)+np.bincount(j,elem[:,a],minlength=n) for a in range(3)],axis=1)
    for _ in range(smooth):
        deg=np.bincount(i,alive.astype(float),minlength=n)+np.bincount(j,alive.astype(float),minlength=n)
        neigh=np.stack([np.bincount(i,v[j,a]*alive,minlength=n)+np.bincount(j,v[i,a]*alive,minlength=n) for a in range(3)],axis=1)
        v=.65*v+.35*np.where(deg[:,None]>0,neigh/np.maximum(deg[:,None],1),v)
    return v
def principal(field):
    return np.hypot(field[...,0]-field[...,1],2*field[...,2])

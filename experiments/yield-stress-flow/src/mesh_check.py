import json,sys, collections, numpy as np
p=json.load(open(sys.argv[1]))
out=[]
for mesh in p['meshes']:
 v=np.array(mesh['positions']);f=np.array(mesh['faces'])
 e=collections.Counter(tuple(sorted((a,b))) for face in f for a,b in zip(face,np.roll(face,-1)))
 orientation=collections.Counter((a,b) for face in f for a,b in zip(face,np.roll(face,-1)))
 vol=np.einsum('ij,ij->i',v[f[:,0]],np.cross(v[f[:,1]],v[f[:,2]])).sum()/6
 err=abs(vol/mesh['expectedVolume']-1)
 assert all(n==2 for n in e.values()) and all(orientation[b,a]==n==1 for (a,b),n in orientation.items())
 assert vol>0 and err<.0005,(mesh['name'],vol,err)
 out.append(dict(name=mesh['name'],vertices=len(v),triangles=len(f),volume=vol,relativeError=err))
print(json.dumps(out,indent=2))

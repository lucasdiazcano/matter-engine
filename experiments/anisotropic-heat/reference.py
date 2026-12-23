"""Independent periodic spatial reference using image sums and direct quadratic form."""
import itertools
import numpy as np
from scipy.stats import chi2

def axis(n,L):return (np.arange(n)-n//2)*L/n

def image_sum(n,L,C,radius=1):
    a=axis(n,L);x=a[:,None,None];y=a[None,:,None];z=a[None,None,:]
    B=np.linalg.inv(C);out=np.zeros((n,n,n));norm=1/((2*np.pi)**1.5*np.sqrt(np.linalg.det(C)))
    for i,j,k in itertools.product(range(-radius,radius+1),repeat=3):
        X=x+i*L;Y=y+j*L;Z=z+k*L
        q=B[0,0]*X*X+B[1,1]*Y*Y+B[2,2]*Z*Z+2*(B[0,1]*X*Y+B[0,2]*X*Z+B[1,2]*Y*Z)
        out+=np.exp(-.5*q)*norm
    return out

def moments(a,L):
    n=a.shape[0];q=axis(n,L);x,y,z=np.meshgrid(q,q,q,indexing='ij',sparse=True)
    total=a.sum();mean=np.array([(a*v).sum()/total for v in (x,y,z)])
    cov=np.array([[np.sum(a*(v-mean[i])*(w-mean[j]))/total for j,w in enumerate((x,y,z))] for i,v in enumerate((x,y,z))])
    return total*(L/n)**3,mean,cov

def contour_radius(probability):return float(np.sqrt(chi2.ppf(probability,3)))

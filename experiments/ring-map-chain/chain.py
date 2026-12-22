"""Adaptive chain of short trilinear backward maps, no destructive composition.

For a trilinear displacement d, each column of ∇d is a convex combination
of corresponding lattice edge differences divided by h. The Frobenius
bound sqrt(sum(axis_max_norm²)) bounds the operator norm everywhere
inside every cell. If it is <1, the lifted identity+d is globally
bi-Lipschitz, and its periodic map is injective (up to period). We use a
0.8 margin, not merely sampled central-difference determinant tests.
This certifies the represented interpolant, not accuracy of trajectories.
"""
import numpy as np
from ring import L,grid,depart,sample,jacobian

def lip_bound(d):
    n=d.shape[-1]
    if d.shape!=(3,n,n,n) or not np.isfinite(d).all():
        raise ValueError("finite periodic cubic map required")
    # Float64 subtraction; original samples are float32.
    w=d.astype(np.float64)
    return float(np.sqrt(sum(np.max(np.sum(((np.roll(w,-1,axis=i+1)-w)*(n/L))**2,axis=0)) for i in range(3))))

def short_map(coeff,start,end,x,dt):
    p=x.copy()
    for j in range(end,start,-1):
        p=depart(coeff[j-1],coeff[j],p,dt)
    return p-x

def append_interval(chain,coeff,start,end,x,dt,limit=.8):
    if end<=start:
        raise ValueError("positive interval required")
    d=short_map(coeff,start,end,x,dt);bound=lip_bound(d)
    if bound<limit:
        chain.append((start,end,d,bound))
    elif end-start>1:
        mid=(start+end)//2
        append_interval(chain,coeff,start,mid,x,dt,limit)
        append_interval(chain,coeff,mid,end,x,dt,limit)
    else:
        raise ValueError("single-step displacement exceeds bounded-map limit")

def compose(chain,x):
    p=x.copy()
    for _,_,d,_ in reversed(chain):
        p+=sample(d,p,order=1)
    return p

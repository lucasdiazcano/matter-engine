"""Linear nonrotating Boussinesq internal wave packet, periodic in 3D.
Dimensions x,y horizontal; z up. Complex traveling branch; real part physical.
"""
import math
import numpy as np

def modes(shape=(96,64,96), size=(16.,12.,16.), N=1., center=(10,0,-14), width=(1.6,1.2,1.6), origin=(-2.6,0,-2.0)):
    if len(shape)!=3 or any(not isinstance(n,(int,np.integer)) or isinstance(n,bool) or n<8 for n in shape) or N<=0 or not math.isfinite(N): raise ValueError("invalid grid/N")
    if len(size)!=3 or len(width)!=3 or len(center)!=3 or len(origin)!=3: raise ValueError("expected three dimensions")
    if any(not math.isfinite(v) or v<=0 for v in (*size,*width)) or any(not math.isfinite(v) for v in (*center,*origin)): raise ValueError("invalid dimensions or spectral parameters")

    n=np.array(shape)
    ks=[2*np.pi*np.fft.fftfreq(s,d=L/s) for s,L in zip(shape,size)]
    k=np.meshgrid(*ks,indexing='ij',sparse=True)
    kx,ky,kz=np.broadcast_arrays(*k)
    h=np.hypot(kx,ky); K=np.sqrt(h*h+kz*kz)
    q=np.divide(h,K,out=np.zeros_like(h),where=K>0)
    kk=np.stack([kx,ky,kz])
    p=np.stack([np.divide(-kx*kz,h*K,out=np.zeros_like(h),where=h*K>0),
                np.divide(-ky*kz,h*K,out=np.zeros_like(h),where=h*K>0),q])
    idx=[a*L/(2*np.pi) for a,L in zip(ks,size)]
    ix,iy,iz=np.meshgrid(*idx,indexing='ij',sparse=True)
    G=np.exp(-.5*sum(((v-c)/w)**2 for v,c,w in zip([ix,iy,iz],center,width)))
    # Restrict to forward kx and a complete symmetric-width support about center.
    G*=((ix>0)&(np.abs(ix-center[0])<=5*width[0])&(np.abs(iy-center[1])<=5*width[1])&(np.abs(iz-center[2])<=5*width[2]))
    if not G.sum()>0: raise ValueError("no forward spectrum supported by grid")
    A=G/G.sum()*.055*np.prod(n)*np.exp(-1j*(kx*(origin[0]+size[0]/2)+ky*(origin[1]+size[1]/2)+kz*(origin[2]+size[2]/2)))
    # group gradient ∇_k omega
    cg=np.stack([np.divide(N*kx*kz*kz,h*K**3,out=np.zeros_like(h),where=h*K>0),
                 np.divide(N*ky*kz*kz,h*K**3,out=np.zeros_like(h),where=h*K>0),
                 np.divide(-N*h*kz,K**3,out=np.zeros_like(h),where=K>0)])
    return A,N*q,p,cg,kk

def state(model,t,N=1.):
    A,w,p,cg,k=model
    C=A*np.exp(-1j*w*t)
    u=p*C
    b=-1j*N*C
    return u,b

def scalar(model,t,N=1.):
    A,w,*_=model
    C=np.fft.ifftn(A*np.exp(-1j*w*t))
    # displacement upward = -b/N² = i*C/N.
    return (1j*C/N).real, np.abs(C)/N

def centroid(energy,size):
    out=[]
    for d,L in enumerate(size):
        e=energy.sum(axis=tuple(i for i in range(3) if i!=d))
        theta=np.arange(len(e))*2*np.pi/len(e)
        out.append(float(np.angle(np.sum(e*np.exp(1j*theta)))%(2*np.pi)*L/(2*np.pi)-L/2))
    return np.array(out)

def diagnostics(model,t,N=1.):
    u,b=state(model,t,N)
    A,w,p,cg,k=model
    E=np.sum(np.abs(u)**2)+np.sum(np.abs(b/N)**2)
    div=np.max(np.abs(np.sum(k*u,axis=0)))/np.max(np.abs(u))
    # actual phase averaged energy density (not amplitude only)
    U=np.fft.ifftn(u,axes=(1,2,3)); B=np.fft.ifftn(b)
    e=np.sum(np.abs(U)**2,axis=0)+np.abs(B/N)**2
    return float(E/(4*A.size**2)),float(div),e

def rk4_error(steps,T=20.,N=1.):
    # independent integration of pressure-projected equations on sampled modes.
    k=np.array([[1.,0.,-1.4],[1.5,.3,-.9],[.6,-.4,2.]])
    P=np.eye(3)[None]-k[:,:,None]*k[:,None,:]/np.sum(k*k,axis=1)[:,None,None]
    pe=P[:,:,2]; q=np.linalg.norm(pe,axis=1); w=N*q
    u0=pe/q[:,None]; b0=np.full(3,-1j*N)
    x=np.concatenate([u0,b0[:,None]],axis=1).astype(complex)
    def f(v): return np.concatenate([pe*v[:,3,None],(-N*N*v[:,2])[:,None]],axis=1)
    h=T/steps
    for _ in range(steps):
        a=f(x);b=f(x+h*a/2);c=f(x+h*b/2);d=f(x+h*c);x+=h*(a+2*b+2*c+d)/6
    exact=np.concatenate([u0,b0[:,None]],axis=1)*np.exp(-1j*w*T)[:,None]
    return float(np.max(np.abs(x-exact)))

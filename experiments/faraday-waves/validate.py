"""Independent CPU oracle for GPU surface geometry and refracted irradiance."""
from __future__ import annotations
import json,math,sys
from pathlib import Path
import numpy as np

def geometry(data,xy,frame,mode):
    xy=np.asarray(xy,dtype=float);L=data['tank']['length']
    modes=np.array(data['modes']);m,n=modes[:,0]*np.pi,modes[:,1]*np.pi
    q=np.array(data['systems'][mode]['q_um'][frame])*1e-6/L
    cx,sx=np.cos(xy[:,0,None]*m),np.sin(xy[:,0,None]*m)
    cz,sz=np.cos(xy[:,1,None]*n),np.sin(xy[:,1,None]*n)
    h=(cx*cz)@q;dyx=-(sx*cz)@(q*m);dyz=-(cx*sz)@(q*n)
    normal=np.column_stack([-dyx,np.ones_like(h),-dyz]);normal/=np.linalg.norm(normal,axis=1)[:,None]
    return np.column_stack([xy[:,0]-.5,h,xy[:,1]-.5]),normal

def ray_map(data,xy,frame,mode):
    pos,n=geometry(data,xy,frame,mode)
    eta=1/1.333;ci=n[:,1];ct=np.sqrt(1-eta**2*(1-ci**2))
    ray=np.column_stack([np.zeros_like(ci), -eta*np.ones_like(ci),np.zeros_like(ci)])+(eta*ci-ct)[:,None]*n
    depth=data['tank']['depth']/data['tank']['length']
    chord=(-depth-pos[:,1])/ray[:,1]
    dest=pos[:,[0,2]]+ray[:,[0,2]]*chord[:,None]+.5
    F=.5*(((ci-1.333*ct)/(ci+1.333*ct))**2+((1.333*ci-ct)/(1.333*ci+ct))**2)
    flux=(1-F[:,None])*np.exp(-np.array([18.,5.,2.])[None,:]*chord[:,None]*data['tank']['length'])
    return dest,flux

def jacobian(data,xy,frame,mode,eps=1e-5):
    dx=(ray_map(data,xy+[eps,0],frame,mode)[0]-ray_map(data,xy-[eps,0],frame,mode)[0])/(2*eps)
    dz=(ray_map(data,xy+[0,eps],frame,mode)[0]-ray_map(data,xy-[0,eps],frame,mode)[0])/(2*eps)
    J=np.stack([dx,dz],axis=-1)
    return J,np.linalg.det(J)

def independent_irradiance(data,xy,frame,mode):
    src=xy.copy()
    for i in range(7):
        dest,flux=ray_map(data,src,frame,mode)
        J,det=jacobian(data,src,frame,mode)
        if np.min(det)<=0:raise ValueError('folded optical map')
        src-=np.linalg.solve(J,(dest-xy)[...,None])[...,0]
    dest,flux=ray_map(data,src,frame,mode);_,det=jacobian(data,src,frame,mode)
    if np.max(abs(dest-xy))>1e-8:raise ValueError('inverse mapping failed')
    return flux/det[:,None],float(np.min(det))

def audit(data,out):
    out=Path(out);evidence={}
    # CPU mesh and actual GPU transform feedback from identical native vertex grid.
    capture=json.loads((out/'capture.json').read_text());N=capture['info'].get('mesh',128);grid=np.linspace(0,1,N+1);X,Z=np.meshgrid(grid,grid);xy=np.column_stack([X.ravel(),Z.ravel()])
    for file in out.glob('tf-*.bin'):
        _,mode,fr=file.stem.split('-');frame=int(fr)
        a=np.fromfile(file,np.float32).reshape(-1,6);p,n=geometry(data,xy,frame,mode)
        assert a.shape==(len(xy),6)
        pos=float(np.max(abs(a[:,:3]-p)));norm=float(np.max(abs(a[:,3:]-n)))
        if pos>2e-7 or norm>2e-5:raise RuntimeError('GPU transform mismatch')
        evidence[file.stem]=dict(max_position_error_tank_units=pos,max_normal_component_error=norm,vertices=len(xy))
    for file in out.glob('caustic-*.bin'):
        frame=int(file.stem.split('-')[1]);mode='supercritical'
        a=np.fromfile(file,np.float32).reshape(256,256,4)
        if not np.isfinite(a).all() or np.min(a[:,:,:3])<=0:raise RuntimeError('bad irradiance')
        # All mesh triangles must be orientation-preserving. Bound covers actual
        # rendered piecewise-linear map; does not assert continuous global proof.
        hit,flux=ray_map(data,xy,frame,mode)
        hit=hit.reshape(N+1,N+1,2);fl=flux.reshape(N+1,N+1,3)
        def cross(a,b):return a[...,0]*b[...,1]-a[...,1]*b[...,0]
        u=hit[:-1,:-1];v=hit[:-1,1:];w=hit[1:,:-1];t=hit[1:,1:]
        d=np.r_[cross(v-u,w-u).ravel(),cross(t-w,t-v).ravel()]*N*N
        # second triangle oriented [v,w,t] actually positive with t-w, t-v.
        # In the chosen coordinates, cross(t-w,t-v)>0.
        if np.min(d)<=0:raise RuntimeError('folded mesh')
        if np.max(abs(hit[[0,-1],:,1]-np.array([0.,1.])[:,None]))>1e-6 or np.max(abs(hit[:,[0,-1],0]-np.array([0.,1.])[None,:]))>1e-6:raise RuntimeError('boundary flux leak')
        power_expected=(((fl[:-1,:-1]+fl[:-1,1:]+fl[1:,:-1])/3+(fl[:-1,1:]+fl[1:,:-1]+fl[1:,1:])/3).sum((0,1))/(2*N*N))
        power_gpu=a[:,:,:3].mean((0,1));power_error=float(np.max(abs(power_gpu/power_expected-1)))
        # Independent continuous inverse at interior pixel centres, no GPU inputs.
        inds=np.arange(12,244,9);x,z=np.meshgrid(inds,inds);ix=x.ravel();iz=z.ravel()
        pts=np.stack([(ix+.5)/256,(iz+.5)/256],axis=-1)
        reference,det=independent_irradiance(data,pts,frame,mode)
        err=abs(a[iz,ix,:3]/reference-1)
        if power_error>.001 or float(np.percentile(err,95))>.0025 or np.max(err)>.004:raise RuntimeError('irradiance mismatch')
        evidence[file.stem]=dict(min_triangle_jacobian=float(np.min(d)),max_triangle_jacobian=float(np.max(d)),min_sampled_continuous_jacobian=det,power_expected=power_expected.tolist(),gpu_mean=power_gpu.tolist(),relative_power_error=power_error,independent_pixel_samples=len(pts),p95_rel_error=float(np.percentile(err,95)),max_rel_error=float(np.max(err)),coverage=float(np.mean(a[:,:,3]>.5)),green_p01_p99=np.percentile(a[:,:,1],[1,99]).tolist())
    return evidence

if __name__=='__main__':
    data=json.loads(Path(sys.argv[1]).read_text());out=Path(sys.argv[2]);e=audit(data,out);(out/'oracle.json').write_text(json.dumps(e,indent=2));print(json.dumps(e,indent=2))

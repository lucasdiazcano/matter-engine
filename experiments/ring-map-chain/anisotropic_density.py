"""Fixed-footprint anisotropic quadrature for a stretched pigment field.
Analytic material Jacobian proxy from neighboring display samples.
Only display reconstruction; no changes to solved scalar.
"""
from mip_density import material_coords
import numpy as np
from scipy.ndimage import map_coordinates

def anisotropic_sample(atlas,p,max_taps=5):
    c=material_coords(p)
    n=atlas.shape[-1]; scale=(n-1)/2
    # Retain largest material-space derivative direction and two runner-ups.
    # Rectangular footprint integration in compressed directions.
    norms=[];derivs=[]
    for axis in (1,2,3):
        d=np.gradient(c,axis=axis,edge_order=1)
        norms.append(np.sqrt(np.sum(d*d,axis=0))*scale)
        derivs.append(d)
    # Active potential region expanded by max half-footprint along each component.
    extent=.5*sum(np.abs(d) for d in derivs)
    mask=np.all(np.abs(c)<=1+extent,axis=0)
    if not mask.any():return np.zeros((2,)+mask.shape,np.float32),{}
    c0=c[:,mask].copy()
    N=np.stack([x[mask] for x in norms])
    D=np.stack([d[:,mask] for d in derivs])
    # dominant and second largest columns; integrate first axis with up to 5 midpoint taps.
    order=np.argsort(N,axis=0)
    ix=np.arange(N.shape[1]);a=order[2];b=order[1]
    va=D[a,:,ix].T;vb=D[b,:,ix].T
    na=N[a,ix];nb=N[b,ix]
    # Two-dimensional anisotropic quadrature only where both columns exceed 2 texels.
    # Discrete groups make sampling cost bounded and deterministic.
    count_a=np.clip(np.ceil(na).astype(int),1,max_taps)
    count_b=np.where(nb>2.5,3,np.where(nb>1.5,2,1))
    out=np.zeros((2,N.shape[1]),np.float32)
    for ma in range(1,max_taps+1):
        for mb in range(1,4):
            take=(count_a==ma)&(count_b==mb)
            if not take.any():continue
            c1=c0[:,take];d1=va[:,take];d2=vb[:,take]
            val=np.zeros((2,take.sum()),np.float32)
            for j in range(ma):
                for k in range(mb):
                    pos=(c1+d1*((j+.5)/ma-.5)+d2*((k+.5)/mb-.5)+1)*scale
                    for i in range(2):
                        val[i]+=map_coordinates(atlas[i],pos,order=1,mode='constant',cval=0,prefilter=False)
            out[:,take]=val/(ma*mb)
    result=np.zeros((2,)+mask.shape,np.float32);result[:,mask]=out
    return result,{'active_voxels':int(mask.sum()),'mean_samples':float(np.mean(count_a*count_b)),'max_samples':int(np.max(count_a*count_b))}
if __name__=='__main__':
    from billow_ring import *
    from chain import compose,lip_bound
    chain=[]
    for path in sorted(Path('billow_renders').glob('submap-*.npy')):
        a,b=map(int,path.stem.split('-')[1:]);d=np.load(path)
        if b<=35:chain.append((a,b,d,lip_bound(d)))
    assert chain[-1][1]==35
    atlas=np.array(original_atlas(144),np.float32);P=viewgrid(160)
    mp=compose(chain,P);raw=cloud_sample(atlas,mp);aa,stats=anisotropic_sample(atlas,mp)
    panels=[render(q[0]*1.2,q[1]*1.2,'sculpt').resize((600,600),Image.Resampling.LANCZOS) for q in (raw,aa)]
    im=Image.new('RGB',(1200,620),(4,8,15));draw=ImageDraw.Draw(im)
    for i,p in enumerate(panels):
        im.paste(p,(i*600,20));draw.text((i*600+12,4),('Raw material','Directional footprint quadrature')[i],fill=(230,235,243))
    im.save('anisotropic-comparison.png')
    print(stats,flush=True)
    Path('anisotropic-stats.json').write_text(json.dumps(stats,indent=2))

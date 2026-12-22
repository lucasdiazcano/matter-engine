"""Positive density prefilter for compressed material footprints.
Display only; never used to alter conservation diagnostics or flow dynamics.
"""
import numpy as np
from scipy.ndimage import gaussian_filter,map_coordinates
from billow_ring import cloud_sample
def build_mips(atlas):
    levels=[atlas]
    while levels[-1].shape[-1]>18:
        a=levels[-1];n=a.shape[-1];m=n//2
        # map endpoint-aligned prior atlas coordinates onto the new lattice
        axis=np.linspace(0,n-1,m,dtype=np.float32)
        g=np.array(np.meshgrid(axis,axis,axis,indexing='ij'))
        b=np.array([map_coordinates(gaussian_filter(c,.85,mode='constant',cval=0),g,order=1,mode='constant',cval=0,prefilter=False) for c in a],np.float32)
        levels.append(b)
    return levels

def material_coords(p,scale=1.62):
    x,y,z=p
    return np.array([(z-np.pi)/scale,(y-np.pi+.90)/scale,(x-np.pi)/scale],np.float32)

def estimate_lod(coord,n):
    # max column norm is an inexpensive isotropic footprint proxy.
    # It underestimates full singular value by at most sqrt(3).
    footprint=np.zeros(coord.shape[1:],np.float32)
    for axis in (1,2,3):
        d=np.gradient(coord,axis=axis,edge_order=1)*(n-1)/2
        d2=np.sqrt(np.sum(d*d,axis=0))
        np.maximum(footprint,d2,out=footprint)
    return np.maximum(np.log2(np.maximum(footprint,1.0)),0.)

def filtered_sample(levels,p):
    c=material_coords(p);lod=estimate_lod(c,levels[0].shape[-1]);lod=np.clip(lod,0,len(levels)-1)
    lo=np.floor(lod).astype(np.int8);f=lod-lo;out=np.zeros((2,)+lo.shape,np.float32)
    for level,a in enumerate(levels):
        # Blend adjacent mip levels; all density remains nonnegative.
        weight=np.where(lo==level,1-f,0)+np.where(lo+1==level,f,0)
        mask=weight>0
        if not mask.any():continue
        coords=(c[:,mask]+1)*(a.shape[-1]-1)/2
        for i in range(2):
            out[i,mask]+=weight[mask]*map_coordinates(a[i],coords,order=1,mode='constant',cval=0,prefilter=False)
    return out,lod
if __name__=='__main__':
    from billow_ring import *
    from chain import compose,lip_bound
    chain=[]
    for path in sorted(Path('billow_renders').glob('submap-*.npy')):
        a,b=map(int,path.stem.split('-')[1:]);d=np.load(path)
        if b<=35:chain.append((a,b,d,lip_bound(d)))
    assert chain[-1][1]==35
    atlas=np.array(original_atlas(144),np.float32);P=viewgrid(160)
    mp=compose(chain,P)
    raw=cloud_sample(atlas,mp);fm,lod=filtered_sample(build_mips(atlas),mp)
    panels=[render(q[0]*1.2,q[1]*1.2,'sculpt').resize((600,600),Image.Resampling.LANCZOS) for q in (raw,fm)]
    im=Image.new('RGB',(1200,620),(4,8,15));draw=ImageDraw.Draw(im)
    for i,p in enumerate(panels):
        im.paste(p,(i*600,20));draw.text((i*600+12,4),('No material LOD','Footprint-prefiltered material')[i],fill=(230,235,243))
    im.save('mip-comparison.png')
    mask=raw.sum(axis=0)>.01
    print('visible lod',np.quantile(lod[mask],[.5,.9,.99]),'min',fm.min())

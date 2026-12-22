"""Same high detail cloud atlas in an authored shear vs physically solved ring.
A visual witness of coupling (prescribed pigment -> resolved velocity, no feedback).
"""
from ring import *
from flowmap import initial as original_atlas
from chain import append_interval,compose,lip_bound

def cloud_sample(atlas,p,scale=1.62):
    x,y,z=p
    # prior atlas convention [depth, up, right]
    n=atlas.shape[-1]
    coord=np.array([(z-np.pi)/scale,(y-np.pi+.90)/scale,(x-np.pi)/scale],np.float32)
    return np.array([map_coordinates(c,(coord+1)*(n-1)/2,order=1,mode='constant',cval=0.,prefilter=False) for c in atlas],np.float32)

def prescribed_coords(p,t,scale=1.62):
    x,y,z=np.array([(p[0]-np.pi)/scale,(p[1]-np.pi+.90)/scale,(p[2]-np.pi)/scale],np.float32)
    for k in reversed(range(3)):
        a=.035*(k+1)*np.sin(t*(.7+.13*k))
        b=.045*np.sin(t*(1.1-.15*k));c=.05*np.sin(t*(.55+.18*k))
        z-=c*np.sin((4.2+3*k)*x +(3+2*k)*y+.6*k)
        y-=b*np.sin((4+2*k)*x-(3.1+2*k)*z+1.4*k)
        x-=a*np.sin((4.5+2*k)*y+(3+3*k)*z+.5*k)
    return np.array([x*scale+np.pi,y*scale+np.pi-.9,z*scale+np.pi],np.float32)

def viewgrid(view=160,angle=15):
    x=np.linspace(-1.78,1.78,view,dtype=np.float32)
    y=np.linspace(-2.05,1.95,view,dtype=np.float32)
    z=np.linspace(-2.1,2.1,view,dtype=np.float32)
    Z,Y,X=np.meshgrid(z,y,x,indexing='ij')
    a=np.deg2rad(angle)
    return np.array([X+np.pi,Y*np.cos(a)-Z*np.sin(a)+np.pi,Y*np.sin(a)+Z*np.cos(a)+np.pi],np.float32)

def run_billow():
    n=48;m=56;dt=.04;steps=60;output_every=5;block=10
    v=initial_velocity(n);coeff=[prefilter(v.inverse(v.u))];xm=grid(m);chain=[];anchor=0
    atlas=np.array(original_atlas(144),np.float32);P=viewgrid(160)
    massgrid=grid(112)
    fine_grid=grid(96);ring_atlas=initial_dye(96);ring_mass=ring_atlas.mean(axis=(1,2,3),dtype=np.float64)
    m0=cloud_sample(atlas,massgrid).mean(axis=(1,2,3),dtype=np.float64)
    out=Path('billow_renders');out.mkdir(exist_ok=True)
    rows=[];t0=time.perf_counter()
    for k in range(steps+1):
        if k:
            v.step(dt);coeff.append(prefilter(v.inverse(v.u)))
        if k%output_every:continue
        if k:
            append_interval(chain,coeff,anchor,k,xm,dt);anchor=k
        # Actual chain remains separate; composed coarse samples only diagnostic.
        d=compose(chain,xm)-xm
        jac=jacobian(d)
        # corrected map only as diagnostic; preserve raw passive scalar, no renormalization.
        row={'step':k,'time':k*dt,'min_jac':float(jac.min()),'det_rms':float(np.sqrt(np.mean((jac-1)**2))),'coarse_composition_fold_fraction':float(np.mean(jac<=0)), 'submaps':len(chain),'max_submap_lipschitz':max((row[3] for row in chain),default=0.)}
        if k%15==0:
            mp=compose(chain,massgrid)
            q=cloud_sample(atlas,mp);row['mass_error']=((q.mean(axis=(1,2,3),dtype=np.float64)-m0)/m0).tolist()
            row['edge_fraction']=float(sum(x.sum() for x in (q[:,0],q[:,-1],q[:,:,0],q[:,:,-1],q[:,:,:,0],q[:,:,:,-1]))/q.sum())
            ring=sample(ring_atlas,compose(chain,fine_grid),order=1)
            row['same_ring_material']=diagnostic(ring,ring_mass)
            camera(ring).save(out/f'chain-ring-{k:03d}.png')
        rows.append(row)
        if k:
            for a,b,sub,bound in chain:
                p=out/f'submap-{a:03d}-{b:03d}.npy'
                if not p.exists():np.save(p,sub)
        old=cloud_sample(atlas,prescribed_coords(P,k*dt));new=cloud_sample(atlas,compose(chain,P))
        panels=[render(q[0]*1.2,q[1]*1.2,'sculpt').resize((600,600),Image.Resampling.LANCZOS) for q in (old,new)]
        im=Image.new('RGB',(1200,620),(4,8,15));dr=ImageDraw.Draw(im)
        for i,im0 in enumerate(panels):
            im.paste(im0,(i*600,20));dr.text((i*600+10,4),('Prescribed volume-preserving shear','Solved vortex-ring advected material')[i],fill=(235,239,245))
        im.save(out/f'{k//output_every:03d}.png')
        print(row,flush=True)
    # Independent direct traces at random locations.
    rng=np.random.default_rng(77);pts=rng.uniform(0,L,size=(3,10000)).astype(np.float32)
    den=ring.sum(axis=0).ravel().astype(np.float64);sel=rng.choice(len(den),size=5000,p=den/den.sum());dye_pts=fine_grid.reshape(3,-1)[:,sel];pts=np.concatenate((pts,dye_pts),axis=1)
    pp=pts.copy()
    for j in range(steps,0,-1):pp=depart(coeff[j-1],coeff[j],pp,dt)
    pred=compose(chain,pts)
    e=np.linalg.norm(pred-pp,axis=0)
    Path('billow_metrics.json').write_text(json.dumps({'elapsed_s':time.perf_counter()-t0,'rows':rows,'characteristic_rms':float(np.sqrt(np.mean(e*e))),'characteristic_p99':float(np.quantile(e,.99)),'material_error_rms':float(np.sqrt(np.mean(e[10000:]**2)))},indent=2))
if __name__=='__main__':run_billow()

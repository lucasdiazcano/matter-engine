"""Every displayed frame uses an actual solved-time partial submap, never
frame interpolation. Keep complete certified intervals discrete."""
from billow_ring import *
from chain import append_interval,compose,lip_bound
from anisotropic_density import anisotropic_sample
import subprocess
def run():
    n=48;m=56;dt=.04;steps=60
    v=initial_velocity(n);co=[prefilter(v.inverse(v.u))]
    for i in range(steps):
        v.step(dt);co.append(prefilter(v.inverse(v.u)))
    allmaps=[]
    for file in sorted(Path('billow_renders').glob('submap-*.npy')):
        a,b=map(int,file.stem.split('-')[1:]);d=np.load(file);bound=lip_bound(d)
        assert bound<.8;allmaps.append((a,b,d,bound))
    assert allmaps[-1][1]==steps
    atlas=np.array(original_atlas(144),np.float32);P=viewgrid(128);X=grid(m)
    out=Path('native_frames');out.mkdir(exist_ok=True)
    start=time.perf_counter();rows=[]
    # 25fps matches physical simulation step (nondimensional time scaled 1:1 for witness).
    for k in range(steps+1):
        cmap=[row for row in allmaps if row[1]<=k]
        anchor=cmap[-1][1] if cmap else 0
        if k>anchor:append_interval(cmap,co,anchor,k,X,dt)
        mapped=compose(cmap,P)
        q,ss=anisotropic_sample(atlas,mapped)
        # actual output at each native time; same camera and optics.
        image=render(q[0]*1.2,q[1]*1.2,'sculpt').resize((600,600),Image.Resampling.LANCZOS)
        image.save(out/f'{k:03d}.png')
        rows.append({'frame':k,'t':k*dt,'submaps':len(cmap),'max_bound':max((r[3] for r in cmap),default=0),**ss})
        if k%10==0:print(k,time.perf_counter()-start,flush=True)
    Path('native-motion-metrics.json').write_text(json.dumps({'elapsed_s':time.perf_counter()-start,'rows':rows},indent=2))
if __name__=='__main__':run()

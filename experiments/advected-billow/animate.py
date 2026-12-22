from flowmap import *
import subprocess
N=192;count=48
a,b=initial(N);ma=float(a.sum());mb=float(b.sum())
s=time.perf_counter()
out=O/'billow-preview.mp4'
proc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','720x720','-r','24','-i','-','-an','-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p','-threads','2',str(out)],stdin=subprocess.PIPE)
stats=[]
for i,t in enumerate(np.linspace(0,2.2,count)):
 aa,bb=frame(a,b,t);im=render(aa,bb,'sculpt')
 proc.stdin.write(im.tobytes())
 if i in (0,16,32,47):im.save(O/f'preview-{i:02d}.png')
 den=aa+bb
 boundary=sum(float(x.sum()) for x in (den[0],den[-1],den[:,0],den[:,-1],den[:,:,0],den[:,:,-1]))
 stats.append(dict(frame=i,t=float(t),mass_relative=[float(aa.sum()/ma-1),float(bb.sum()/mb-1)],boundary_fraction=boundary/float(den.sum())))
proc.stdin.close();assert proc.wait()==0
(O/'preview-stats.json').write_text(json.dumps(dict(N=N,seconds=time.perf_counter()-s,stats=stats),indent=2))

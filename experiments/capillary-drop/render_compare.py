from droplet import *
from PIL import Image,ImageDraw,ImageFont
import subprocess,time,json
from pathlib import Path
W,H=960,600
N=144;fps=24; slowdown=48
a,b=Drop(),Drop(mu=.02)
def font(n,bold=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf',n)
def draw(frame):
    t=frame/fps/slowdown
    im=Image.new('RGB',(W,H),(6,11,21)); d=ImageDraw.Draw(im)
    d.text((28,18),'CAPILLARY OSCILLATION',font=font(22,True),fill='#eaf3ff')
    d.text((28,48),'Same surface tension, density and initial deformation • different viscosity',font=font(14),fill='#8ba8c4')
    for i,dr in enumerate((a,b)):
        x=28+480*i
        arr=render(dr.axes(t),480)
        im.paste(Image.fromarray(arr).resize((422,422),Image.Resampling.LANCZOS),(x,82))
        d.text((x,512),f'{dr.mu*1000:.0f} mPa·s',font=font(18,True),fill=['#8bd8ff','#f2c78e'][i])
        d.text((x,538),f'Damping time {1000/dr.beta:.1f} ms',font=font(13),fill='#adc3d9')
        d.text((x,557),f'Axis ratio {dr.axes(t)[1]/dr.axes(t)[0]:.3f}',font=font(12),fill='#adc3d9')
    d.text((680,18),f'{t*1000:5.1f} ms  •  48× slow motion',font=font(13),fill='#ffdfad')
    return im
if __name__=='__main__':
    start=time.perf_counter()
    p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-an','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','capillary-comparison.mp4'],stdin=subprocess.PIPE)
    for i in range(N):
        im=draw(i)
        if i in (0,12,48,96,143):im.save(f'comparison-{i:03}.png')
        p.stdin.write(im.tobytes())
    p.stdin.close();assert p.wait()==0
    metrics={'seconds':time.perf_counter()-start,'frames':N,'slowdown':slowdown,'main_cases':[{'mu':x.mu,'Oh':x.oh,'frequency_hz':x.omega/(2*math.pi),'tau_s':1/x.beta,'max_volume_error':max(abs(np.prod(x.axes(t))-1) for t in np.linspace(0,.125,1000)),'end_envelope_ratio':math.exp(-x.beta*.125)} for x in (a,b)]}
    print(metrics);Path('metrics.json').write_text(json.dumps(metrics,indent=2))

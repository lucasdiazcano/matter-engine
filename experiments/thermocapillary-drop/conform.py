"""Encode consecutive native optical and analytic replay images, no interpolation."""
import pathlib,subprocess,json,hashlib
import numpy as np
from PIL import Image
results={}
for tag in ['H','V']:
    seq=pathlib.Path(f'final-{tag}');seq.mkdir(exist_ok=True)
    sources=[]
    for half in range(2):
        d=pathlib.Path(tag if half==0 else tag+'-slice')
        for j in range(121):
            f=d/f'{tag}-{"slice-" if half else ""}{j:03d}.png';assert f.is_file()
            dest=seq/f'{half*121+j:03d}.png'
            if dest.exists():dest.unlink()
            # generated same filesystem; hard link does not alter original
            dest.hardlink_to(f);sources.append(f)
    out=pathlib.Path(f'Thermocapillary-Drop-{tag}.mp4')
    subprocess.run(['ffmpeg','-v','error','-y','-framerate','24','-i',str(seq/'%03d.png'),'-c:v','libx264','-threads','2','-preset','fast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(out)],check=True)
    meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=width,height,avg_frame_rate,nb_frames,duration','-of','json',str(out)]))['streams'][0]
    assert int(meta['nb_frames'])==242 and meta['avg_frame_rate']=='24/1' and (meta['width'],meta['height'])==((1920,1080) if tag=='H' else (1080,1920))
    # Crop interior central area excluding title, footer, time. Includes
    # actual dye and probe movement. Separate uniqueness for both segments.
    crop='crop=1300:580:310:250' if tag=='H' else 'crop=810:1100:135:430'
    def hashes(filter=None):
        cmd=['ffmpeg','-v','error','-i',str(out)]
        if filter:cmd+=['-vf',filter]
        cmd+=['-f','framemd5','-']
        return [x.rsplit(',',1)[1].strip() for x in subprocess.check_output(cmd,text=True).splitlines() if not x.startswith('#')]
    h=hashes();g=hashes(crop)
    assert len(h)==len(g)==242 and len(set(g[:121]))==len(set(g[121:]))==121
    # Content retention from native images to decoded H264.
    log=f'ssim-{tag}.log'
    subprocess.run(['ffmpeg','-v','error','-framerate','24','-i',str(seq/'%03d.png'),'-i',str(out),
      '-filter_complex',f'[0:v]format=yuv420p[ref];[1:v][ref]ssim=stats_file={log}','-an','-f','null','-'],check=True)
    ss=[float(x.split('All:')[1].split()[0]) for x in pathlib.Path(log).read_text().splitlines()]
    assert len(ss)==242 and min(ss)>.97
    results[tag]=dict(stream=meta,unique_decoded_optical=len(set(h[:121])),unique_decoded_slice=len(set(h[121:])),
      unique_interior_optical=len(set(g[:121])),unique_interior_slice=len(set(g[121:])),ssim_min=min(ss),ssim_mean=float(np.mean(ss)),
      sha256=hashlib.sha256(out.read_bytes()).hexdigest())
pathlib.Path('video-metrics.json').write_text(json.dumps(results,indent=2)+'\n');print(json.dumps(results,indent=2))

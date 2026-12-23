import json,subprocess,hashlib,math
from pathlib import Path
from PIL import Image
import numpy as np
root=Path('../evidence')
def probe(p):
    return json.loads(subprocess.check_output(['ffprobe','-v','error','-count_frames','-show_streams','-show_format','-of','json',str(p)]))
results={}
for tag,w,h in [('H',1920,1080),('V',1080,1920)]:
    b=json.loads((root/f'{tag}-browser.json').read_text())
    assert len(b['states'])==247 and not b['errors']
    assert all(s['i']==i and all(x==0 for x in s['errors']) for i,s in enumerate(b['states']))
    for i in range(1,247):
        assert all(v>=u for u,v in zip(b['states'][i-1]['front'],b['states'][i]['front']))
    # count actual captured stage differences, excluding clock / text / bars
    # use central stage crop, pixel hash and mean delta. FHD actual source.
    box=(140,365,880,900) if tag=='H' else (115,340,970,955)
    hashes=[];delta=[];prev=None
    for i in range(247):
        p=root/tag/f'{tag}-{i:03}.png';im=Image.open(p).convert('RGB');assert im.size==(w,h)
        a=np.asarray(im.crop(box),dtype=np.uint8);hashes.append(hashlib.sha256(a.tobytes()).hexdigest())
        if prev is not None:delta.append(float(np.mean(np.abs(a.astype('int16')-prev))))
        prev=a.astype('int16')
    video=root/f'Capillary-Invasion-{tag}.mp4';v=probe(video);s=v['streams'][0]
    assert (s['width'],s['height'],s['nb_read_frames'],s['r_frame_rate'])==(w,h,'247','24/1')
    r=subprocess.run(['ffmpeg','-v','error','-i',str(video),'-f','framemd5','-'],capture_output=True,text=True,check=True)
    frames=[l.split(',')[-1].strip() for l in r.stdout.splitlines() if l and not l.startswith('#')]
    assert len(frames)==247
    roi=f'crop={box[2]-box[0]}:{box[3]-box[1]}:{box[0]}:{box[1]}'
    rr=subprocess.run(['ffmpeg','-v','error','-i',str(video),'-vf',roi,'-f','framemd5','-'],capture_output=True,text=True,check=True)
    decoded_roi=[l.split(',')[-1].strip() for l in rr.stdout.splitlines() if l and not l.startswith('#')]
    assert len(decoded_roi)==247
    ssim_path=root/f'ssim-{tag}.log'
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-threads','2','-framerate','24','-i',str(root/tag/f'{tag}-%03d.png'),'-i',str(video),'-lavfi',f'[0:v]format=yuv420p[ref];[1:v][ref]ssim=stats_file={ssim_path}','-f','null','-'],check=True)
    ssim=[float(l.split('All:')[1].split()[0]) for l in ssim_path.read_text().splitlines()]
    assert len(ssim)==247
    results[tag]={'width':w,'height':h,'frames':len(frames),'duration':float(v['format']['duration']),'unique_decoded_frames':len(set(frames)),
      'unique_geometry_roi_raw_frames':len(set(hashes)),'unique_geometry_roi_decoded_frames':len(set(decoded_roi)),'min_ssim':min(ssim),'min_geometry_roi_mean_rgb_delta':min(delta),'capture_median_ms':float(np.median(b['times'])),'draw_calls_max_per_view':max(max(s['calls']) for s in b['states']),
      'sha256':hashlib.sha256(video.read_bytes()).hexdigest(),'bytes':video.stat().st_size}
    # six real decoded frames incl initial, peak discrepancy and final
    out=root/f'decoded-{tag}';out.mkdir(exist_ok=True)
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(video),'-vf',"select='eq(n,0)+eq(n,25)+eq(n,68)+eq(n,110)+eq(n,175)+eq(n,246)'",'-fps_mode','vfr',str(out/'%02d.png')],check=True)
    contact=Image.new('RGB',(1200,660 if tag=='H' else 1066),'#070d16')
    cw=400;ch=330 if tag=='H' else 533
    for i,p in enumerate(sorted(out.glob('*.png'))):
        im=Image.open(p);im.thumbnail((cw-4,ch-4));contact.paste(im,((i%3)*cw+(cw-im.width)//2,(i//3)*ch+(ch-im.height)//2))
    contact.save(root/f'Decoded-{tag}-contact.jpg',quality=92)
(root/'video-metrics.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))

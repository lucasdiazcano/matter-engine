import json,subprocess,re,statistics
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import numpy as np
out={}
for k in ['col','plate0','plate1']:
    video=f'growth-{k}.mp4'
    s=json.loads(subprocess.check_output(['ffprobe','-v','error','-count_frames','-show_streams','-of','json',video]))['streams'][0]
    assert s['nb_read_frames']=='48' and s['avg_frame_rate']=='24/1' and float(s['duration'])==2
    md5=subprocess.check_output(['ffmpeg','-v','error','-i',video,'-f','framemd5','-']).decode()
    hashes=[x.split(',')[-1].strip() for x in md5.splitlines() if not x.startswith('#')]
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',video,'-f','rawvideo','-pix_fmt','rgb24','-'])
    a=np.frombuffer(raw,np.uint8).reshape(48,480,480,3)
    im=Image.new('RGB',(900,900),(12,18,29)); dr=ImageDraw.Draw(im)
    for j,i in enumerate([0,6,12,18,24,30,36,42,47]):
     x=(j%3)*300;y=j//3*300
     dr.text((x+8,y+4),f'{k} | frame {i:02}',fill=(240,245,250))
     im.paste(Image.fromarray(a[i]).resize((300,278),Image.Resampling.LANCZOS),(x,y+22))
    im.save(f'decoded-{k}.png')
    rows=re.findall(r'FRAME (\d+) t=(\d+) cells=(\d+) tris=(\d+) export_s=([.\d]+)',Path(f'mesh-{k}.log').read_text())
    assert len(rows)==48
    count=[int(x[2]) for x in rows]
    assert all(b>=a for a,b in zip(count,count[1:]))
    hit=re.findall(r'hits (\d+) insideMiss (\d+) mediumMismatch (\d+)',Path(f'trace-{k}.log').read_text())
    assert len(hit)>=48;hit=hit[-48:]
    hit=np.array(hit,dtype=np.int64);hh,mm,mis=hit.sum(axis=0)
    out[k]={'decoded_frames':len(hashes),'distinct_decoded':len(set(hashes)),'distinct_growth_states':len(set(count)),'duration_s':2,'fps':24,
        'start_cells':count[0],'end_cells':count[-1],'median_mesh_export_s':statistics.median(float(x[4]) for x in rows),
        'intersections':int(hh),'inside_miss_rate':float(mm/hh),'initial_medium_mismatch_rate':float(mis/hh)}
Path('motion-metrics.json').write_text(json.dumps(out,indent=2))
print(json.dumps(out,indent=2))

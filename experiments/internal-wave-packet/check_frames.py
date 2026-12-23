import json,hashlib,struct, pathlib,subprocess
import numpy as np
from PIL import Image
D=pathlib.Path('data'); direc=np.array([-.4,1.,.24]);direc/=np.linalg.norm(direc)
right=np.cross(direc,[0,0,1]);right/=np.linalg.norm(right);up=np.cross(right,direc);up/=np.linalg.norm(up)
proj={tag:[] for tag in ['H','V']}
for f in sorted(D.glob('*.mesh')):
    raw=f.read_bytes();o=0;vs=[]
    for _ in range(2):
        n,m=struct.unpack_from('<II',raw,o);o+=8
        v=np.frombuffer(raw,'<f4',n*3,o).reshape(n,3);o+=n*24+m*4
        vs.append(v)
    assert o==len(raw)
    v=np.concatenate(vs)
    for tag,asp,zoom,z in [('H',16/9,6.7,-.65),('V',9/16,11.4,0)]:
        q=v-[0,0,z];x=q@right/(zoom*asp);y=q@up/zoom
        proj[tag].append([float(x.min()),float(x.max()),float(y.min()),float(y.max())])
out={}
for tag,ps in proj.items():
    a=np.array(ps)
    # geometry, not text; normalized device boundaries
    out[tag]={'projected_bounds_ndc':[float(a[:,0].min()),float(a[:,1].max()),float(a[:,2].min()),float(a[:,3].max())],
      'min_margin_ndc':float(1-np.max(abs(a)))}
    assert out[tag]['min_margin_ndc']>.05
    path=f'Internal-Waves-{tag}.mp4'
    meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=width,height,avg_frame_rate,nb_frames,duration','-of','json',path]))['streams'][0]
    assert int(meta['nb_frames'])==121 and meta['avg_frame_rate']=='24/1'
    wh=(int(meta['width']),int(meta['height']));assert wh==((1920,1080) if tag=='H' else (1080,1920))
    # Exclude all title and timer text: crop a central geometry region.
    crop='crop=960:540:480:270' if tag=='H' else 'crop=850:950:115:480'
    def hashes(filter):
        cmd=['ffmpeg','-v','error','-i',path]
        if filter:cmd += ['-vf',filter]
        cmd += ['-f','framemd5','-']
        return [s.rsplit(',',1)[1].strip() for s in subprocess.check_output(cmd,text=True).splitlines() if not s.startswith('#')]
    full=hashes(None); cropped=hashes(crop)
    # Independently threshold saturated geometry colors; no moving timer or marker.
    w,h=(640,360) if tag=='H' else (360,640)
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',path,'-vf',f'scale={w}:{h}','-pix_fmt','rgb24','-f','rawvideo','-'])
    rgb=np.frombuffer(raw,dtype=np.uint8).reshape(121,h,w,3).astype(np.int16)
    r,g,b=np.moveaxis(rgb,-1,0)
    mask=((b-r>35)&(g>75))|((r-b>45)&(g>55))
    # Restrict to center field, excluding legends, title, time, UI.
    mask[:,:int(.20*h)]=False;mask[:,int(.82*h):]=False
    unique_masks=len(set(hashlib.sha256(np.packbits(a).tobytes()).hexdigest() for a in mask))
    delta=np.count_nonzero(mask[1:]!=mask[:-1],axis=(1,2))
    assert unique_masks==121 and delta.min()>10

    assert len(set(full))==len(set(cropped))==121
    out[tag].update({'stream':meta,'unique_decoded_frames':len(set(full)),'unique_cropped_frames':len(set(cropped)),'unique_color_geometry_masks':unique_masks,'min_mask_pixel_change':int(delta.min()),
                    'sha256':hashlib.sha256(pathlib.Path(path).read_bytes()).hexdigest()})
print(json.dumps(out,indent=2));pathlib.Path('video-metrics.json').write_text(json.dumps(out,indent=2))

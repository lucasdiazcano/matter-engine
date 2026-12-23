import hashlib,json,subprocess,statistics
from pathlib import Path
from PIL import Image,ImageDraw
OUT=Path('output')
def run():
    cap=json.load(open(OUT/'capture/final.json'));assert not cap['errors'];r=cap['results'];assert len(r)==288 and all(x['glError']==0 for x in r)
    results={}
    for layout in ['H','V']:
        p=OUT/f'Thermal-{layout}.mp4'
        stream=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(p)]))['streams'][0]
        assert stream['r_frame_rate']=='24/1' and stream['nb_frames']=='144' and float(stream['duration'])==6.0
        assert (stream['width'],stream['height'])==((1920,1080) if layout=='H' else (1080,1920))
        frames=subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-f','framemd5','-']).decode().splitlines()
        hashes=[l.rsplit(',',1)[-1].strip() for l in frames if not l.startswith('#')]
        assert len(hashes)==144 and len(set(hashes))==144
        groups={}
        for name in ['uniform','asymmetric']:
            a=[x for x in r if x['layout']==layout and x['name']==name];assert len(a)==72
            groups[name]={'unique_native_captures':len(set(x['sha'] for x in a)),'median_capture_ms':statistics.median(x['ms'] for x in a),'max_renderer_calls':max(x['draws'] for x in a),'max_mesh_triangles':max(x['triangles'] for x in a)}
        results[layout]={'frames':len(hashes),'unique_decoded':len(set(hashes)),'seconds':float(stream['duration']),'shape':[stream['width'],stream['height']],'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'groups':groups}
        # Sample decoded frames, not compositor source files.
        s=OUT/f'contact-{layout}.jpg'
        subprocess.run(['ffmpeg','-v','error','-y','-i',str(p),'-vf',"select='eq(n,0)+eq(n,24)+eq(n,48)+eq(n,71)+eq(n,96)+eq(n,143)',scale=480:-1,tile=3x2" if layout=='H' else "select='eq(n,0)+eq(n,24)+eq(n,48)+eq(n,71)+eq(n,96)+eq(n,143)',scale=270:-1,tile=3x2",'-frames:v','1',str(s)],check=True)
    (OUT/'media-validation.json').write_text(json.dumps(results,indent=2)+'\n');print(json.dumps(results,indent=2))
if __name__=='__main__':run()

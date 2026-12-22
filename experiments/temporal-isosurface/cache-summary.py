"""Summarize measured transport and submission cadence; never infer GPU FPS."""
import argparse,hashlib,json,statistics
from pathlib import Path
import numpy as np
from PIL import Image

def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def summarize(proof,data):
    out={'renderer':json.loads((proof/'pixels.json').read_text())['cache']['gl'],
         'clock':'30 source intervals / 96 output samples, native 96^3 fields',
         'timings':{},'pixel_checks':{}}
    for name,folder in [('desktop',proof),('mobile_emulated',proof/'mobile')]:
        rows=[]
        for x in json.loads((folder/'timing.json').read_text()):
            t=x['telemetry'];b=t['bodies'];u=t['uploads'];r=t['resources']
            field=[q for q in b if q['url'].endswith('.f16')]
            top=[q for q in b if q['url'].endswith('.u32')]
            rf=[q for q in r if q['name'].endswith('.f16')]
            dt=np.diff([q['frame'] for q in x['rows']])
            result=dict(version=x['version'],phase=x['phase'],width=x['width'],height=x['height'],
                        field_requests=len(field),field_bytes=sum(q['bytes'] for q in field),
                        topology_requests=len(top),topology_bytes=sum(q['bytes'] for q in top),
                        observed_decoded_field_bytes=sum(q['decoded'] for q in rf),
                        resource_timing_total_transfer=sum(q['transfer'] for q in r),
                        tex_image_calls=len(u),tex_image_payload_bytes=sum(q['bytes'] for q in u),
                        tex_image_js_call_ms=sum(q['ms'] for q in u),
                        field_arraybuffer_wait_ms=sum(q['ms'] for q in field),
                        first_submission_ms=x['rows'][0]['submission_ms'],
                        ready_median_ms=statistics.median(q['ready_ms'] for q in x['rows']),
                        raf_submission_interval_median_ms=float(np.median(dt)),
                        raf_submission_interval_p95_ms=float(np.percentile(dt,95)))
            assert result['field_bytes']==result['observed_decoded_field_bytes']==result['tex_image_payload_bytes']
            rows.append(result)
        for x in rows:
            expected={'baseline':{'forward':88473600,'seek':141557760,'warm':0},'cache':{'forward':53084160,'seek':123863040,'warm':0}}[x['version']][x['phase']]
            assert x['field_bytes']==expected
        out['timings'][name]=rows
        p=json.loads((folder/'pixels.json').read_text());matches=[]
        for i,(a,b) in enumerate(zip(p['baseline']['checks'],p['cache']['checks'],strict=True)):
            before=folder/f'baseline-{i}.png';after=folder/f'cache-{i}.png'
            assert a['png']==b['png']==sha(before)==sha(after)
            assert a['tf']==b['tf'] and a['triangles']==b['triangles']
            im0=np.asarray(Image.open(before));im1=np.asarray(Image.open(after));assert np.array_equal(im0,im1)
            matches.append(dict(sample=a['opt']['sample'],pair=a['opt']['pair'],alpha=a['opt']['alpha'],
                                png_sha256=a['png'],transform_feedback_sha256=a['tf'],triangles=a['triangles']))
        out['pixel_checks'][name]=matches
    out['regression']=json.loads((proof/'regression.json').read_text())
    out['solver']=json.loads((data.parent/'snapshots/timing.json').read_text())
    out['raw_field_sha256']={p.name:sha(p) for p in sorted((data/'barkley96').glob('*.f16'))}
    return out

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('proof',type=Path);p.add_argument('data',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
    a.output.write_text(json.dumps(summarize(a.proof,a.data),indent=2)+'\n')

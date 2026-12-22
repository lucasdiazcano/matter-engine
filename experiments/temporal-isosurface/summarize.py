"""Consolidate actual observed evidence; keep raw logs in the proof folder."""
import argparse,json,hashlib,numpy as np
from pathlib import Path
def main():
 ap=argparse.ArgumentParser();ap.add_argument('data',type=Path);ap.add_argument('proof',type=Path);ap.add_argument('source',type=Path);ap.add_argument('out',type=Path);a=ap.parse_args()
 p,d,src=a.proof,a.data,a.source
 def get(n):return json.loads((p/n).read_text())
 source_hashes={x.name:hashlib.sha256(x.read_bytes()).hexdigest() for x in sorted(src.glob('state-*.f32')) if 30<=int(x.stem.split('-')[1])<=60}
 source={'parameters':json.loads((src/'parameters.json').read_text()),'timing':json.loads((src/'timing.json').read_text()),'source_state_sha256':source_hashes}
 (p/'source.json').write_text(json.dumps(source,indent=2)+'\n')
 b=get('benchmark-metrics.json')['res']
 for x in b: x['median_ms']=float(np.median(x['timings']))
 s=get('stream-metrics.json')['res']
 stream_summary=[dict(mode=r['method'],median_total_ms=float(np.median([x['total_ms'] for x in r['stream']])),median_draw_ms=float(np.median([x['draw_sync_ms'] for x in r['stream']])),field_bytes=sum(x['field_bytes'] for x in r['stream']),topology_bytes=sum(x['topology_bytes'] for x in r['stream'])) for r in s]
 hd=get('motionHD-metrics.json')['res']
 motion_summary=dict(frames=len(hd),median_draw_readback_ms=float(np.median([x['timings'][0] for x in hd])),max_draw_readback_ms=max(x['timings'][0] for x in hd),draw_calls=sorted(set(x['drawCalls'] for x in hd)),triangles=[min(x['triangles'] for x in hd),max(x['triangles'] for x in hd)])
 mesh=get('mesh-audit.json');mesh.pop('rows')
 v=get('verification.json');v['indexed']=[{k:x for k,x in y.items() if k!='rows'} for y in v['indexed']]
 stor=get('storage.json');stor['topology']=[{k:x for k,x in y.items() if k!='rows'} for y in stor['topology']]
 fp=json.loads((d/'barkley96/flying-hd.json').read_text())
 flying_summary=dict(frames=len(fp),min_triangles=min(x['triangles'] for x in fp),max_triangles=max(x['triangles'] for x in fp),median_extraction_s=float(np.median([x['extract_s'] for x in fp])),median_full_s=float(np.median([x['seconds'] for x in fp])),mean_bytes=float(np.mean([x['bytes'] for x in fp])),max_grid_point_error=max(x['max_point_error'] for x in fp))
 res=dict(source=source,pack=json.loads((d/'pack-summary.json').read_text()),geometry=v,indexed_gpu=get('verification-indexed.json'),topology_hd=mesh,flying_hd=flying_summary,
          benchmarks=b,stream_summary=stream_summary,images=get('image-comparison.json'),normal_sphere=get('normal-filter-sphere.json'),
          storage=stor,quantization=get('quantization.json')['summary'],narrow_band_u=get('narrow-band-v2-u.json'),narrow_band_v=get('narrow-band-v2-v.json'),
          video=get('video-verification.json'),motion_summary=motion_summary)
 a.out.write_text(json.dumps(res,indent=2)+'\n')
 print('summary bytes',a.out.stat().st_size,'motion',motion_summary)
if __name__=='__main__':main()

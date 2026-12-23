from pathlib import Path
import json, statistics
p=Path('../evidence')
def load(n):return json.loads((p/n).read_text())
r=load('compare-readback.json')
perf={}
for k,rr in r.items():
    t=sorted(t for rep in rr for t in rep['times'])
    assert all(not rep['errors'] and all(x==0 for x in rep['calls']['errors']) for rep in rr)
    perf[k]={'median_ms':statistics.median(t),'p90_ms':t[int(len(t)*.9)],'sample_count':len(t),'calls':rr[0]['calls']['calls']}
m={'model':json.loads(Path('metrics.json').read_text()),'ensemble':json.loads(Path('ensemble-metrics.json').read_text()),'glb':load('glb-metrics.json'),'front_pixels_static':load('pixel-metrics-static.json'),'front_pixels_merged':load('pixel-metrics-merged.json'),'front_pixels_final':load('pixel-metrics-final.json'),'merge_pixels':load('merge-pixel-comparison.json'),'synchronous_software_readback':perf,'video':load('video-metrics.json'),'mobile':load('mobile-test.json'),
   'limitations':['Independent circular pores; not connected pore network or DNS','No actual sample calibration','Software Chromium readback only, no target-device GPU result','Silent lab clip, not narrative','GLB wet-region polygonal approximation; source-time metadata retained']}
Path('validation.json').write_text(json.dumps(m,indent=2));print(json.dumps(perf,indent=2))

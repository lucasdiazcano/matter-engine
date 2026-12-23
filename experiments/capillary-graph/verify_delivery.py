"""Audit native geometry, actual browser captures and decode output."""
import json,hashlib,re
from pathlib import Path
import numpy as np
from PIL import Image
root=Path('../evidence')
data=json.load(open('data.json'))
summary={}
for tag in 'HV':
    blob=json.loads((root/f'{tag}-browser.json').read_text())
    assert not blob['errors']
    records=blob['records'];assert len(records)==290
    err=[];calls=[];times=[]
    for r in records:
        i=r['i'];mode=r['mode'];m=r['lab'];assert m['mode']==mode and m['frame']==i and not m['overflow'] and m['errors']==[0,0]
        truth=[data['y']['independent_x_mm'][i],data['y']['connected']['x_mm'][i]] if mode=='y' else [data['loop']['closed']['x_mm'][i],data['loop']['opened']['x_mm'][i]]
        for a,b in zip(m['fronts'],truth):
            for f,x in zip(a,b):err.append(abs(f['length']-x))
        calls.extend(m['calls']);times.append(r['ms'])
    assert max(err)<1e-10
    # The decoded video has exact native frame count and unique hashes.
    md5=[l.split(',')[-1].strip() for l in (root/f'{tag}.md5').read_text().splitlines() if not l.startswith('#')]
    ssim=[float(re.search(r'All:([.\d]+)',l).group(1)) for l in (root/f'ssim-{tag}.txt').read_text().splitlines()]
    assert len(md5)==290 and len(set(md5))==290 and len(ssim)==290 and min(ssim)>.98
    # Exclude labels and metrics. Native rendered stage ROI should change
    # throughout the sequence, not just the numeric timeline.
    roi=(100,320,900,760) if tag=='H' else (65,300,1010,850)
    counts={}
    for mode in ['y','loop']:
        hashes=[]
        for i in range(145):
            im=Image.open(root/tag/f'{tag}-{mode}-{i:03}.png')
            hashes.append(hashlib.sha256(im.crop(roi).tobytes()).hexdigest())
        counts[mode]=len(set(hashes))
        assert counts[mode]==145,(tag,mode,counts)
    summary[tag]=dict(frames=len(md5),unique=len(set(md5)),geometry_roi_unique=counts,
                      min_decoded_ssim=min(ssim),max_geometry_length_error_mm=max(err),
                      draw_calls_range=[min(calls),max(calls)],median_capture_ms=float(np.median(times)),
                      browser_errors=blob['errors'])
print(json.dumps(summary,indent=2))
(root/'delivery-validation.json').write_text(json.dumps(summary,indent=2)+'\n')

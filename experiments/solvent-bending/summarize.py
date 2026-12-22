"""Retain tested positives, rejected alternatives, and render/transport limitations."""
import argparse,json,hashlib,statistics
from pathlib import Path
import numpy as np
from PIL import Image
def load(p):return json.loads(p.read_text())
def hashfile(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
    a=argparse.ArgumentParser();a.add_argument('data',type=Path);a.add_argument('proof',type=Path);a.add_argument('exports',type=Path);a.add_argument('output',type=Path);x=a.parse_args()
    d,p,e=x.data,x.proof,x.exports
    result={'model':load(d/'summary.json'),'convergence':load(d/'convergence.json'),'model_verification':load(p/'model-verification.json'),
            'rejected_candidates':load(p/'rejected-candidates.json'),'profile_sha256':hashfile(d/'states.json'),
            'ui':load(p/'ui-validation.json'),'archive_ui':load(p/'archive-proof/ui-validation.json') if (p/'archive-proof/ui-validation.json').exists() else None,'optics':{},'motion':{},'video':load(e/'video-validation.json')}
    for layout in ('wide','portrait'):
        folder=p/f'preview-{layout}';r=load(folder/'preview-metrics.json');diag=[q for q in r['rows'] if q['style']=='diagnostic']
        chord=load(folder/'chord-validation.json')
        margins=[]
        for f in sorted(folder.glob('*-diagnostic.png')):
            rgb=np.asarray(Image.open(f).convert('RGB')).astype(int);h,w=rgb.shape[:2]
            mask=((rgb[...,0]<20)&(rgb[...,1]>240)&(rgb[...,2]<20))|((rgb[...,0]>240)&(rgb[...,1]>150)&(rgb[...,2]<20))|((rgb[...,0]>240)&(rgb[...,1]<20)&(rgb[...,2]>240))
            yy,xx=np.where(mask)
            margins.append(dict(case=f.name,pixels=int(mask.sum()),margins=[int(xx.min()),int(w-1-xx.max()),int(yy.min()),int(h-1-yy.max())]))
        result['optics'][layout]=dict(margins=margins,renderer=r['gl'],chord_rows=chord,actual_chord_samples=sum(q['compared'] for q in chord),
            max_p95_chord_error=max(q['p95'] for q in chord),max_chord_error=max(q['max'] for q in chord),
            diagnostic_rows=diag,diagnostic_fail_fraction_max=max(q['invalid']/max(1,q['invalid']+q['tir']+q['valid']) for q in diag))
    r=load(p/'motion-metrics.json')
    for layout in ('wide','portrait'):
        for case in ('one','both'):
            w=900 if layout=='wide' else 960;h=650 if layout=='wide' else 620
            rows=[q for q in r['rows'] if q['w']==w and q['h']==h and q['mode']==case]
            assert len(rows)==144 and all(q['drawCalls']==2 and q['materialDrawCalls']==1 for q in rows)
            hashes=[hashfile(f) for f in sorted((p/layout/case).glob('*.png'))]
            result['motion'][layout+'_'+case]=dict(frames=len(rows),draw_calls=2,material_draw_calls=1,
                triangles=rows[0]['triangles'],median_readback_ms=statistics.median(q['ms'] for q in rows),
                native_png_unique=len(set(hashes)),sequence_sha256=hashlib.sha256(''.join(hashes).encode()).hexdigest())
    result['cycles_still']={}
    for case in ('one','both'):
        m=p/'cycles'/f'{case}-47.json'
        if m.exists():result['cycles_still'][case]=dict(**load(m),sha256=hashfile(m.with_suffix('.png')),decision='rejected as polished still: visible Monte Carlo noise, no denoiser')
    result['notes']=['Software WebGL draw+sync readback, not physical GPU frame pacing.',
      'Analytical constant-D through-thickness diffusion and one-way reduced beam; not fully coupled poromechanics.',
      'Front face false-color; accumulated internal paths and absorption are illustrative, not spectral material measurement.',
      'Capped rounded ray trace has measured unresolved pixels and chord outliers; not physically exact on all rays.',
      'No main, consumers, hosted CI, external providers, money or public deployment.']
    x.output.write_text(json.dumps(result,separators=(',',':'))+'\n')
    print(json.dumps({k:result[k] for k in ('model','motion','video','cycles_still')},indent=2))
if __name__=='__main__':main()

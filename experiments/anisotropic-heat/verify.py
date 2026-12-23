"""Gate actual local numerical, WebGL, native, GLB and encoded witnesses."""
import sys,json,re,hashlib
from pathlib import Path
import numpy as np
from PIL import Image
from math import erf,erfc,sqrt

def read(p):return json.loads(p.read_text())
def main(root,dest):
    root=Path(root);p=root/'evidence';native=p/'native'
    b=read(root/'data/validation.json');gpu=read(p/'gpu-reference.json');n=read(native/'native-validation.json');web=read(p/'web-full.json');glb=read(p/'glb-browser.json');packed=read(native/'pack-validation.json');mesh=read(native/'mesh-validation.json')
    assert b['max_fine_relative_l2']<1e-9 and b['max_mass_drift']<1e-12
    assert b['diagonal_axis_error_deg']>25
    assert len(gpu)==6 and all(x['gl']==0 and x['column_max_abs']<1e-5 for x in gpu)
    assert len(n['rows'])==386
    max_native={k:max(x[k] for x in n['rows']) for k in ('volume_scale_error_mm','contour_scale_error_mm','peak_error')}
    assert max(max_native.values())<3e-7
    assert glb['summary']['duration']==8 and len(glb['rows'])==193
    ms=[m for r in glb['rows'] for m in r['mesh']]
    assert all(r['gl']==0 for r in glb['rows'])
    assert max(m['relativeSurfaceError'] for m in ms)<.00085
    assert len(mesh)==4 and all(m['closed'] for m in mesh)
    assert len(web)==384 and all(r['gl']==0 for r in web)
    uerr=max(m['uniformError'] for r in web for m in r['records'])
    assert uerr<2e-6
    result={'solver':{k:v for k,v in b.items() if k!='cases'},'convergence':{},'gpu_column':gpu,'native':{**{k:v for k,v in n.items() if k!='rows'},'max_errors':max_native,'checked_specimen_poses':len(n['rows']),'visual_volume_proxy_omitted_fraction':1-erf(3.6/sqrt(2))**3},'GLB':{'pack':packed,'meshes':mesh,'loader':glb['summary'],'actual_vertex_pose_comparisons':sum(m['count'] for m in ms),'max_relative_surface_error':max(m['relativeSurfaceError'] for m in ms),'max_relative_covariance_error':max(m['relativeCovarianceError'] for m in ms),'max_center_error_m':max(m['centerErrorM'] for m in ms)},'web_uniform_max_abs':uerr,'video':{}}
    for grid in (25,49,73):
        a=[r for r in b['cases'] if r['n']==grid];result['convergence'][str(grid)]={'case_count':len(a),'max_relative_l2':max(x['relative_l2'] for x in a),'minimum':min(x['minimum'] for x in a),'median_s':float(np.median([r['elapsed_s'] for r in a]))}
    C=np.asarray(b['demo']['anis']['expected_covariance']);result['infinite_display_tail_union_bound_final']=float(sum(erfc(3/sqrt(2*x)) for x in np.diag(C)))
    for a,wh in [('H',(1920,1080)),('V',(1080,1920))]:
        rr=[r for r in web if r['a']==a];assert len(rr)==192 and all((r['w'],r['h'])==wh for r in rr)
        md5=[line.split(',')[-1].strip() for line in (p/f'frame-{a}.md5').read_text().splitlines() if not line.startswith('#')]
        files=sorted((p/a).glob('*.png'));assert len(files)==len(md5)==len(set(md5))==192
        previous=None;changes=[0,0];moving=[0,0]
        for i,f in enumerate(files):
            im=Image.open(f).convert('RGB');W,H=im.size
            boxes=[(int(W*.11),int(H*.23),int(W*.41),int(H*.72)),(int(W*.59),int(H*.23),int(W*.89),int(H*.72))] if a=='H' else [(int(W*.18),int(H*.15),int(W*.82),int(H*.43)),(int(W*.18),int(H*.53),int(W*.82),int(H*.81))]
            curr=[hashlib.sha256(im.crop(x).tobytes()).hexdigest() for x in boxes]
            if previous:
                changes=[x+(a0!=b0) for x,a0,b0 in zip(changes,previous,curr)]
                if i<=167:moving=[x+(a0!=b0) for x,a0,b0 in zip(moving,previous,curr)]
            previous=curr
        assert min(moving)>=165
        ssim=float(re.search(r'All:(\d+\.\d+)',(p/f'ssim-{a}.log').read_text())[1]);assert ssim>.995
        probe=read(p/f'ffprobe-{a}.json')['streams'];assert len(probe)==1
        v=probe[0];assert (v['width'],v['height'])==wh and v['nb_frames']=='192' and v['r_frame_rate']=='24/1' and float(v['duration'])==8.
        result['video'][a]={'stream':v,'unique_decoded_frames':len(set(md5)),'subject_roi_changes':changes,'subject_roi_changes_until_physical_hold':moving,'ssim':ssim,'software_median_capture_ms':float(np.median([r['ms'] for r in rr]))}
    result['mobile']=read(p/'mobile.json')
    Path(dest).write_text(json.dumps(result,indent=2)+'\n')
if __name__=='__main__':main(*sys.argv[1:])

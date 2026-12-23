import numpy as np,json,math,sys
from PIL import Image
from pathlib import Path
path=Path('../evidence')
mode=sys.argv[1] if len(sys.argv)>1 else 'static'
if mode in ('merged','final'):
    source=json.loads((path/'compare-probes.json').read_text());data={k.replace('-merged',''):v for k,v in source.items() if '-merged-' in k and k.split('-')[-1] not in ['0','246']}
else:data=json.loads((path/'probes.json').read_text())
errors=[]; rejects=[]
for key,cards in data.items():
    filename=(key.split('-')[0]+'/'+key.split('-')[0]+'-'+f'{int(key.split('-')[1]):03}.png') if mode=='final' else (('compare-'+key.replace('-','-merged-',1)+'.png') if mode=='merged' else ('probe-'+key+'.png'))
    img=np.asarray(Image.open(path/filename).convert('RGB'),dtype='float32')
    tag=key.split('-')[0]
    ref_path=path/(tag+'/'+tag+'-000.png') if mode=='final' else path/('compare-'+tag+('-merged-0.png' if mode=='merged' else '-compare-index-0.png'))
    ref=np.asarray(Image.open(ref_path).convert('RGB'),dtype='float32')
    for j,card in enumerate(cards):
        for i,p in enumerate(card):
            assert abs(p['front']-p['plane'])<1e-9
            if p['front']>5.9 or p['front']<.18: continue # near end support or tiny early sliver
            a=np.asarray(p['start'])*1.5;b=np.asarray(p['end'])*1.5;target=p['front']/6
            # Scan centerline strip, same fixed geometry and camera.
            t=np.linspace(0,1,1001);xy=a[None,:]+(b-a)[None,:]*t[:,None]
            col=np.rint(xy[:,0]).astype(int);row=np.rint(xy[:,1]).astype(int)
            samples=np.stack([img[row+k,col] for k in [-2,-1,0,1,2]],axis=0)
            empty=np.stack([ref[row+k,col] for k in [-2,-1,0,1,2]],axis=0)
            mask=np.any((samples[:,:,1]-empty[:,:,1]>15)&(samples[:,:,2]-empty[:,:,2]>15),axis=0)
            # Require four consecutive blue samples, excluding isolated thin highlights.
            hits=np.where(np.convolve(mask.astype(int),np.ones(5,dtype=int),'same')>=4)[0]
            if len(hits)==0: rejects.append((key,j,i,'no hits'));continue
            observed=t[hits[-1]]*6;error=abs(observed-p['front']);errors.append((error,key,j,i,observed,p['front']))
summary={'accepted_fronts':len(errors),'rejected':rejects,'median_error_mm':float(np.median([e[0]for e in errors])),'max_error_mm':max(e[0]for e in errors),'worst':sorted(errors,reverse=True)[:10]}
print(json.dumps(summary,indent=2));(path/('pixel-metrics-'+mode+'.json')).write_text(json.dumps(summary,indent=2))

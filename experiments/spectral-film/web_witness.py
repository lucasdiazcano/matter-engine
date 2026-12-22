from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image,ImageDraw
import json,time,statistics,os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('MATTER_CHROMIUM_PATH','/tmp/chromium'),headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':480,'height':480})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://127.0.0.1:8767/spectral-film/gpu/')
 page.wait_for_function('window.ready===true',timeout=30000)
 times={str(k):[] for k in [1,2,3]}
 for i in range(36):
    canvas=page.locator('canvas')
    ims=[]
    for k in [1,2,3]:
        r=page.evaluate('(v)=>window.draw(v[0],v[1],0.15*Math.sin(v[0]),0)',[i/12,k])
        assert r['error']==0,r
        times[str(k)].append(r['ms'])
        file=f'gl-{i:03d}-{k}.png';canvas.screenshot(path=file);ims.append(Image.open(file).convert('RGB'))
    im=Image.new('RGB',(1440,480));dr=ImageDraw.Draw(im)
    for j,pic in enumerate(ims):
        im.paste(pic,(j*480,0));dr.text((j*480+12,12),['3 wavelengths','spectral LUT','25 nm footprint LUT'][j],fill=(220,230,240))
    im.save(f'glcompare-{i:03d}.png')
 assert not errors,errors
 print({k:statistics.median(v) for k,v in times.items()})
 Path('glmetrics.json').write_text(json.dumps({'software_draw_readback_median_ms':{k:statistics.median(v) for k,v in times.items()},'frames_each':36,'errors':errors},indent=2))
 b.close()

from playwright.sync_api import sync_playwright
import os,json,statistics
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('MATTER_CHROMIUM_PATH','/tmp/chromium'),headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':480,'height':480})
 page.goto('http://127.0.0.1:8768/spectral-film/gpu/')
 page.wait_for_function('window.ready===true')
 m=page.evaluate('''()=>{
 let times={1:[],2:[],3:[]};for(let i=0;i<6;i++)for(let k=1;k<=3;k++)window.draw(i/12,k);
 for(let i=0;i<30;i++)for(let j=0;j<3;j++){let k=1+(i+j)%3;const r=window.draw(i/12,k,.15*Math.sin(i/12),0);if(r.error)throw Error(r.error);times[k].push(r.ms);}
 return times;
 }''')
 Path('perf.json').write_text(json.dumps({'software_draw_readback_median_ms':{k:statistics.median(v) for k,v in m.items()},'times':m},indent=2))
 print({k:statistics.median(v) for k,v in m.items()})
 page.evaluate('window.draw(1.9,2)');page.locator('canvas').screenshot(path='final-path.png')
 b.close()

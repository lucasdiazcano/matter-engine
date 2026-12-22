from playwright.sync_api import sync_playwright
from pathlib import Path
import json,time
results=[]
with sync_playwright() as p:
 for width,height in [(900,650),(390,844)]:
  b=p.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
  page=b.new_page(viewport=dict(width=width,height=height))
  errors=[];page.on('pageerror',lambda exc:errors.append(str(exc)))
  page.goto(Path('viewer.html').resolve().as_uri(),wait_until='load',timeout=30000)
  page.wait_for_function("typeof window.inspect === 'function'",timeout=30000)
  for s in [0,.5,2,5.2]:
   start=time.monotonic()
   result=page.evaluate('(s)=>window.inspect(s)',s);result['ms']=round((time.monotonic()-start)*1000,2)
   assert result['error']==0,result
   result.update(width=width,height=height,seconds=s)
   results.append(result);print(result,flush=True)
   if s in (.5,5.2):page.screenshot(path=f'webgl-{width}-{s}.png')
  assert not errors,errors
  b.close()
Path('webgl-metrics.json').write_text(json.dumps(results,indent=2))

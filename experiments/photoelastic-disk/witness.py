"""Capture actual software WebGL2 frames and inspect numeric center pixel."""
import os,json,signal,subprocess,time
from pathlib import Path
import numpy as np
from playwright.sync_api import sync_playwright
from photoelastic import *
root=Path(__file__).parent;out=root/'witness';out.mkdir(exist_ok=True)
server=subprocess.Popen(['python','-m','http.server','8763','--bind','127.0.0.1'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,start_new_session=True)
try:
 time.sleep(.25)
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('MATTER_CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
  page=b.new_page(viewport={'width':960,'height':640},device_scale_factor=1);errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
  page.goto('http://127.0.0.1:8763/',wait_until='domcontentloaded');page.wait_for_function('typeof window.renderAt==="function"')
  r=[]
  lut,max_opd=spectral_lut(samples=4096,max_opd=8e-6)
  for load in (0,268,660,1200):
    t=time.perf_counter();data=page.evaluate('load=>{let r=window.renderAt(load,12);let p=window.readPixel(Math.floor(r.width*.75),Math.floor(r.height*.5));return {...r,pixel:p}}',load)
    runtime=time.perf_counter()-t;assert data['error']==0
    expected=sample_lut(np.array([principal(arc_stress(0,0,load))[0]*STRESS_OPTIC*THICKNESS]),lut,max_opd)[0]
    expected=np.round(srgb(expected*.9+.0025)*255).astype(int)
    actual=np.array(data['pixel'][:3])
    assert np.max(np.abs(actual-expected))<=3,(actual,expected)
    data.update(load=load,readbackSeconds=runtime,cpuExpected=expected.tolist())
    page.screenshot(path=str(out/f'gpu-{load:04d}.png'))
    r.append(data)
  page.set_viewport_size({'width':390,'height':780});data=page.evaluate('()=>window.renderAt(660,12)');assert data['error']==0
  page.screenshot(path=str(out/'gpu-mobile.png'));r.append({'mobile':data})
  b.close();assert not errors,errors
  (out/'gpu-metrics.json').write_text(json.dumps(r,indent=2))
  print(json.dumps(r))
finally:os.killpg(server.pid,signal.SIGTERM)

'use strict';
const fs=require('fs'),path=require('path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const spart=require(process.env.CHROMIUM_MODULE||'@sparticuz/chromium').default;
(async()=>{
 const browser=await chromium.launch({executablePath:await spart.executablePath(),headless:true,args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 const out=process.argv[2],url=process.env.LAB_URL||'http://127.0.0.1:8782/';
 const page=await browser.newPage({viewport:{width:840,height:640},deviceScaleFactor:1,reducedMotion:'reduce'});
 let requests=[];page.on('request',r=>requests.push(r.url()));
 await page.goto(url);await page.waitForFunction(()=>window.ready||window.error);
 if(await page.evaluate(()=>window.error))throw Error(await page.evaluate(()=>window.error));
 let draw=await page.evaluate(()=>lab.draws());await page.waitForTimeout(250);
 if(await page.evaluate(()=>lab.draws())!==draw)throw Error('idle rendered');
 await page.locator('#seek').evaluate(el=>{el.value='20';el.dispatchEvent(new Event('input',{bubbles:true}))});
 const before=await page.locator('canvas').evaluate(el=>el.toDataURL());
 const r=await page.locator('canvas').boundingBox();await page.mouse.move(r.x+r.width/2,r.y+r.height/2);await page.mouse.down();await page.mouse.move(r.x+r.width/2+60,r.y+r.height/2+20,{steps:4});await page.mouse.up();
 if(await page.locator('canvas').evaluate(el=>el.toDataURL())===before)throw Error('pointer orbit did not alter render');
 await page.locator('#resetCamera').click();if(await page.locator('canvas').evaluate(el=>el.toDataURL())!==before)throw Error('pointer orbit reset mismatch');
 await page.locator('#seek').evaluate(el=>{el.value='0';el.dispatchEvent(new Event('input',{bubbles:true}))});
 let start=Date.now();await page.locator('#play').click();await page.waitForTimeout(820);
 await page.locator('#play').click();const elapsed=(Date.now()-start)/1000;
 const stopped=Number(await page.locator('canvas').getAttribute('data-frame'));draw=await page.evaluate(()=>lab.draws());await page.waitForTimeout(220);
 if(await page.evaluate(()=>lab.draws())!==draw)throw Error('pause did not stop');
 // Browser scheduling and actual render time may introduce a small lag.
 if(stopped<13||Math.abs(stopped/24-elapsed)>.45)throw Error('time-based playback out of bounds '+JSON.stringify({elapsed,stopped}));
 await page.setViewportSize({width:390,height:800});await page.waitForTimeout(120);const mobile=await page.locator('canvas').evaluate(el=>el.width);
 if(mobile<300||mobile>420)throw Error('mobile viewport mismatch');
 const still=await browser.newPage({viewport:{width:840,height:640},deviceScaleFactor:1});
 still.on('request',r=>requests.push(r.url()));
 await still.goto(url+'?capture');await still.waitForFunction(()=>window.ready||window.error);
 if(await still.evaluate(()=>window.error))throw Error(await still.evaluate(()=>window.error));
 let fail=await still.evaluate(()=>{let q=lab.data.systems.supercritical.q_um[0];let old=q[0];q[0]=10000;try{lab.render(0,'supercritical',0,840,640);return false}catch(e){return String(e).includes('uncertified')}finally{q[0]=old}});
 if(!fail)throw Error('tampered modal coefficients not rejected');
 for(const [l,w] of [['H',840],['V',960]]){
  await still.setViewportSize({width:w,height:640});
  await still.evaluate(w=>lab.render(lab.data.clock_s.length-1,'supercritical',0,w,640),w);
  await still.locator('canvas').screenshot({path:path.join(out,`package-${l}.png`)})
 }
 if(requests.some(u=>!u.startsWith(url)))throw Error('nonlocal request '+requests);
 fs.writeFileSync(path.join(out,'package-ui.json'),JSON.stringify({reducedMotion:true,pointerOrbit:true,reset:true,elapsedSeconds:elapsed,frameAtPause:stopped,pausedNoDraw:true,mobileWidth:mobile,actualModalTamperRejected:true,localOnly:true},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

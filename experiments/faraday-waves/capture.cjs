'use strict';
const fs=require('fs'),path=require('path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const spart=require(process.env.CHROMIUM_MODULE||'@sparticuz/chromium').default;
(async()=>{
const browser=await chromium.launch({executablePath:await spart.executablePath(),headless:true,args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:840,height:640},deviceScaleFactor:1});
page.on('pageerror',e=>console.log('PAGE ERROR',String(e)));
await page.goto('http://127.0.0.1:8782/?capture&mesh='+Number(process.env.MESH_N||64));
await page.waitForFunction(()=>window.ready||window.error,{timeout:20000});
let error=await page.evaluate(()=>window.error);if(error)throw Error(error);
const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
let info=await page.evaluate(()=>({frames:lab.data.clock_s.length,strobe:lab.data.strobe_frames,mesh:lab.mesh}));console.log(info);
const previews=process.argv[3]==='preview';
const layouts=previews?[['H',840,640]]:[['H',840,640],['V',960,640]];
let evidence=[];
for(const [layout,w,h] of layouts){
 await page.setViewportSize({width:w,height:h});
 const indexes=previews?[0,Math.floor(info.strobe*.75),info.strobe-1,info.strobe+16,info.frames-1]:Array.from({length:info.frames},(_,i)=>i);
 for(const i of indexes)for(const mode of ['subcritical','supercritical']){
  const r=await page.evaluate(([i,m,w,h])=>lab.render(i,m,0,w,h),[i,mode,w,h]);
  evidence.push({layout,mode,frame:i,...r});
  await page.locator('canvas').screenshot({path:path.join(out,`${layout}-${mode}-${String(i).padStart(3,'0')}.png`)});
  if(previews||i%20===0)console.log(layout,mode,i,r.ms);
 }
}
for(const [i,mode] of [[0,'subcritical'],[info.strobe-1,'supercritical'],[info.frames-1,'supercritical']]){
 let v=await page.evaluate(([i,m])=>lab.feedback(i,m),[i,mode]);let buf=Buffer.from(new Float32Array(v).buffer);fs.writeFileSync(path.join(out,`tf-${mode}-${i}.bin`),buf)
}
for(const i of [0,info.strobe-1,info.frames-1]){
 let v=await page.evaluate(i=>lab.causticPixels(i,'supercritical'),i);fs.writeFileSync(path.join(out,`caustic-${i}.bin`),Buffer.from(new Float32Array(v).buffer));
}
if(previews){
 for(const enabled of [false,true]){
  await page.evaluate(([i,e])=>lab.render(i,'supercritical',0,840,640,e),[info.strobe-1,enabled]);
  await page.locator('canvas').screenshot({path:path.join(out,`optics-${enabled?'on':'off'}.png`)});
 }
 await page.evaluate(i=>lab.render(i,'supercritical',1,840,640),info.strobe-1);
 await page.locator('canvas').screenshot({path:path.join(out,'elevation.png')});
}
let ui=null;
if(!previews){
 const control=await browser.newPage({viewport:{width:850,height:700},deviceScaleFactor:1,reducedMotion:'reduce'});
 await control.goto('http://127.0.0.1:8782/');
 await control.waitForFunction(()=>window.ready||window.error);
 if(await control.evaluate(()=>window.error))throw Error('control initialization failed');
 const a=await control.evaluate(()=>lab.draws());await control.waitForTimeout(220);const b=await control.evaluate(()=>lab.draws());
 if(a!==b)throw Error('reduced motion rendered repeatedly');
 await control.locator('#seek').evaluate((el,i)=>{el.value=String(i);el.dispatchEvent(new Event('input',{bubbles:true}))},info.frames-1);
 if(await control.locator('canvas').getAttribute('data-frame')!==String(info.frames-1))throw Error('seek failed');
 await control.locator('#state').selectOption('subcritical');
 if(await control.locator('canvas').getAttribute('data-state')!=='subcritical')throw Error('state switch failed');
 const beforeOrbit=await control.locator('canvas').evaluate(el=>el.toDataURL());
 await control.locator('canvas').focus();await control.keyboard.press('ArrowRight');
 const afterOrbit=await control.locator('canvas').evaluate(el=>el.toDataURL());
 if(beforeOrbit===afterOrbit)throw Error('orbit failed');
 await control.locator('#resetCamera').click();
 if(await control.locator('canvas').evaluate(el=>el.toDataURL())!==beforeOrbit)throw Error('reset camera failed');
 await control.locator('#caustic').uncheck();await control.locator('#caustic').check();
 await control.locator('#map').uncheck();await control.locator('#map').check();
 await control.locator('#view').selectOption('1');await control.locator('#view').selectOption('0');
 await control.setViewportSize({width:390,height:800});await control.waitForTimeout(90);
 const w=await control.locator('canvas').evaluate(el=>el.width);
 if(w<300||w>420)throw Error('mobile resize failed');
 await control.locator('#play').click();await control.waitForTimeout(350);await control.locator('#play').click();
 const stopped=await control.evaluate(()=>lab.draws());await control.waitForTimeout(220);
 if(await control.evaluate(()=>lab.draws())!==stopped)throw Error('pause failed');
 const rejected=await page.evaluate(()=>{const old=lab.data.systems.supercritical.optical_bound[0];lab.data.systems.supercritical.optical_bound[0]=1.1;try{lab.render(0,'supercritical',0,840,640);return false}catch(e){return String(e).includes('uncertified')}finally{lab.data.systems.supercritical.optical_bound[0]=old}});
 if(!rejected)throw Error('optical guard failed');
 ui={reducedMotion:true,seek:true,state:true,orbitAndReset:true,causticToggle:true,mapToggle:true,mobileWidth:w,pause:true,uncertifiedOpticalMapRejected:true};
 await control.close();
}
fs.writeFileSync(path.join(out,'capture.json'),JSON.stringify({info,evidence,ui},null,2));
await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

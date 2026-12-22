/* Render every native simulation sample using browser WebGL to a local PNG.
   Requires Playwright + local Chromium; set PLAYWRIGHT_MODULE / CHROMIUM_EXECUTABLE.
   No external service, no interpolation of failed-bond events.
*/
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('fs'),path=require('path');
(async()=>{
const [url,out]=process.argv.slice(2);if(!url||!out)throw Error('capture.cjs local-url output-dir');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});let errors=[];page.on('pageerror',e=>errors.push(e.toString()));
await page.goto(url);await page.waitForFunction(()=>window.ready===true);
let metrics=[];
for(const [label,w,h] of [['H',1920,1080],['V',1080,1920]]){
 const dir=path.join(out,label);fs.mkdirSync(dir,{recursive:true});
 const n=await page.evaluate(()=>lab.meta.fracture.frames.length);
 for(let i=0;i<n;i++){
  const r=await page.evaluate(async a=>{const m=await lab.render(a);return {m,uri:document.querySelector('canvas').toDataURL('image/png')}} ,{i,w,h,source:'param',mode:'dual',scale:25});
  if(r.m.computedBreaks!==r.m.broken||r.m.error!==0||r.m.draws!==2)throw Error('invalid render');
  fs.writeFileSync(path.join(dir,String(i).padStart(3,'0')+'.png'),Buffer.from(r.uri.split(',')[1],'base64'));metrics.push({label,...r.m});
  if(i%24===0)console.log(label,i,r.m.broken);
 }
}
for(const [label,k,i] of [['low','control',143],['high','fracture',143],['notch','fracture',45],['propagation','fracture',72]]){
 const r=await page.evaluate(async a=>{const m=await lab.render(a);return {m,uri:document.querySelector('canvas').toDataURL('image/png')}},{i,k,w:1600,h:900,source:'param',mode:'polar',scale:25});
 fs.writeFileSync(path.join(out,label+'.png'),Buffer.from(r.uri.split(',')[1],'base64'));
}
fs.writeFileSync(path.join(out,'capture.json'),JSON.stringify({renderer:await page.evaluate(()=>lab.actualRenderer),metrics,errors},null,2));
if(errors.length)throw Error(errors.join('; '));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

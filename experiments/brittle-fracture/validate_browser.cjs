const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('fs'),path=require('path');
const [url,out]=process.argv.slice(2);if(!url||!out)throw Error('validate_browser.cjs local-url output-dir');fs.mkdirSync(out,{recursive:true});
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});let errors=[];page.on('pageerror',e=>errors.push(e.toString()));
await page.goto(url);await page.waitForFunction(()=>window.ready===true);
const result={renderer:await page.evaluate(()=>lab.actualRenderer),samples:[],bench:[],errors};
for(const [w,h] of [[1920,1080],[1080,1920]]) for(const i of [0,72,143])for(const source of ['raw','indexed','param']){
 const r=await page.evaluate(async a=>{let m=await lab.render(a);return {m,uri:document.querySelector('canvas').toDataURL('image/png')}},{i,w,h,source});
 result.samples.push({w,h,source,...r.m});fs.writeFileSync(path.join(out,'compare-'+w+'-'+i+'-'+source+'.png'),Buffer.from(r.uri.split(',')[1],'base64'));
}
for(const [w,h] of [[1920,1080],[1080,1920],[390,844]]) {
 for(const source of ['indexed','param']){
  // Warm source fetch/decompress and reconstruction. Matched alternating samples.
  for(const i of [72,143])await page.evaluate(a=>lab.render(a),{i,w,h,source});
  let trials=[];
  for(let k=0;k<9;k++){
   const i=k%2?72:143;
   trials.push(await page.evaluate(async a=>{const t=performance.now();let m=await lab.render(a);lab.read();return{endToEnd:performance.now()-t,...m}},{i,w,h,source}));
  }
  result.bench.push({w,h,source,trials});
 }
}
const test=await page.evaluate(async()=>{
 let count=0,maxReconstruction=0,maxUpload=0;
 for(const k of ['fracture','control'])for(let i=0;i<lab.meta[k].frames.length;i++){
   let r=await lab.render({i,k,w:390,h:844,source:'param'});if(r.computedBreaks!==r.broken||r.error!==0||r.draws!==2)throw Error('incorrect event clock or render');
   count++;maxReconstruction=Math.max(maxReconstruction,r.reconstructionMs);maxUpload=Math.max(maxUpload,r.uploadBytes);
 }return{count,maxReconstruction,maxUpload};
});result.allFrames=test;
await page.close();
// Fresh mobile browser context, only compact motion stream requests.
const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});let requests=[];mobile.on('request',r=>requests.push(r.url()));mobile.on('pageerror',e=>errors.push(e.toString()));
await mobile.goto(url);await mobile.waitForFunction(()=>window.ready===true);
const a=await mobile.evaluate(()=>lab.state.frame);await mobile.locator('#play').click();await mobile.waitForFunction(a=>lab.state.frame>a+2,a);await mobile.locator('#play').click();const b=await mobile.evaluate(()=>[lab.state.frame,document.querySelector('canvas').toDataURL()]);await mobile.waitForTimeout(250);const c=await mobile.evaluate(()=>[lab.state.frame,document.querySelector('canvas').toDataURL()]);
if(b[0]!==c[0]||b[1]!==c[1])throw Error('pause not stable');
await mobile.locator('#seek').evaluate(el=>{el.value=90;el.dispatchEvent(new Event('input',{bubbles:true}))});await mobile.waitForFunction(()=>lab.state.frame===90);await mobile.locator('#spec').selectOption('control');await mobile.waitForFunction(()=>lab.state.spec==='control');await mobile.locator('#view').selectOption('polar');await mobile.locator('#reset').click();await mobile.waitForFunction(()=>lab.state.frame===0);
await mobile.locator('#seek').evaluate(el=>{el.value=120;el.dispatchEvent(new Event('input',{bubbles:true}))});await mobile.waitForFunction(()=>lab.state.frame===120);await mobile.screenshot({path:path.join(out,'mobile.png')});await mobile.setViewportSize({width:844,height:390});await mobile.waitForTimeout(150);await mobile.screenshot({path:path.join(out,'mobile-landscape.png')});
result.mobile={pauseStable:true,control:true,reset:true,view:true,requests:requests.filter(x=>x.includes('.motion.gz')||x.includes('.bin'))};
if(result.mobile.requests.some(x=>x.includes('.bin'))||errors.length)throw Error('unexpected path or error '+JSON.stringify(result.mobile)+errors.join());
fs.writeFileSync(path.join(out,'web-verify.json'),JSON.stringify(result,null,2));
console.log(JSON.stringify({renderer:result.renderer,allFrames:test,mobile:result.mobile,errors},null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

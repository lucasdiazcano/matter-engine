import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs';import {performance} from 'node:perf_hooks';
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const data=JSON.parse(fs.readFileSync('experiments/viscoelastic-memory/data.json'));let summary={};
for(const [key,w,h] of [['H',1280,720],['V',720,1280]]){
 const dir='deliver/'+key;fs.mkdirSync(dir,{recursive:true});
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});page.on('pageerror',e=>console.error(e));
 await page.goto('http://127.0.0.1:8766/experiments/viscoelastic-memory/lab.html?capture');await page.waitForFunction(()=>window.ready===true);
 let times=[],maxError=0,draws;
 const indices=process.env.PREVIEW ? [0,57,103,191]:Array.from({length:192},(_,i)=>i);
 for(const i of indices){
  let start=performance.now();const a=await page.evaluate(i=>window.drawFrame(i),i);
  if(a.gl!==0)throw Error('WebGL '+a.gl);draws=a.draws;
  a.samples.forEach((s,j)=>{const l=1+3*data.frames[i].e[j];maxError=Math.max(maxError,Math.abs(s.x-(-2.6+1.8*l)),Math.abs(s.scale[0]-l),Math.abs(s.scale[1]-1/Math.sqrt(l)),Math.abs(s.grip-(-2.6+3.6*l)))});
  await page.screenshot({path:dir+'/'+String(i).padStart(4,'0')+'.png'});times.push(performance.now()-start);
 }
 times.sort((a,b)=>a-b);summary[key]={maxError,draws,medianCaptureMs:times[Math.floor(times.length/2)],count:indices.length};await page.close();
}
const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
await mobile.goto('http://127.0.0.1:8766/experiments/viscoelastic-memory/lab.html');await mobile.waitForFunction(()=>window.ready===true);await mobile.waitForTimeout(350);await mobile.click('#play');
const first=await mobile.evaluate(()=>window.info());await mobile.waitForTimeout(250);const second=await mobile.evaluate(()=>window.info());await mobile.click('#play');await mobile.waitForTimeout(350);const third=await mobile.evaluate(()=>window.info());
if(first.frame!==second.frame||first.frame===third.frame||first.overflow)throw Error(JSON.stringify({first,second,third}));
summary.mobile={first,second,third};fs.writeFileSync('deliver/browser'+(process.env.PREVIEW?'-preview':'')+'.json',JSON.stringify(summary,null,2));console.log(summary);await browser.close();

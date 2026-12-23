import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs';import {performance} from 'node:perf_hooks';
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const data=JSON.parse(fs.readFileSync('experiments/wetting-memory/data.json'));let summary={};
for(const [key,w,h] of [['H',1280,720],['V',720,1280]]){
 const dir='deliver/'+key;fs.mkdirSync(dir,{recursive:true});
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});page.on('pageerror',e=>console.error(e));
 await page.goto('http://127.0.0.1:8766/experiments/wetting-memory/lab.html?capture');await page.waitForFunction(()=>window.ready===true);
 let times=[],maxError=0,draws;
 const indices=process.env.PREVIEW ? [0,24,86,145,192]:Array.from({length:192-Number(process.env.TAIL_FROM||0)},(_,i)=>i+Number(process.env.TAIL_FROM||0));
 for(const i of indices){
  let start=performance.now();const a=await page.evaluate(i=>window.drawFrame(i),i);
  if(a.gl!==0)throw Error('WebGL '+a.gl);draws=a.draws;
  a.uniforms.forEach((x,j)=>{const r=data.frames[i].rows[j];maxError=Math.max(maxError,...x.map((v,k)=>Math.abs(v-[r.a,r.h,r.R][k])))});
  await page.screenshot({path:dir+'/'+String(i).padStart(4,'0')+'.png'});times.push(performance.now()-start);
 }
 times.sort((a,b)=>a-b);summary[key]={maxError,draws,medianCaptureMs:times[Math.floor(times.length/2)],count:indices.length};await page.close();
}
const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
await mobile.goto('http://127.0.0.1:8766/experiments/wetting-memory/lab.html');await mobile.waitForFunction(()=>window.ready===true);await mobile.waitForTimeout(250);await mobile.click('#play');
const first=await mobile.evaluate(()=>window.info());await mobile.waitForTimeout(250);const second=await mobile.evaluate(()=>window.info());await mobile.click('#play');await mobile.waitForTimeout(250);const third=await mobile.evaluate(()=>window.info());
if(first.frame!==second.frame||first.frame===third.frame||first.overflow)throw Error(JSON.stringify({first,second,third}));
summary.mobile={first,second,third};fs.writeFileSync('deliver/browser'+(process.env.PREVIEW?'-preview':'')+'.json',JSON.stringify(summary,null,2));console.log(summary);await browser.close();

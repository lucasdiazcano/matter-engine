const {chromium}=require('playwright');const spart=require('@sparticuz/chromium').default;const fs=require('fs');const assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const result={};
for(const [tag,w,h] of [['H',1280,720],['mobile',390,844]]){
 for(const name of ['baseline','compare-index','merged','merged','compare-index','baseline']){
  const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:8770/'+name+'.html?capture');await page.waitForFunction(()=>window.benchFrame);const ts=await page.evaluate(()=>{for(let i=0;i<5;i++)window.benchFrame(i*11);return Array.from({length:24},(_,i)=>window.benchFrame(1+i*10))});const key=tag+'-'+name;(result[key]??=[]).push({times:ts,calls:await page.evaluate(()=>window.inspectLab()),errors});assert.deepEqual(errors,[]);await page.close();
 }
}
fs.writeFileSync('../evidence/compare-readback.json',JSON.stringify(result));for(let [k,r]of Object.entries(result)){const a=r.flatMap(x=>x.times).sort((a,b)=>a-b);console.log(k,a[24],a[Math.floor(a.length*.9)],r[0].calls.calls,r[0].errors);}await browser.close();})().catch(e=>{console.error(e);process.exitCode=1})

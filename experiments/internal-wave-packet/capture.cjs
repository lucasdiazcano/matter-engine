const {chromium}=require('playwright');const spart=require('@sparticuz/chromium').default;const fs=require('fs'),path=require('path');
(async()=>{const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pilot=process.argv.includes('--pilot');
for(const [tag,width,height] of [['H',1280,720],['V',720,1280]]){const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:pilot?1:1.5});let errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});await page.goto('http://127.0.0.1:8765/?capture');await page.waitForFunction(()=>window.ready);const dir=pilot?'pilot':tag;fs.mkdirSync(dir,{recursive:true});let times=[];
for(const i of pilot?[0,60,120]:Array.from({length:121},(_,i)=>i)){let t=performance.now();await page.evaluate(i=>window.renderFrame(i),i);await page.screenshot({path:path.join(dir,`${tag}-${String(i).padStart(3,'0')}.png`)});times.push(performance.now()-t)}
if(pilot){await page.evaluate(()=>window.renderFrame(60,true));await page.screenshot({path:`pilot/${tag}-baseline.png`})}
console.log(tag,JSON.stringify({stats:await page.evaluate(()=>window.stats()),errors,median_ms:times.sort((a,b)=>a-b)[Math.floor(times.length/2)]}));await page.close()}
await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

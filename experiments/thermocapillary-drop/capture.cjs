const {chromium}=require('playwright'),spart=require('@sparticuz/chromium').default,fs=require('fs');
(async()=>{const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pilot=process.argv.includes('--pilot');
for(const [tag,width,height] of [['H',1280,720],['V',720,1280]]){const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:pilot?1:1.5});let errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});await p.goto('http://127.0.0.1:8765/?capture');await p.waitForFunction(()=>window.ready);const d=pilot?'pilot':tag;fs.mkdirSync(d,{recursive:true});let times=[],sliceTimes=[];
for(const i of pilot?[0,60,120]:Array.from({length:121},(_,i)=>i)){const t=performance.now();await p.evaluate(i=>window.renderFrame(i,false),i);await p.screenshot({path:`${d}/${tag}-${String(i).padStart(3,'0')}.png`});times.push(performance.now()-t)}
const dc=pilot?'pilot':tag+'-slice';fs.mkdirSync(dc,{recursive:true});
for(const i of pilot?[0,60,120]:Array.from({length:121},(_,i)=>i)){const t=performance.now();await p.evaluate(i=>window.renderFrame(i,false,true),i);await p.screenshot({path:`${dc}/${tag}-slice-${String(i).padStart(3,'0')}.png`});sliceTimes.push(performance.now()-t);}
if(pilot){await p.evaluate(()=>window.renderFrame(120,true,false));await p.screenshot({path:`pilot/${tag}-zero.png`})}
console.log(tag,JSON.stringify({stats:await p.evaluate(()=>window.stats()),errors,median_ms:times.sort((a,b)=>a-b)[Math.floor(times.length/2)],slice_median_ms:sliceTimes.sort((a,b)=>a-b)[Math.floor(sliceTimes.length/2)]}));await p.close()}
await browser.close()})().catch(e=>{console.error(e);process.exit(1)});

import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs/promises';
const out=process.argv[2],pilot=process.argv[3]==='pilot';await fs.mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const report=[];
for(const [name,width,height,ds] of [['H',1280,720,1.5],['V',720,1280,1.5],['mobile',390,844,1]]){
 const page=await b.newPage({viewport:{width,height},deviceScaleFactor:ds});let errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto('http://127.0.0.1:8771/');await page.waitForFunction(()=>!!window.lab);
 const times=pilot||name==='mobile'?[0,.6,2,7,18]:Array.from({length:240},(_,i)=>18*(i/239)**1.55);
 const timings=[],probes=[];await fs.mkdir(out+'/'+name,{recursive:true});
 for(let i=0;i<times.length;i++){
  const t=times[i],start=performance.now();const s=await page.evaluate(t=>window.lab.set(t),t);
  if(s.gl||s.stats.calls>12)throw Error(JSON.stringify(s));
  await page.screenshot({path:out+'/'+name+'/'+String(i).padStart(4,'0')+'.png'});
  timings.push(performance.now()-start);
  if([0,Math.floor(times.length/2),times.length-1].includes(i))probes.push({t,positions:await page.evaluate(t=>window.lab.positions(t),t)});
 }
 if(name==='mobile'){await page.locator('#pause').click();await page.waitForTimeout(300);await page.locator('#pause').click();await page.locator('#seek').fill('6.5');const x=await page.evaluate(()=>window.lab.state());if(x.running||Math.abs(x.now-6.5)>.001)throw Error('seek');await page.locator('#reset').click();if((await page.evaluate(()=>window.lab.state())).now!==0)throw Error('reset')}
 const layout=await page.evaluate(()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,viewport:[innerWidth,innerHeight],state:window.lab.state()}));
 if(errors.length||layout.width>width||layout.height>height||layout.state.gl)throw Error(JSON.stringify({errors,layout}));
 timings.sort((a,b)=>a-b);report.push({name,frames:times.length,medianCaptureMs:timings[Math.floor(timings.length/2)],probes,layout,errors});await page.close();
}
await b.close();await fs.writeFile(out+'/browser.json',JSON.stringify(report,null,2));console.log(report.map(x=>({name:x.name,frames:x.frames,median:x.medianCaptureMs,stats:x.layout.state.stats})));

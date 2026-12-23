import {chromium} from 'playwright';
import spart from '@sparticuz/chromium';
import fs from 'node:fs/promises';
import {TARGET,MAX_DEPTH,phase,LAMBDA} from './model.mjs';
const out=process.argv[2],pilot=process.argv[3]==='pilot';
await fs.mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
let report=[];
for(const [name,width,height,ds] of [['H',1280,720,1.5],['V',720,1280,1.5],['mobile',390,844,1]]){
 const page=await b.newPage({viewport:{width,height},deviceScaleFactor:ds});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto('http://127.0.0.1:8768/');await page.waitForFunction(()=>!!window.lab);
 await fs.mkdir(out+'/'+name,{recursive:true});
 const poses=pilot||name==='mobile'?[['mono',0],['mono',3],['mono',4.2],['cross',3.5],['cross',6]]:Array.from({length:288},(_,i)=>[i<144?'mono':'cross',(i%144)/143*6]);
 const timings=[],raws=[];
 for(let i=0;i<poses.length;i++){
   const [mode,t]=poses[i];let t0=performance.now();const v=await page.evaluate(([t,m])=>window.lab.set(t,m),[t,mode]);
   await page.screenshot({path:out+'/'+name+'/'+String(i).padStart(4,'0')+'.png',type:'png'});timings.push(performance.now()-t0);
   if([0,3,Math.floor(poses.length/2),poses.length-1].includes(i)){const raw=await page.evaluate(()=>window.lab.raw());raws.push({i,mode,t,...v,...raw});if(raw.rmse>.002||raw.max>.012||raw.gl!==0)throw Error('raw mismatch '+JSON.stringify(raw))}
 }
 if(name==='mobile'){
   await page.locator('#pause').click();await page.waitForTimeout(300);await page.locator('#pause').click();
   await page.locator('#seek').fill('1.5');let x=await page.evaluate(()=>window.lab.state());if(Math.abs(x.seconds-1.5)>.001||x.running)throw Error('seek');
   await page.locator('#mode').selectOption('mono');await page.locator('#reset').click();let z=await page.evaluate(()=>window.lab.state());if(z.seconds!==0||z.mode!=='mono')throw Error('reset');
 }
 const layout=await page.evaluate(()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,viewport:[innerWidth,innerHeight],draw:window.lab.state().stats,gl:window.lab.state().gl}));
 if(layout.width>width||layout.height>height||errors.length||layout.gl)throw Error(JSON.stringify({errors,layout}));
 timings.sort((a,b)=>a-b);report.push({name,frames:poses.length,medianCaptureMs:timings[Math.floor(timings.length/2)],raws,layout,errors});await page.close();console.log(name,JSON.stringify(report.at(-1)));
}
await b.close();await fs.writeFile(out+'/browser.json',JSON.stringify(report,null,2));

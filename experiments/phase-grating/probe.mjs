import {chromium} from 'playwright';
import spart from '@sparticuz/chromium';
import fs from 'node:fs/promises';
import {schedule,TARGET} from './model.mjs';
const out=process.argv[2];await fs.mkdir(out,{recursive:true});
let a=0,b=6;for(let i=0;i<60;i++){let t=(a+b)/2;if(schedule(t,'mono').depthX<TARGET)a=t;else b=t}const root=(a+b)/2;
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
let rows=[];
for(const [name,width,height] of [['H',1280,720],['V',720,1280]]){
 const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:1.5});await p.goto('http://127.0.0.1:8768');await p.waitForFunction(()=>!!window.lab);
 for(const [mode,t] of [['mono',root],['cross',6]]){
   const measured=await p.evaluate(([t,m])=>{let result=window.lab.set(t,m),r=document.querySelector('#detector').getBoundingClientRect();return {result,bounds:{x:r.x,y:r.y,w:r.width,h:r.height},dpr:devicePixelRatio,raw:window.lab.raw()}},[t,mode]);
   await p.screenshot({path:out+'/'+name+'-'+mode+'.png'});rows.push({name,mode,t,...measured});
 }await p.close()
}
await browser.close();await fs.writeFile(out+'/probe.json',JSON.stringify(rows,null,2));

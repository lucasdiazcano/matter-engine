import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs';
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const preview=process.argv.includes('--preview');const metrics=[];
for(const [name,w,h] of (process.argv.includes('--vertical')?[['V',720,1280]]:[['H',1280,720],['V',720,1280]])){
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:preview?1:1.5});let errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:8153/?capture');await page.waitForFunction(()=>window.ready);fs.mkdirSync('../'+name,{recursive:true});
 for(const i of preview?[0,48,96,191]:Array.from({length:192},(_,i)=>i)){
  const t=performance.now();await page.evaluate(i=>window.setFrame(i),i);const s=await page.evaluate(()=>window.sceneStatus());await page.screenshot({path:'../'+name+'/'+String(i).padStart(4,'0')+'.png'});metrics.push({name,i,...s,ms:performance.now()-t});
 }
 if(errors.length)throw Error(errors.join('\n'));await page.close();
}
const path='../evidence/capture'+(preview?'-preview':'')+'.json';const merged=process.argv.includes('--vertical')?JSON.parse(fs.readFileSync(path,'utf8')).filter(x=>x.name==='H').concat(metrics):metrics;fs.writeFileSync(path,JSON.stringify(merged));
await browser.close();

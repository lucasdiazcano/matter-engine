import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs/promises';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
let probes=[];
for(const [name,width,height,ds] of [['H',1280,720,1.5],['V',720,1280,1.5],['mobile',390,844,1]]){
 const page=await b.newPage({viewport:{width,height},deviceScaleFactor:ds});let errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto('http://127.0.0.1:8771/');await page.waitForFunction(()=>!!window.lab);
 for(let t of [0,.2,.6,2,4,7,12,18]){
  const result=await page.evaluate(t=>{let r=lab.set(t),p=lab.positions(t);return {...r,...p}},t);
  let n=result.actual.filter(r=>r>0).length; if(result.gl||result.stats.calls!==1||result.stats.triangles!==2160*n||result.centers.length!==n)throw Error(JSON.stringify(result));
  probes.push({name,t,n,...result.stats,centers:result.centers,actual:result.actual,expected:result.expected});
 }
 if(errors.length)throw Error(errors.join('\n'));await page.close()
}
await b.close();await fs.writeFile('../evidence/probes.json',JSON.stringify(probes,null,2));console.log(probes.map(p=>[p.name,p.t,p.n,p.calls,p.triangles]));

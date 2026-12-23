import spart from '@sparticuz/chromium';import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
 let data=[];for(const n of [48,128,256]){
  const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5});await p.goto('http://127.0.0.1:8779/q'+n+'/flow.html?capture');await p.waitForFunction(()=>window.witness);
  const times=[];for(let i=0;i<8;i++){const s=performance.now();await p.evaluate(t=>witness.setTime(t),1.9+i*.07);times.push(performance.now()-s);}
  await p.evaluate(()=>witness.setTime(2.4));await p.screenshot({path:'evidence/convergence/q'+n+'.png'});times.sort((a,b)=>a-b);data.push({n,medianSyncMs:times[4]});await p.close();
 }console.log(JSON.stringify(data));
}finally{await b.close();}

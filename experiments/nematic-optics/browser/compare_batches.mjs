import spart from '@sparticuz/chromium';import {chromium} from 'playwright';import {writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
 p.on("pageerror",e=>console.error(e));await p.goto('http://127.0.0.1:8782/?capture');await p.waitForFunction(()=>window.witness);
 await p.evaluate(()=>witness.render(40));
 const r=await p.evaluate(()=>witness.compareBatches());
 if(Object.values(r).some(x=>x.gl||x.rgbRms>1.0||x.instancedCalls>=x.explicitCalls))throw Error(JSON.stringify(r));
 console.log(r);await writeFile('../evidence/batch-compare.json',JSON.stringify(r,null,2));
}finally{await b.close()}

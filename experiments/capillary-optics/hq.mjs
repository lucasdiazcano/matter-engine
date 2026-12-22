import {chromium} from 'playwright-core';import fs from 'node:fs';import http from 'node:http';
const server=http.createServer((req,res)=>{const p=new URL(req.url,'http://localhost').pathname==='/'?'index.html':new URL(req.url,'http://localhost').pathname.slice(1);if(!['index.html','drop.js','physics.mjs'].includes(p)){res.statusCode=404;res.end();return;}res.setHeader('content-type',(p.endsWith('.js')||p.endsWith('.mjs'))?'text/javascript':'text/html');res.end(fs.readFileSync(p));});await new Promise(r=>server.listen(4213,'127.0.0.1',r));
let b;try{
 b=await chromium.launch({executablePath:process.env.MATTER_CHROMIUM_PATH??'/tmp/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 const p=await b.newPage({viewport:{width:960,height:960}});p.on('pageerror',e=>console.error('PAGEERR',e.message));
 await p.goto('http://127.0.0.1:4213/?hq=1');await p.waitForFunction(()=>window.ready===true,{},{timeout:45000});
 const result=[];
 for(const material of [0,1])for(const t of [0,1.5]){
 const r=await p.evaluate(([t,m])=>window.draw(t,m),[t,material]);result.push({t,material,...r});
 await p.locator('canvas').screenshot({path:'hq-'+material+'-'+t+'.png'});
 }
 await p.evaluate(()=>window.draw(.5,0,.8,-.5));await p.locator('canvas').screenshot({path:'hq-moved-light.png'});
 fs.writeFileSync('hq-metrics.json',JSON.stringify(result,null,2));console.log(result);
}finally{await b?.close();server.close();}

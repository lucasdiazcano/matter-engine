import {chromium} from '@playwright/test';import fs from 'node:fs';import http from 'node:http';
const server=http.createServer((req,res)=>{const p=new URL(req.url,'http://localhost').pathname==='/'?'index.html':new URL(req.url,'http://localhost').pathname.slice(1);if(!['index.html','ice.js','ice-0.rg16f','ice-1.rg16f','meta.json'].includes(p)){res.statusCode=404;res.end();return;}res.setHeader('content-type',p.endsWith('.js')?'text/javascript':p.endsWith('.html')?'text/html':p.endsWith('.json')?'application/json':'application/octet-stream');res.end(fs.readFileSync(p));});await new Promise(r=>server.listen(4216,'127.0.0.1',r));
let b;try{
 b=await chromium.launch({executablePath:process.env.MATTER_CHROMIUM_PATH??'/tmp/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:960,height:960}});p.on('pageerror',e=>console.error('PAGEERR',e.message));await p.goto('http://127.0.0.1:4216/?hq=1');await p.waitForFunction(()=>window.ready===true,{},{timeout:45000});
 let r=[];
 for(const v of [0,1])for(const s of [0]){const m=await p.evaluate(([v,s])=>window.draw(47,v,.42,-.22,s),[v,s]);r.push({v,s,...m});await p.locator('canvas').screenshot({path:'hq-'+v+'-'+s+'.png'});}
 await p.evaluate(()=>window.draw(47,1,.72,.40,0));await p.locator('canvas').screenshot({path:'hq-angled.png'});
 fs.writeFileSync('hq.json',JSON.stringify(r,null,2));console.log(r);
}finally{await b?.close();server.close();}

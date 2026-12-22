import {chromium} from 'playwright-core';
import fs from 'node:fs';
import http from 'node:http';
const server=http.createServer((req,res)=>{const p=req.url==='/'?'index.html':req.url.slice(1);if(!['index.html','render.js','density.rg8','meta.json'].includes(p)){res.statusCode=404;res.end();return;}res.setHeader('content-type',p.endsWith('.js')?'text/javascript':p.endsWith('.html')?'text/html':p.endsWith('.json')?'application/json':'application/octet-stream');res.end(fs.readFileSync(p));});await new Promise(r=>server.listen(4212,'127.0.0.1',r));
const b=await chromium.launch({executablePath:process.env.MATTER_CHROMIUM_PATH??'/tmp/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
const p=await b.newPage({viewport:{width:420,height:420}});
p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto('http://127.0.0.1:4212');await p.waitForFunction(()=>window.ready===true,{},{timeout:30000});
let m=[];
fs.mkdirSync('frames',{recursive:true});for(let i=0;i<48;i++){const q=4,t=2.2*i/47;
const r=await p.evaluate(([t,q])=>window.draw(t,q),[t,q]);m.push({t,q,...r});await p.locator('canvas').screenshot({path:'frames/'+String(i).padStart(3,'0')+'.png'});
}
fs.writeFileSync('animate-metrics.json',JSON.stringify(m,null,2));console.log(m);
}finally{await b.close();server.close()}

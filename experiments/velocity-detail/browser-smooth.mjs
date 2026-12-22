import {chromium} from '@playwright/test';import fs from 'node:fs';import http from 'node:http';
const server=http.createServer((req,res)=>{const p=req.url==='/'?'index.html':req.url.slice(1);if(!['index.html','render.js','density.rg8','maps.rgba16f','meta.json'].includes(p)){res.statusCode=404;res.end();return;}res.setHeader('content-type',p.endsWith('.js')?'text/javascript':p.endsWith('.html')?'text/html':p.endsWith('.json')?'application/json':'application/octet-stream');res.end(fs.readFileSync(p));});await new Promise(r=>server.listen(4214,'127.0.0.1',r));
let b;try{
 b=await chromium.launch({executablePath:process.env.MATTER_CHROMIUM_PATH??'/tmp/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:420,height:420}});p.on('pageerror',e=>console.error('PAGEERR',e.message));
 await p.goto('http://127.0.0.1:4214');await p.waitForFunction(()=>window.ready===true,{},{timeout:45000});
 const count=await p.evaluate(()=>window.frameCount);let results=[];
 for(const mode of [0,1]){
 fs.mkdirSync('frames-'+mode,{recursive:true});
 for(let i=0;i<58;i++){const k=i*(count-1)/57;
  const r=await p.evaluate(([i,m])=>window.draw(i,m,1),[k,mode]);results.push({i,mode,...r});
  await p.locator('canvas').screenshot({path:'frames-'+mode+'/'+String(i).padStart(3,'0')+'.png'});
 }
 }
 fs.writeFileSync('browser.json',JSON.stringify(results,null,2));console.log(results.length);
}finally{await b?.close();server.close();}

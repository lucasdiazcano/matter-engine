import {chromium} from '@playwright/test';import fs from 'node:fs';import http from 'node:http';
const server=http.createServer((req,res)=>{const p=req.url==='/'?'index.html':req.url.slice(1);if(!['index.html','ice.js','ice-0.rg16f','ice-1.rg16f','meta.json'].includes(p)){res.statusCode=404;res.end();return;}res.setHeader('content-type',p.endsWith('.js')?'text/javascript':p.endsWith('.html')?'text/html':p.endsWith('.json')?'application/json':'application/octet-stream');res.end(fs.readFileSync(p));});await new Promise(r=>server.listen(4216,'127.0.0.1',r));
let b;try{
 b=await chromium.launch({executablePath:process.env.MATTER_CHROMIUM_PATH??'/tmp/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:640,height:640}});p.on('pageerror',e=>console.error('PAGEERR',e.message));await p.goto('http://127.0.0.1:4216');await p.waitForFunction(()=>window.ready===true,{},{timeout:45000});
 let r=[];
 for(const v of [0,1]){
 fs.mkdirSync('frames-'+v,{recursive:true});
 for(let k=0;k<48;k++){const m=await p.evaluate(([k,v])=>window.draw(k,v,.42,-.22,0),[k,v]);r.push({v,k,...m});await p.locator('canvas').screenshot({path:'frames-'+v+'/'+String(k).padStart(3,'0')+'.png'});}
 }
 fs.writeFileSync('motion.json',JSON.stringify(r,null,2));console.log(r);
}finally{await b?.close();server.close();}

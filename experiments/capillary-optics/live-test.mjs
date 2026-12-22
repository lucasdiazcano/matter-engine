import {chromium} from 'playwright-core';import fs from 'node:fs';import http from 'node:http';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const server=http.createServer((req,res)=>{const url=new URL(req.url,'http://localhost'),p=url.pathname==='/'?'index.html':url.pathname.slice(1);if(!['index.html','drop.js','physics.mjs'].includes(p)){res.statusCode=404;res.end();return;}res.setHeader('content-type',p.endsWith('.html')?'text/html':'text/javascript');res.end(fs.readFileSync(p));});await new Promise(r=>server.listen(4213,'127.0.0.1',r));
let b;try{
 b=await chromium.launch({executablePath:process.env.MATTER_CHROMIUM_PATH??'/tmp/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:640,height:640}});const err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto('http://127.0.0.1:4213/?live=1&low=1');await p.waitForFunction(()=>window.ready);
 const hash=async()=>createHash('sha256').update(await p.locator('canvas').screenshot()).digest('hex');
 const a=await hash();await p.waitForTimeout(500);const c=await hash();assert.notEqual(a,c);
 await p.keyboard.press('Space');await p.waitForTimeout(500);const d=await hash();await p.waitForTimeout(500);assert.equal(d,await hash());
 await p.keyboard.press('2');await p.waitForTimeout(450);assert.notEqual(d,await hash());
 assert.deepEqual(err,[]);console.log('live changed, pause held, material switch changed; no page errors');
}finally{await b?.close();server.close();}

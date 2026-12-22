import {chromium} from '@playwright/test';import fs from 'node:fs';import http from 'node:http';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const server=http.createServer((req,res)=>{const path=new URL(req.url,'http://localhost').pathname,p=path==='/'?'index.html':path.slice(1);if(!['index.html','render.js','density.rg8','maps.rgba16f','meta.json'].includes(p)){res.statusCode=404;res.end();return;}res.setHeader('content-type',p.endsWith('.js')?'text/javascript':p.endsWith('.html')?'text/html':p.endsWith('.json')?'application/json':'application/octet-stream');res.end(fs.readFileSync(p));});await new Promise(r=>server.listen(4215,'127.0.0.1',r));
let b;try{
 b=await chromium.launch({executablePath:process.env.MATTER_CHROMIUM_PATH??'/tmp/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:224,height:224}});let err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto('http://127.0.0.1:4215/?live=1&low=1');await p.waitForFunction(()=>window.ready);
 const hash=async()=>createHash('sha256').update(await p.locator('canvas').screenshot()).digest('hex');
 await p.keyboard.press('r');await p.waitForFunction(()=>Number(document.querySelector('canvas').dataset.time)>0.1);
 await p.keyboard.press('Space');await p.waitForFunction(()=>document.querySelector('canvas').dataset.playing==='false');
 const d=await hash();await p.waitForTimeout(500);assert.equal(d,await hash());
 await p.keyboard.press('1');await p.waitForFunction(()=>document.querySelector('canvas').dataset.mode==='0');assert.notEqual(d,await hash());
 await p.keyboard.press('r');await p.waitForTimeout(350);assert.deepEqual(err,[]);
 console.log('live changed, pause held, mode changed and restarted without exceptions');
}finally{await b?.close();server.close();}

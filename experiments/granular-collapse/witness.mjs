import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright-core');
const folder=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(folder,'../..');
const mime={'.js':'text/javascript','.html':'text/html','.json':'application/json','.bin':'application/octet-stream'};
const server=http.createServer((req,res)=>{
  const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  if(!p.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
  if(!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(res);
}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
const executable=process.env.MATTER_CHROMIUM_PATH||await require('@sparticuz/chromium').executablePath();
const b=await chromium.launch({executablePath:executable,args:['--no-sandbox','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const out=path.join(folder,'witness');fs.mkdirSync(out,{recursive:true});
try{
 const p=await b.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 const url='http://127.0.0.1:'+server.address().port+'/experiments/granular-collapse/index.html?capture=1';
 await p.goto(url);await p.waitForFunction(()=>typeof window.renderAt==='function',{},{timeout:30000});
 const meta=await p.evaluate(()=>window.matterMeta);
 const results=[];
 const preview=process.argv.includes('--preview');
 for(const variant of ['smooth','friction']){
  const n=meta.variants[variant].frames;
  for(const i of preview?[0,12,24,n-1]:Array.from({length:n},(_,i)=>i)){
   const start=performance.now();
   const r=await p.evaluate(([variant,i])=>({info:window.renderAt(variant,i,{size:640}),img:document.querySelector('canvas').toDataURL()}),[variant,i]);
   assert.equal(r.info.glError,0);assert.equal(r.info.instances,meta.n);
   fs.writeFileSync(path.join(out,variant+'-'+String(i).padStart(3,'0')+'.png'),Buffer.from(r.img.split(',')[1],'base64'));
   results.push({...r.info,readbackWallMs:performance.now()-start});
  }
  if(preview){
   const r=await p.evaluate(variant=>({info:window.renderAt(variant,16,{size:1024,zoom:'macro'}),img:document.querySelector('canvas').toDataURL()}),variant);
   fs.writeFileSync(path.join(out,variant+'-macro.png'),Buffer.from(r.img.split(',')[1],'base64'));
   results.push(r.info);
  }
 }
 assert.deepEqual(errors,[]);
 fs.writeFileSync(path.join(out,preview?'preview.json':'metrics.json'),JSON.stringify(results,null,2));
 console.log('draws',results.length,'zero WebGL errors',results.slice(0,1));
}finally{await b.close();server.close()}

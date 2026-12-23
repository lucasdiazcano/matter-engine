import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs';
const mode=process.argv[2]||'preview',b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
let rows=[],errors=[];
try{
 for(const [a,w,h] of [['H',1280,720],['V',720,1280]]){
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.goto('http://127.0.0.1:8060/?capture=1');await p.waitForFunction(()=>window.ready===true);
  if(a==='H'&&mode==='preview'){let diag=await p.evaluate(()=>window.diagnostic());if(diag.some(r=>r.gl))throw Error('diagnostic GL');fs.writeFileSync('evidence/gpu-diagnostic.json',JSON.stringify(diag))}
  fs.mkdirSync('evidence/'+a,{recursive:true});for(const f of mode==='preview'?[0,60,120,167,191]:Array.from({length:192},(_,i)=>i)){
    const start=performance.now(),r=await p.evaluate(f=>window.renderAt(f),f);if(r.gl||errors.length||r.records.some(x=>x.uniformError>2e-6))throw Error(JSON.stringify({r,errors}));
    await p.screenshot({path:mode==='preview'?'evidence/'+a+'-preview-'+f+'.png':'evidence/'+a+'/'+String(f).padStart(4,'0')+'.png'});rows.push({a,f,ms:performance.now()-start,...r});
  }
  await p.close();
 }
 fs.writeFileSync('evidence/web-'+mode+'.json',JSON.stringify(rows,null,2));
 if(mode==='preview'){
  const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});await p.goto('http://127.0.0.1:8060/');await p.waitForFunction(()=>window.ready===true);await p.locator('button').click();let st=await p.evaluate(()=>window.state());await p.waitForTimeout(200);let frozen=await p.evaluate(()=>window.state());if(!st.paused||st.frame!==frozen.frame)throw Error('pause failed');await p.evaluate(()=>window.renderAt(140));await p.screenshot({path:'evidence/mobile.png'});await p.locator('button').click();await p.waitForTimeout(200);let resumed=await p.evaluate(()=>window.state());if(resumed.paused)throw Error('resume failed');fs.writeFileSync('evidence/mobile.json',JSON.stringify({st,frozen,resumed}));await p.close();
 }
}finally{await b.close()}

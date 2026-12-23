import spart from '@sparticuz/chromium';import {chromium} from 'playwright';import {mkdir,writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
 const mode=process.argv[2]||'preview',fmt=process.argv[3]||'H',viewport=fmt==='H'?{width:1280,height:720}:{width:720,height:1280};
 const p=await b.newPage({viewport,deviceScaleFactor:mode==='final'?1.5:1});p.on('pageerror',e=>console.error(e));await p.goto('http://127.0.0.1:8781/?capture');await p.waitForFunction(()=>window.witness,{},{timeout:60000});
 const path='../evidence/'+fmt+'-'+mode;await mkdir(path,{recursive:true});
 let frames=mode==='final'?Array.from({length:192},(_,i)=>Math.round(i*192/191)):[0,96,192],metrics=[],timings=[];
 for(let i=0;i<frames.length;i++){let t=performance.now(),r=await p.evaluate(i=>witness.render(i),frames[i]);if(r.some(x=>x.error>1e-6||x.markerError>1e-12||x.gl))throw Error(JSON.stringify(r));metrics.push(...r);await p.screenshot({path:path+'/'+String(i).padStart(4,'0')+'.png'});timings.push(performance.now()-t);}
 timings.sort((a,b)=>a-b);const result={frames:frames.length,componentChecks:metrics.length,maxColorOrConcentrationError:Math.max(...metrics.map(x=>x.error)),maxMarkerError:Math.max(...metrics.map(x=>x.markerError)),drawCallsPerSpecimen:[Math.min(...metrics.map(x=>x.calls)),Math.max(...metrics.map(x=>x.calls))],medianCaptureMs:timings[timings.length>>1],viewport,deviceScale:mode==='final'?1.5:1};console.log(result);await writeFile(path+'/metrics.json',JSON.stringify(result,null,2));
}finally{await b.close();}

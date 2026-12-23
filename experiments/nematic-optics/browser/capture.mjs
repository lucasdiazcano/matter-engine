import spart from '@sparticuz/chromium';import {chromium} from 'playwright';import {mkdir,writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
 const mode=process.argv[2]||'preview',fmt=process.argv[3]||'H',viewport=fmt==='H'?{width:1280,height:720}:{width:720,height:1280};
 const p=await b.newPage({viewport,deviceScaleFactor:mode==='final'?1.5:1});p.on('pageerror',e=>console.error(e));await p.goto('http://127.0.0.1:8782/?capture');await p.waitForFunction(()=>window.witness);
 const path='../evidence/'+fmt+'-'+mode;await mkdir(path,{recursive:true});const frames=mode==='final'?Array.from({length:192},(_,i)=>i):[0,32,64,95,128,160,191];
 let m=[],times=[];
 for(let i=0;i<frames.length;i++){
  const t=performance.now(),r=await p.evaluate(i=>witness.render(i),frames[i]);if(r.pixelError>2||r.orientationError>2e-6||r.gl)throw Error(JSON.stringify(r));m.push(r);
  await p.screenshot({path:path+'/'+String(i).padStart(4,'0')+'.png'});times.push(performance.now()-t);
 }
 times.sort((a,b)=>a-b);
 const result={frames:frames.length,maxRgbByteError:Math.max(...m.map(r=>r.pixelError)),maxRenderedDirectorError:Math.max(...m.map(r=>r.orientationError)),drawCalls:m[0].calls,medianCaptureMs:times[times.length>>1],viewport,deviceScale:mode==='final'?1.5:1};
 console.log(result);await writeFile(path+'/metrics.json',JSON.stringify(result,null,2));
}finally{await b.close();}

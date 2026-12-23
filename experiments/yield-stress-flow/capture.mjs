import spart from '@sparticuz/chromium';import {chromium} from 'playwright';import {mkdir,writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
 const mode=process.argv[2]||'preview';let fmt=process.argv[3]||'H';
 const size=fmt==='H'?{width:1280,height:720}:{width:720,height:1280};
 const p=await b.newPage({viewport:size,deviceScaleFactor:mode==='preview'?1:1.5});
 p.on('pageerror',e=>console.error(e));await p.goto('http://127.0.0.1:8777/flow.html?capture');await p.waitForFunction(()=>window.witness);
 let probe=await p.evaluate(()=>({probe:witness.probe(),stats:witness.stats()}));console.log(JSON.stringify(probe));if(probe.probe.some(x=>x.err>9e-6||x.glError))throw Error('GPU probe failed');
 const folder='evidence/'+fmt+'-'+mode;await mkdir(folder,{recursive:true});
 let times=[]; let frames=mode==='preview'?[0,1.2,2.4]:Array.from({length:192},(_,i)=>i*2.4/191);
 for(let i=0;i<frames.length;i++){const s=performance.now();let e=await p.evaluate(t=>witness.setTime(t),frames[i]);if(e.some(x=>x))throw Error('GL error');await p.screenshot({path:folder+'/'+String(i).padStart(4,'0')+'.png',animations:'disabled'});times.push(performance.now()-s);}
 times.sort((a,b)=>a-b);await writeFile(folder+'/metrics.json',JSON.stringify({probe,frames:frames.length,medianScreenshotMs:times[times.length>>1],size},null,2));console.log('done',fmt,mode,times[times.length>>1]);
}finally{await b.close();}

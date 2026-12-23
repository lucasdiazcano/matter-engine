import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{const p=await b.newPage({viewport:{width:1000,height:620},deviceScaleFactor:1});let errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});await p.goto('http://127.0.0.1:8060/check-glb.html');await p.waitForFunction(()=>window.ready===true);
let summary=await p.evaluate(()=>window.summary),rows=[];if(summary.meshes.length!==4||Math.abs(summary.duration-8)>1e-6||summary.tracks.length!==4)throw Error(JSON.stringify(summary));
for(let f=0;f<=192;f++){let r=await p.evaluate(f=>window.evaluateFrame(f),f);if(r.gl||errors.length||r.mesh.some(x=>x.relativeCovarianceError>.0016||x.relativeSurfaceError>.00085||x.centerErrorM>1e-8))throw Error(JSON.stringify({r,errors}));rows.push(r);if([0,84,168,192].includes(f))await p.screenshot({path:'evidence/glb-'+f+'.png'});}
fs.writeFileSync('evidence/glb-browser.json',JSON.stringify({summary,rows},null,2));console.log(summary);
}finally{await b.close()}

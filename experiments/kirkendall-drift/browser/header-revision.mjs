// Text-only correction witness: do not re-render the simulation.
import spart from '@sparticuz/chromium';import {chromium} from 'playwright';import {writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
 const out=[];
 for(const fmt of ['H','V']){
  const viewport=fmt==='H'?{width:1280,height:720}:{width:720,height:1280};const p=await b.newPage({viewport,deviceScaleFactor:1.5});
  await p.goto('http://127.0.0.1:8782/?capture');await p.waitForFunction(()=>window.witness);await p.evaluate(()=>witness.render(0));
  const measure=()=>{let r=document.querySelector('.lead').getBoundingClientRect(),panels=document.querySelector('.panels').getBoundingClientRect(),t=document.querySelector('#time').getBoundingClientRect();return {lead:[r.x,r.y,r.width,r.height],panels:[panels.x,panels.y,panels.width,panels.height],time:[t.x,t.y,t.width,t.height],ratio:devicePixelRatio};};
  const before=await p.evaluate(measure);
  await p.evaluate(()=>document.querySelector('.lead').textContent=document.querySelector('.lead').textContent.replace('silver marker','inert marker'));
  const after=await p.evaluate(measure);
  if(JSON.stringify(before)!==JSON.stringify(after))throw Error('layout changed: '+JSON.stringify({before,after}));
  const [x,y,w,h]=after.lead,r=after.ratio;let box=[Math.floor(x*r)-1,Math.floor(y*r)-1,Math.ceil((x+w)*r)+1,Math.ceil((y+h)*r)+1];
  const rect=after.time; if(!(x+w<rect[0]||rect[0]+rect[2]<x||y+h<=rect[1]||rect[1]+rect[3]<=y))throw Error('clock overlap');
  await p.screenshot({path:'../evidence/'+fmt+'-corrected-header.png'});out.push({fmt,box,before,after});await p.close();
 }
 await writeFile('../evidence/header-revision.json',JSON.stringify(out,null,2));console.log(JSON.stringify(out));
}finally{await b.close();}

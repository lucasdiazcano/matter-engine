import spart from '@sparticuz/chromium';import {chromium} from 'playwright';import {writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
 await p.goto('http://127.0.0.1:8782/?capture');await p.waitForFunction(()=>window.witness);await p.evaluate(()=>witness.render(40));
 let result=await p.evaluate(()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,innerWidth,innerHeight,
   panels:[...document.querySelectorAll('.panel')].map(x=>{const b=x.getBoundingClientRect();return [b.x,b.y,b.right,b.bottom]})}));
 if(result.width>390||result.height>844||result.panels.some(p=>p[2]>390||p[3]>844))throw Error(JSON.stringify(result));
 await p.screenshot({path:'../evidence/mobile-390.png'});
 await p.evaluate(()=>witness.play());await p.waitForTimeout(250);await p.evaluate(()=>witness.pause());
 const a=await p.evaluate(()=>witness.current);await p.waitForTimeout(150);const c=await p.evaluate(()=>witness.current);
 if(a===40||a!==c)throw Error('play/pause failed');
 result={...result,playedTo:a,pausedAt:c};console.log(result);await writeFile('../evidence/mobile.json',JSON.stringify(result,null,2));
}finally{await b.close()}

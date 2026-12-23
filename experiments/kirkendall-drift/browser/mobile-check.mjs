import spart from '@sparticuz/chromium';import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
 const p=await b.newPage({viewport:{width:390,height:844}});await p.goto('http://127.0.0.1:8781/');await p.waitForFunction(()=>window.witness);
 await p.waitForTimeout(200);await p.locator('#play').click();let t=await p.locator('#time').textContent();await p.waitForTimeout(300);let still=await p.locator('#time').textContent();if(t!==still)throw Error('pause failed');await p.locator('#play').click();await p.waitForTimeout(350);let after=await p.locator('#time').textContent();if(after===still)throw Error('resume failed');await p.locator('#play').click();let layout=await p.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,metrics:witness.render(192)}));if(layout.width!==layout.scroll||layout.metrics.some(x=>x.gl))throw Error('layout or GL');await p.screenshot({path:'../evidence/mobile.png'});console.log(JSON.stringify({t,still,after,layout},null,2));
}finally{await b.close();}

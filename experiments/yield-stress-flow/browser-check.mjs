import spart from '@sparticuz/chromium';import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:await spart.executablePath(), args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
 const p=await b.newPage({ viewport:{width:390,height:844} });await p.goto('http://127.0.0.1:8778/flow.html');await p.waitForFunction(()=>window.witness);
 await p.waitForTimeout(200);let before=await p.locator('#time').textContent();
 await p.locator('#play').click();let paused=await p.locator('#time').textContent();await p.waitForTimeout(300);
 let after=await p.locator('#time').textContent();if(after!==paused)throw Error('pause failed');
 await p.locator('#play').click();await p.waitForTimeout(300);let resumed=await p.locator('#time').textContent();if(resumed===after)throw Error('resume failed');
 await p.locator('#play').click();let layout=await p.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,errors:witness.setTime(2.4),sizes:[...document.querySelectorAll('canvas')].map(c=>[c.width,c.height])}));
 if(layout.width!==layout.scrollWidth||layout.errors.some(x=>x))throw Error('layout or GPU failed');
 await p.screenshot({path:'evidence/mobile.png'});
 console.log(JSON.stringify({before,paused,after,resumed,layout},null,2));
}finally{await b.close();}

import spart from '@sparticuz/chromium';import {chromium} from 'playwright';import assert from 'node:assert/strict';import {writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
 await p.goto('http://127.0.0.1:8782/');await p.waitForFunction(()=>window.witness);
 await p.getByRole('button',{name:'Pause'}).click();
 await p.locator('#sweep').fill('40');await p.waitForTimeout(150);
 const q=await p.evaluate(()=>({frame:witness.current,playing:witness.playing,w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight}));
 assert.deepEqual(q,{frame:40,playing:false,w:390,h:844});
 await p.screenshot({path:'../evidence/mobile-controls.png'});
 await p.getByRole('button',{name:'Play'}).click();await p.waitForTimeout(250);
 const r=await p.evaluate(()=>({frame:witness.current,playing:witness.playing}));assert.ok(r.frame!==40&&r.playing);
 await p.getByRole('button',{name:'Pause'}).click();console.log(q,r);
 await writeFile('../evidence/controls.json',JSON.stringify({paused:q,playing:r},null,2));
}finally{await b.close()}

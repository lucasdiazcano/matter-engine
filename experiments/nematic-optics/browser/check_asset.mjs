import spart from '@sparticuz/chromium';import {chromium} from 'playwright';import {writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});p.on('pageerror',e=>console.error(e));
 await p.goto('http://127.0.0.1:8782/asset-preview.html');await p.waitForFunction(()=>window.asset);
 const a=await p.evaluate(()=>asset.render(.55)),b2=await p.evaluate(()=>asset.render(-.65));
 if(a.gl||b2.gl||a.tiltCount!==18576||a.objects!==71||Math.abs(a.tiltMax-.85836565)>1e-6)throw Error(JSON.stringify(a));
 await p.screenshot({path:'../evidence/glb-webgl.png'});
 console.log(a);await writeFile('../evidence/glb-browser.json',JSON.stringify({a,b:b2},null,2));
}finally{await b.close();}

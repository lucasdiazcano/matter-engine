import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs';
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
for(const [k,w,h] of [['H',1280,720],['V',720,1280]]){
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});
 await page.goto('http://127.0.0.1:8766/experiments/wetting-memory/lab.html?capture');await page.waitForFunction(()=>window.ready===true);
 for(const i of [0,24,86,105]){const r=await page.evaluate(i=>window.drawFrame(i),i);if(r.gl)throw Error('GL');await page.screenshot({path:'deliver/prefix-'+k+'-'+i+'.png'});}
 await page.close();
}await browser.close();

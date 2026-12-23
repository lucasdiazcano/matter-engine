import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs';
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
let errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8154');await page.waitForFunction(()=>window.ready);
await page.locator('#pause').click();await page.locator('#slider').fill('96');
let paused=await page.evaluate(()=>window.current);await page.waitForTimeout(250);if(await page.evaluate(()=>window.current)!==paused)throw Error('pause failed');
await page.locator('#pause').click();await page.waitForTimeout(350);if(await page.evaluate(()=>window.current)===paused)throw Error('resume failed');
await page.locator('#pause').click();
const poses=[];
for(let i=0;i<192;i++){
 await page.evaluate(i=>window.setFrame(i),i);
 poses.push(await page.evaluate(()=>({frame:window.current,pose:window.auditPose(),status:window.sceneStatus()})));
}
const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
if(errors.length||overflow||poses.some(p=>p.status.glError))throw Error(JSON.stringify({errors,overflow}));
fs.writeFileSync('../evidence/pose.json',JSON.stringify({poses,mobile:{paused,resumed:true,overflow}}));
await browser.close();

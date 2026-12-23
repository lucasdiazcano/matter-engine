const {chromium}=require('playwright');const spart=require('@sparticuz/chromium').default;const fs=require('fs');
(async()=>{const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const probes={};
for(const [tag,w,h] of [['H',1280,720],['V',720,1280]]){
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});await page.goto('http://127.0.0.1:8770/compare-index.html?capture');await page.waitForFunction(()=>window.probes);for(let i of [20,50,75,110,160,220]){await page.evaluate(i=>window.setFrame(i),i);probes[tag+'-'+i]=await page.evaluate(()=>window.probes());await page.screenshot({path:'../evidence/probe-'+tag+'-'+i+'.png'});}await page.close();}
fs.writeFileSync('../evidence/probes.json',JSON.stringify(probes));await browser.close()})().catch(e=>{console.error(e);process.exitCode=1})

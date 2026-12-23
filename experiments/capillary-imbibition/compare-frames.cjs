const {chromium}=require('playwright');const spart=require('@sparticuz/chromium').default;const fs=require('fs');const assert=require('assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const probes={};for(const [tag,w,h] of [['H',1280,720],['V',720,1280]]){
 for(const name of ['compare-index','merged']){
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:8770/'+name+'.html?capture');await page.waitForFunction(()=>window.probes);for(let i of [0,20,50,75,110,160,220,246]){await page.evaluate(i=>window.setFrame(i),i);probes[tag+'-'+name+'-'+i]=await page.evaluate(()=>window.probes());await page.screenshot({path:'../evidence/compare-'+tag+'-'+name+'-'+i+'.png'});}assert.deepEqual(errors,[]);await page.close();}
}
fs.writeFileSync('../evidence/compare-probes.json',JSON.stringify(probes));await browser.close()})().catch(e=>{console.error(e);process.exitCode=1})

const {chromium}=require('playwright');const spart=require('@sparticuz/chromium').default;
const fs=require('fs'),path=require('path');
(async()=>{
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pilot=process.argv.includes('pilot');
for(const [tag,w,h] of [['H',1280,720],['V',720,1280]]){
  const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.goto('http://127.0.0.1:8771/?capture');await page.waitForFunction(()=>window.setFrame);
  const dir=path.resolve('../evidence',pilot?'pilot':tag);fs.mkdirSync(dir,{recursive:true});let records=[];
  for(const mode of ['y','loop']){
    await page.evaluate(mode=>window.setMode(mode),mode);await page.waitForTimeout(150);
    for(const i of pilot?[0,72,144]:Array.from({length:145},(_,i)=>i)){
      const t=performance.now();await page.evaluate(i=>window.setFrame(i),i);
      await page.screenshot({path:path.join(dir,tag+'-'+mode+'-'+String(i).padStart(3,'0')+'.png')});
      const state=await page.evaluate(()=>({lab:window.inspectLab(),projection:window.measureProjection()}));
      records.push({mode,i,ms:performance.now()-t,...state});
    }
  }
  fs.writeFileSync(path.resolve('../evidence',tag+(pilot?'-pilot':'')+'-browser.json'),JSON.stringify({records,errors}));
  console.log(tag,records.length,'errors',errors);await page.close();
}
await browser.close();
})().catch(e=>{console.error(e);process.exitCode=1});

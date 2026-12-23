const {chromium}=require('playwright');
const spart=require('@sparticuz/chromium').default;
const fs=require('fs');
(async()=>{const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const errors=[];const stats=[];
for(const [tag,w,h] of [['H',1280,720],['V',720,1280]]){
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8877/?capture');await page.waitForFunction(()=>window.ready===true);
 const dir='renders/'+tag;fs.mkdirSync(dir,{recursive:true});
 const indices=process.argv.includes('--pilot')?[0,30,60,119]:Array.from({length:120},(_,i)=>i);
 for(const i of indices){const start=performance.now();const s=await page.evaluate(i=>window.renderFrame(i),i);await page.screenshot({path:dir+'/'+String(i).padStart(4,'0')+'.png'});stats.push({tag,i,ms:performance.now()-start,...s});}
 await page.close();
}
await browser.close();fs.writeFileSync('capture-metrics.json',JSON.stringify({errors,stats},null,2));console.log(JSON.stringify({errors,stats:stats.slice(0,3)}));if(errors.length||stats.some(x=>x.gl))process.exit(1);
})().catch(e=>{console.error(e);process.exit(1)});

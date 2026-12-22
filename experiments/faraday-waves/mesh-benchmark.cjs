'use strict';
const fs=require('fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const spart=require(process.env.CHROMIUM_MODULE||'@sparticuz/chromium').default;
(async()=>{
const browser=await chromium.launch({executablePath:await spart.executablePath(),headless:true,args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pages={};for(const n of [64,96,128]){
 const page=await browser.newPage({viewport:{width:840,height:640},deviceScaleFactor:1});
 await page.goto('http://127.0.0.1:8782/?capture&mesh='+n);await page.waitForFunction(()=>window.ready||window.error);
 if(await page.evaluate(()=>window.error))throw Error(await page.evaluate(()=>window.error));pages[n]=page
}
let results={};for(const w of [840,960]){
 for(const page of Object.values(pages))await page.setViewportSize({width:w,height:640});
 const groups={64:[],96:[],128:[]};
 for(let j=0;j<24;j++)for(const n of (j%3===0?[64,96,128]:j%3===1?[96,128,64]:[128,64,96])){
  const r=await pages[n].evaluate(w=>lab.render(lab.data.clock_s.length-1,'supercritical',0,w,640,true),w);
  if(j>=4)groups[n].push(r)
 }
 results[w]=groups
}
fs.writeFileSync(process.argv[2],JSON.stringify(results,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

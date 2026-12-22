'use strict';
const fs=require('fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const spart=require(process.env.CHROMIUM_MODULE||'@sparticuz/chromium').default;
(async()=>{
const browser=await chromium.launch({executablePath:await spart.executablePath(),headless:true,args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
let page=await browser.newPage({viewport:{width:840,height:640},deviceScaleFactor:1});
await page.goto('http://127.0.0.1:8782/?capture');await page.waitForFunction(()=>window.ready||window.error);
if(await page.evaluate(()=>window.error))throw Error(await page.evaluate(()=>window.error));
const results={};for(let w of [840,960]){
 let groups={off:[],on:[]};
 for(let j=0;j<24;j++)for(let on of (j%2?[true,false]:[false,true])){
  let result=await page.evaluate(([w,on])=>lab.render(lab.data.clock_s.length-1,'supercritical',0,w,640,on),[w,on]);
  if(j>=4)groups[on?'on':'off'].push(result.ms)
 }
 results[w]=groups;
}
fs.writeFileSync(process.argv[2],JSON.stringify(results,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

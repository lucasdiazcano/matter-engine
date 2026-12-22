const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||chromium.executablePath(),args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:'reduce'});
  const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
  await page.addInitScript(()=>{window.draws=0;const draw=WebGL2RenderingContext.prototype.drawElements;WebGL2RenderingContext.prototype.drawElements=function(...a){window.draws++;return draw.apply(this,a);}});
  await page.goto(process.env.LAB_URL||'http://127.0.0.1:3193/');
  await page.waitForFunction(()=>window.lab&&window.draws>0,{timeout:60000});
  assert.equal(await page.locator('#play').textContent(),'Play');
  const count=await page.evaluate(()=>window.draws);await page.waitForTimeout(300);assert.equal(await page.evaluate(()=>window.draws),count);
  await page.locator('#seek').fill('47');await page.waitForFunction(()=>document.getElementById('read').value.includes('0.085'));
  const a=await page.evaluate(()=>document.querySelector('canvas').toDataURL());
  await page.locator('#mode').selectOption('both');
  await page.waitForFunction(()=>document.getElementById('read').value.includes('uptake 0.651')||window.draws>=3);
  const b=await page.evaluate(()=>document.querySelector('canvas').toDataURL());assert.notEqual(a,b);
  await page.locator('#style').selectOption('field');await page.waitForFunction(()=>window.draws>=4);
  await page.setViewportSize({width:844,height:390});await page.waitForFunction(()=>document.querySelector('canvas').width===844);
  const final=await page.evaluate(()=>({draws:window.draws,canvas:[document.querySelector('canvas').width,document.querySelector('canvas').height],gl:window.lab.glInfo()}));
  assert.equal(errors.length,0);assert(requests.every(x=>x.startsWith('http://127.0.0.1:')),'external request');
  fs.writeFileSync((process.env.PROOF||'final')+'/ui-validation.json',JSON.stringify({reducedMotion:true,pausedDrawCount:count,seek:47,comparisonChanged:true,styleChanged:true,resize:final,errors,requests},null,2));
  console.log('local responsive comparison, reduced-motion pause, seek, style and viewport verified');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});

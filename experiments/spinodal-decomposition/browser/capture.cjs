const { chromium }=require('playwright');
const spart=require('@sparticuz/chromium').default;
const fs=require('fs'),crypto=require('crypto');
(async()=>{const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const base='http://127.0.0.1:8793/web/';const errors=[];const mode=process.argv[2]||'preview';const layouts=mode==='preview'?[['preview',920,720]]:[['H',920,740],['V',1000,790]];
const results=[];
for(const [layout,width,height] of layouts){const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});await page.goto(base+'?capture');await page.waitForFunction(()=>window.ready);
const folder='../output/capture/'+layout;fs.mkdirSync(folder,{recursive:true});
for(const name of ['symmetric','minority']){let list=mode==='preview'?[0,12,32,72]:Array.from({length:73},(_,i)=>i);for(const i of list){const start=performance.now();const meta=await page.evaluate(async ([name,i])=>{const m=await lab.setFrame(name,i);return m},[name,i]);const png=await page.locator('canvas').screenshot({animations:'disabled'});const path=folder+'/'+name+'-'+String(i).padStart(3,'0')+'.png';fs.writeFileSync(path,png);results.push({layout,name,i,ms:performance.now()-start,sha:crypto.createHash('sha256').update(png).digest('hex'),...meta});}console.log(layout,name,list.length)}
await page.close();}
fs.writeFileSync('../output/capture/'+mode+'.json',JSON.stringify({errors,results},null,2));await browser.close();if(errors.length||results.some(r=>r.glError))throw Error(JSON.stringify(errors));
})().catch(e=>{console.error(e);process.exit(1)});

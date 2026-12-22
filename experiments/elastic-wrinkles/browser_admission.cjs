// Production-path witness: no full raw field or public network access needed.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const crypto=require('node:crypto');
const url=process.env.LAB_URL||'http://127.0.0.1:8765/browser.html';
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN,headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:720}});
 const requested=[],errors=[];page.on('request',r=>requested.push(r.url()));page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*.f32',r=>r.abort());
 await page.goto(url);await page.waitForFunction(()=>!!window.lab);
 const info=await page.evaluate(()=>lab.init());
 await page.evaluate(()=>lab.setSize(1280,720));
 const hashes=[];
 for(const i of [0,37,95]){
  await page.evaluate(i=>lab.render(i,true),i);
  const png=await page.evaluate(()=>document.querySelector('canvas').toDataURL());
  hashes.push(crypto.createHash('sha256').update(Buffer.from(png.split(',')[1],'base64')).digest('hex'));
 }
 const rejected=await page.evaluate(()=>{try{lab.render(0,false);return false}catch{return true}});
 if(requested.some(x=>x.endsWith('.f32'))||requested.filter(x=>x.endsWith('.wrk')).length!==2||!rejected||errors.length||new Set(hashes).size!==3)throw Error('pack-only rendering contract failed');
 console.log(JSON.stringify({info,packRequests:requested.filter(x=>x.endsWith('.wrk')),rawRequests:0,rawFallbackRejected:rejected,hashes,errors},null,2));
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});

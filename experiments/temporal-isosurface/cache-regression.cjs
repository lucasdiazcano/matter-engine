const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const out=process.env.PROOF||'proof',base=process.env.LAB_URL||'http://127.0.0.1:3188/';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||chromium.executablePath(),args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const opts=[{name:'sphere',pair:0,alpha:.2,mode:'tet',w:320,h:240,style:1},
   {name:'sphere',pair:0,alpha:.8,mode:'ray',w:320,h:240,steps:96,style:1},
   {name:'sphere',pair:0,alpha:.5,mode:'tet',w:320,h:240,style:0},
   {name:'birth',pair:0,alpha:.9,mode:'tet',w:320,h:240,style:1},
   {name:'sphere',pair:0,alpha:.2,mode:'tet',w:320,h:240,style:1}];
 const report={};
 try{
  for(const version of ['baseline','cache']){
   const context=await browser.newContext();const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+(version==='baseline'?'baseline.html':'index.html'));
   await page.waitForFunction(()=>!!window.lab);
   report[version]=[];
   for(const o of opts){
    const r=await page.evaluate(o=>window.lab.render(o),o);report[version].push({mode:o.mode,png:hash(Buffer.from(r.png.split(',')[1],'base64')),triangles:r.triangles});
   }
   if(version==='cache'){
    // Real short HTTP body: refuse before upload, retry safely after fault removed.
    const target='**/data/barkley96/recovery-000.f16';
    await page.route(target,r=>r.fulfill({status:200,body:Buffer.from([0,1])}));
    const q={name:'barkley96',pair:0,alpha:0,mode:'flyingHD',sample:0,w:320,h:240,style:1};
    await assert.rejects(page.evaluate(q=>window.lab.render(q),q),/bad endpoint size/);
    await page.unroute(target);
    const [a,b]=await page.evaluate(async q=>Promise.all([window.lab.render(q),window.lab.render({...q,name:'sphere',mode:'tet',alpha:.2})]),q);
    assert.equal(hash(Buffer.from(b.png.split(',')[1],'base64')),report[version][0].png,'serialized concurrent draw wrong');
    report.fault={recovered:!!a.png,serialized:true};
   }
   assert.equal(errors.length,0,errors.join(';'));await context.close();
  }
  assert.deepEqual(report.baseline,report.cache);
  fs.writeFileSync(out+'/regression.json',JSON.stringify(report,null,2));console.log('five tet/ray mode switches bit-exact; browser corrupt-response recovery and concurrent rendering pass');
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exit(1)});

const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const base=process.env.LAB_URL||'http://127.0.0.1:3188/';
const out=process.env.PROOF||'proof';fs.mkdirSync(out,{recursive:true});
const opt=(sample,w=960,h=540)=>{let q=30*sample/96,pair=Math.floor(q);return {name:'barkley96',pair,alpha:q-pair,sample,w,h,style:1,mode:'flyingHD'};};
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||chromium.executablePath(),args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const results=[], width=process.env.WIDTH?+process.env.WIDTH:960,height=process.env.HEIGHT?+process.env.HEIGHT:540;
 async function fresh(version){
  const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});
  const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    window.measure={uploads:[],bodies:[],deletes:0};
    const tx=WebGL2RenderingContext.prototype.texImage3D;
    WebGL2RenderingContext.prototype.texImage3D=function(...args){
      const t=performance.now(),r=tx.apply(this,args);
      window.measure.uploads.push({bytes:args[9]?.byteLength??0,format:args[2],ms:performance.now()-t});
      return r;
    };
    const del=WebGL2RenderingContext.prototype.deleteTexture;
    WebGL2RenderingContext.prototype.deleteTexture=function(...args){window.measure.deletes++;return del.apply(this,args);};
    const fetch0=window.fetch;
    window.fetch=async(...args)=>{
      const response=await fetch0(...args);
      if(/\.(f16|u32)$/.test(String(args[0]))){
       const body=response.arrayBuffer.bind(response);
       response.arrayBuffer=async()=>{let t=performance.now();const b=await body();window.measure.bodies.push({url:String(args[0]),bytes:b.byteLength,ms:performance.now()-t});return b;};
      }
      return response;
    };
  });
  await page.goto(base+(version==='baseline'?'baseline.html':'index.html'),{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>!!window.lab);
  return {page,ctx,errors};
 }
 async function reset(page){
  await page.evaluate(()=>{window.measure.uploads=[];window.measure.bodies=[];performance.clearResourceTimings();performance.setResourceTimingBufferSize(500);});
 }
 async function measure(page){
  return await page.evaluate(()=>({uploads:window.measure.uploads,bodies:window.measure.bodies,deletes:window.measure.deletes,
    resources:performance.getEntriesByType('resource').filter(r=>/\.(f16|u32)$/.test(r.name)).map(r=>({name:r.name,transfer:r.transferSize,decoded:r.decodedBodySize,encoded:r.encodedBodySize,duration:r.duration}))}));
 }
 async function pixelPass(version){
  const {page,ctx,errors}=await fresh(version);
  const checks=[];
  // 3 endpoints, fractional pair, reverse, distant seek, restart; reuse
  // exactly matching topology for a pair-end (sample 32 = pair 10, alpha 0).
  const seq=[opt(0,width,height),opt(16,width,height),{...opt(32,width,height),pair:9,alpha:1},
      opt(32,width,height),opt(33,width,height),opt(34,width,height),opt(31,width,height),
      opt(80,width,height),opt(95,width,height),opt(0,width,height)];
  for(let i=0;i<seq.length;i++){
    const r=await page.evaluate(o=>window.lab.render(o),seq[i]);
    const png=Buffer.from(r.png.split(',')[1],'base64');
    fs.writeFileSync(out+'/'+version+'-'+i+'.png',png);
    const tf=await page.evaluate(o=>window.lab.witnessEdges(o.name,o.pair,o.alpha,o.sample,'flyingHD'),seq[i]);
    checks.push({opt:seq[i],png:hash(png),tf:hash(Buffer.from(tf.base64,'base64')),triangles:r.triangles,times:r.timings,field:r.field});
  }
  const gl=await page.evaluate(()=>window.lab.glInfo());assert.equal(errors.length,0,errors.join(';'));
  await ctx.close();return {checks,gl};
 }
 async function timingPass(version,phase){
  const {page,ctx,errors}=await fresh(version);let rows=[];
  const warm=opt(28,width,height);
  if(phase==='warm')await page.evaluate(o=>window.lab.playbackFrame(o),warm);
  await reset(page);
  const seq=phase==='warm'?Array(12).fill(28):phase==='seek'?[0,16,31,33,30,80,95,0]:Array.from({length:12},(_,i)=>28+i);
  // Sequential displayed requestAnimationFrame submissions, no PNG or readPixels.
  // Measured timestamps are submission cadence, not actual monitor presentation.
  for(const n of seq)rows.push(await page.evaluate(o=>window.lab.playbackFrame(o),opt(n,width,height)));
  const telemetry=await measure(page);assert.equal(errors.length,0,errors.join(';'));
  if(version==='cache'){
    await page.evaluate(()=>window.lab.dispose());
    let failed=false;try{await page.evaluate(o=>window.lab.playbackFrame(o),warm);}catch(e){failed=/disposed/.test(String(e));}
    assert(failed,'disposed draw unexpectedly ran');
  }
  await ctx.close();return {version,phase,width,height,rows,telemetry};
 }
 try{
  if(!process.env.TIMING_ONLY){
   const a=await pixelPass('baseline'),b=await pixelPass('cache');
   for(let i=0;i<a.checks.length;i++){
    assert.equal(a.checks[i].tf,b.checks[i].tf,'geometry mismatch at '+i);
    assert.equal(a.checks[i].triangles,b.checks[i].triangles);
   }
   fs.writeFileSync(out+'/pixels.json',JSON.stringify({baseline:a,cache:b},null,2));
   console.log('geometry exact '+a.checks.length+'; png matches '+a.checks.filter((x,i)=>x.png===b.checks[i].png).length);
  }
  // Alternate ordering, independent fresh contexts with controlled no-store HTTP.
  for(const [i,phase] of ['forward','warm','seek','forward'].entries()){
   for(const version of i%2?['cache','baseline']:['baseline','cache']){
    const row=await timingPass(version,phase);
    results.push(row);console.log(version,phase,'field bytes',row.telemetry.bodies.filter(x=>x.url.endsWith('.f16')).reduce((a,x)=>a+x.bytes,0),'uploads',row.telemetry.uploads.reduce((a,x)=>a+x.bytes,0));
    fs.writeFileSync(out+'/timing.json',JSON.stringify(results,null,2));
   }
  }
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exit(1)});

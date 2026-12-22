// Isolated software-rendering comparison. Includes decode, upload, draw and
// full synchronous readback; not GPU timing or physical device FPS.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path');
const out=process.argv[2];
const url=process.env.LAB_URL||'http://127.0.0.1:8765/browser.html';
const median=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN,headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 try{
 const p=await browser.newPage();await p.goto(url);await p.waitForFunction(()=>!!window.lab);
 const info=await p.evaluate(()=>lab.init(true));const rows=[];
 for(const [w,h] of [[1920,1080],[1080,1920],[960,540],[540,960],[360,640]]){
  await p.evaluate(([w,h])=>lab.setSize(w,h),[w,h]);
  const values=await p.evaluate(()=>{
   let hi=[],lo=[],raw=[];
   for(let j=0;j<3;j++){lab.render(37,true,true,true);lab.render(37,true,true,false);lab.render(37,false,true,true);}
   // Alternating order to reduce systematic warming bias.
   for(let j=0;j<9;j++){
    const f=37;
    if(j%2){lo.push(lab.render(f,true,true,false).duration);hi.push(lab.render(f,true,true,true).duration);}
    else{hi.push(lab.render(f,true,true,true).duration);lo.push(lab.render(f,true,true,false).duration);}
    raw.push(lab.render(f,false,true,true).duration);
   }
   return {hi,lo,raw};
  });
  const save=async(fine)=>{const png=await p.evaluate(f=>{lab.render(37,true,true,f);return document.querySelector('canvas').toDataURL()},fine);
   fs.writeFileSync(path.join(out,`${w}x${h}-${fine?'fine':'vertex'}.png`),Buffer.from(png.split(',')[1],'base64'));};
  await save(true);await save(false);
  rows.push({w,h,highMedianMs:median(values.hi),vertexMedianMs:median(values.lo),rawHighMedianMs:median(values.raw),samples:values});
 }
 const result={info,rows};fs.writeFileSync(path.join(out,'benchmark.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});

const fs=require('node:fs'),path=require('node:path'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const out=process.env.PROOF||'proof';fs.mkdirSync(out,{recursive:true});
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||chromium.executablePath(),args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1000,height:780},deviceScaleFactor:1});
 await page.addInitScript(()=>{window.labManual=true});
 const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 await page.goto(process.env.LAB_URL||'http://127.0.0.1:3193/');await page.waitForFunction(()=>!!window.lab);
 const gl=await page.evaluate(()=>window.lab.glInfo());console.log(gl);
 const rows=[];
 async function capture(opts,file){
   const r=await page.evaluate(o=>window.lab.render(o),opts);
   fs.writeFileSync(path.join(out,file),Buffer.from(r.png.split(',')[1],'base64'));delete r.png;
   rows.push({...opts,...r});
 }
 try{
  if(process.argv[2]==='geometry'||process.argv[2]==='geometry-native'){
   for(const mode of ['one','both'])for(const frame of [0,47,143]){const r=await page.evaluate(([m,f,n])=>window.lab.geometryWitness(m,f,n),[mode,frame,process.argv[2]==='geometry-native']);fs.writeFileSync(path.join(out,`${mode}-${frame}-rest.f32`),Buffer.from(r.rest,'base64'));fs.writeFileSync(path.join(out,`${mode}-${frame}-world.f32`),Buffer.from(r.world,'base64'));}
  }else if(process.argv[2]==='portrait-preview'){
   for(const mode of ['one','both'])for(const frame of [0,47,143])for(const style of ['cutaway','diagnostic','chord'])await capture({frame,mode,style,w:960,h:620,view:2},`${mode}-${frame}-${style}.png`);
   fs.writeFileSync(path.join(out,'preview-metrics.json'),JSON.stringify({gl,rows,errors},null,2));
  }else if(process.argv[2]==='preview'){
   for(const frame of [0,24,47,90,143])for(const style of ['glass','field','cutaway','diagnostic','chord']){
    await capture({frame,mode:'one',style,w:900,h:650,view:1},`one-${frame}-${style}.png`);
   }
   for(const frame of [0,47,143])for(const style of ['glass','cutaway','diagnostic','chord'])await capture({frame,mode:'both',style,w:900,h:650,view:1},`both-${frame}-${style}.png`);
   fs.writeFileSync(path.join(out,'preview-metrics.json'),JSON.stringify({gl,rows,errors},null,2));
  }else{
   for(const layout of ['wide','portrait']){
    const w=layout==='wide'?900:960,h=layout==='wide'?650:620;
    for(const mode of ['one','both']){
     const dest=path.join(layout,mode);fs.mkdirSync(path.join(out,dest),{recursive:true});
     for(let frame=0;frame<144;frame++){
       await capture({frame,mode,style:'cutaway',w,h,view:layout==='wide'?1:2},path.join(dest,String(frame).padStart(3,'0')+'.png'));
     }
    }
   }
   fs.writeFileSync(path.join(out,'motion-metrics.json'),JSON.stringify({gl,rows,errors},null,2));
  }
  if(errors.length)throw Error(errors.join(';'));
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exit(1)});

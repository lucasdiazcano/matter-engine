/* Local-only browser QA. Serve this directory and its generated data/ with
   python -m http.server. No hosted service, no third-party page. */
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const out=process.argv[2],mode=process.argv[3]||'full';
const url=process.env.LAB_URL||'http://127.0.0.1:8765/browser.html';
const bin=process.env.CHROMIUM_BIN;
const median=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({executablePath:bin,headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 try{
 const page=await browser.newPage({viewport:{width:960,height:540}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>!!window.lab);
 const info=await page.evaluate(()=>lab.init(true));
 console.log(info);
 const result={info,frames:{},errors};
 const save=async(filename)=>{const png=await page.evaluate(()=>document.querySelector('canvas').toDataURL('image/png'));fs.writeFileSync(path.join(out,filename),Buffer.from(png.split(',')[1],'base64'));}
 const heightErrors=await page.evaluate(()=>Array.from({length:96},(_,i)=>lab.fieldError(i)));
 result.maxBrowserHeightError=Math.max(...heightErrors);
 for(const [l,w,h] of (mode==='preview'?[['H',1280,720],['V',720,1280]]:[['H',1920,1080],['V',1080,1920]])){
  await page.evaluate(([w,h])=>lab.setSize(w,h),[w,h]);
  const frameTimes=[];
  for(const i of (mode==='preview'?[0,37,95]:Array.from({length:96},(_,i)=>i))){
   const m=await page.evaluate(i=>lab.render(i,true),i);frameTimes.push(m);
   await save(`${l}-${String(i).padStart(3,'0')}.png`);
   if(i%24===0)console.log(l,i,m);
  }
  const compare=await page.evaluate(()=>{let a=[],b=[],low=[];for(let i=0;i<6;i++){a.push(lab.render(37,false));b.push(lab.render(37,true));low.push(lab.render(37,true,true,false));}return {a,b,low}});
  await page.evaluate(()=>lab.render(37,false));await save(l+'-raw-037.png');
  await page.evaluate(()=>lab.render(37,true));await save(l+'-compact-037.png');
  await page.evaluate(()=>lab.render(37,true,true,false));await save(l+'-vertex-normal-037.png');
  const times=frameTimes.map(x=>x.duration),decode=frameTimes.map(x=>x.decodeMs);
  result.frames[l]={count:times.length,medianMs:median(times),maxMs:Math.max(...times),
                    medianDecodeMs:median(decode),
                    matchedRawMedianMs:median(compare.a.map(x=>x.duration)),
                    matchedCompactMedianMs:median(compare.b.map(x=>x.duration)),
                    matchedVertexMedianMs:median(compare.low.map(x=>x.duration))};
 }
 if(errors.length)throw Error(errors.join('; '));
 fs.writeFileSync(path.join(out,'browser-metrics.json'),JSON.stringify(result,null,2));
 console.log(JSON.stringify(result));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});

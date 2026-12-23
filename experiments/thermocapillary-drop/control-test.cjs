const {chromium}=require('playwright'),spart=require('@sparticuz/chromium').default,crypto=require('crypto');
(async()=>{const b=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
let results=[];
for(const [tag,width,height] of [['H',1280,720],['V',720,1280]]){const p=await b.newPage({viewport:{width,height},deviceScaleFactor:1});await p.goto('http://127.0.0.1:8765/?capture');await p.waitForFunction(()=>window.ready);
for(const cut of [false,true]){
 const h=[];
 for(const j of [0,60,120]){
  const dat=await p.evaluate(async({j,cut})=>{await window.renderFrame(j,true,cut);return document.querySelector('canvas').toDataURL('image/png')},{j,cut});
  h.push(crypto.createHash('sha256').update(dat).digest('hex'));
 }
 if(new Set(h).size!==1)throw Error('zero gradient must leave canvas stationary: '+tag+' '+cut);
 results.push({layout:tag,cutaway:cut,zero_gradient_canvas_hash:h[0],frames:[0,60,120],unchanged:true,stats:await p.evaluate(()=>window.stats())});
}
await p.close();}
console.log(JSON.stringify(results,null,2));await b.close()})().catch(e=>{console.error(e);process.exit(1)});

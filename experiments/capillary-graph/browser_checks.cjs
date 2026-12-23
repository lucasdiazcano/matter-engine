const {chromium}=require('playwright');const spart=require('@sparticuz/chromium').default;
const fs=require('fs'),path=require('path');
(async()=>{
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const out=path.resolve('../evidence/pixels');fs.mkdirSync(out,{recursive:true});
let records=[],mobile={};
for(const [tag,w,h] of [['H',1280,720],['V',720,1280]]){
  const p=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});
  await p.goto('http://127.0.0.1:8771/?capture');await p.waitForFunction(()=>window.setFrame);
  for(const mode of ['y','loop']){
    await p.evaluate(mode=>window.setMode(mode),mode);await p.waitForTimeout(150);
    for(const i of [0,36,72,108,144]){
      await p.evaluate(i=>window.setFrame(i),i);
      const pr=await p.evaluate(()=>window.measureProjection());
      for(let j=0;j<2;j++){
        const loc=p.locator('#stage'+j);const box=await loc.boundingBox();const file=tag+'-'+mode+'-'+i+'-'+j+'.png';
        await loc.screenshot({path:path.join(out,file)});
        records.push({tag,mode,i,j,projection:pr[j],cssWidth:box.width,cssHeight:box.height,file});
      }
    }
  }
  await p.close();
}
const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto('http://127.0.0.1:8771/');await p.waitForFunction(()=>window.inspectLab);
await p.locator('#play').click();await p.waitForTimeout(140);
const stopped=await p.evaluate(()=>window.inspectLab());await p.waitForTimeout(200);
const stable=await p.evaluate(()=>window.inspectLab());if(stopped.playing||stable.frame!==stopped.frame)throw Error('pause failed');
await p.locator('#seek').evaluate(e=>{e.value=110;e.dispatchEvent(new Event('input'))});
const seek=await p.evaluate(()=>window.inspectLab());if(seek.frame!==110||seek.playing)throw Error('seek failed');
await p.locator('#mode').click();const mode=await p.evaluate(()=>window.inspectLab());if(mode.mode!=='y'||mode.frame!==0)throw Error('mode failed');
await p.locator('#play').click();await p.waitForTimeout(350);const resumed=await p.evaluate(()=>window.inspectLab());if(!resumed.playing||resumed.frame===0)throw Error('resume failed');
const layout=await p.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,innerWidth,innerHeight,foot:document.querySelector('#note').getBoundingClientRect().bottom}));
if(layout.scrollWidth>layout.innerWidth||layout.scrollHeight>layout.innerHeight+1||layout.foot>layout.innerHeight)throw Error('overflow '+JSON.stringify(layout));
mobile={stopped,stable,seek,mode,resumed,layout,errors};
await p.locator('#play').click();await p.screenshot({path:path.resolve('../evidence/mobile-check.png')});
await p.close();await browser.close();
fs.writeFileSync(path.join(out,'records.json'),JSON.stringify(records));fs.writeFileSync(path.resolve('../evidence/mobile-check.json'),JSON.stringify(mobile));
console.log('pixel samples',records.length,'mobile',layout);
})().catch(e=>{console.error(e);process.exitCode=1});

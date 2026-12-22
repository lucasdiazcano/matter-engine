const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.env.LAB_URL||'http://127.0.0.1:8765/browser.html';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN,headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
 await page.route('**/*.f32',r=>r.abort());
 await page.goto(url+'?play=1');await page.waitForSelector('[data-ready=true]');
 const image=()=>page.evaluate(()=>document.querySelector('canvas').toDataURL());
 const noOverlap=()=>page.evaluate(()=>document.querySelector('canvas').getBoundingClientRect().bottom<=document.querySelector('section').getBoundingClientRect().top);
 if(!await noOverlap())throw Error('mobile panel overlaps specimen');
 const initial=await image();
 await page.getByRole('button',{name:'Play',exact:true}).click();
 await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>3);
 await page.getByRole('button',{name:'Pause',exact:true}).click();
 const frozen=await page.locator('#seek').inputValue(),paused=await image();
 await page.waitForTimeout(300);
 if(await page.locator('#seek').inputValue()!==frozen||await image()!==paused)throw Error('pause did not hold state');
 await page.locator('#seek').evaluate(e=>{e.value='95';e.dispatchEvent(new Event('input'));});
 const end=await image();if(end===initial||Number(await page.locator('#seek').inputValue())!==95)throw Error('seek failed');
 await page.locator('#quality').uncheck();
 if(await image()===end)throw Error('quality toggle had no effect');
 await page.getByRole('button',{name:'Reset',exact:true}).click();
 if(await page.locator('#seek').inputValue()!=='0')throw Error('reset failed');
 await page.setViewportSize({width:844,height:390});await page.waitForTimeout(250);
 const size=await page.evaluate(()=>[document.querySelector('canvas').width,document.querySelector('canvas').height]);
 if(size[0]<=size[1]||!await noOverlap()||requests.some(x=>x.endsWith('.f32'))||errors.length)throw Error('demo contract failed');
 console.log(JSON.stringify({pausedFrame:frozen,seek95:true,qualitySwitch:true,reset:true,landscapeSize:size,controlsOutsideCanvas:true,rawRequests:0,errors},null,2));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});

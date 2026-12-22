const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const fs=require('node:fs'),path=require('node:path');
const out=process.env.PROOF||path.join(__dirname,'proof');
const dataRoot=process.env.DATA_ROOT||path.join(__dirname,'data');
fs.mkdirSync(out,{recursive:true});
async function launch(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||chromium.executablePath(),args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:960,height:960},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message);});page.on('console',m=>{if(m.type()==='error')console.error(m.text());});
 await page.goto(process.env.LAB_URL||'http://127.0.0.1:3188/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>!!window.lab,{timeout:60000});
 console.log('GL',await page.evaluate(()=>window.lab.glInfo()));
 return {browser,page,errors};
}
async function capture(page,opts,name){
 const r=await page.evaluate(o=>window.lab.render(o),opts);
 fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(r.png.split(',')[1],'base64'));delete r.png;return r;
}
async function main(){
 const {browser,page,errors}=await launch();const res=[];
 try{
   const mode=process.argv[2]||'preview';
   if(mode==='preview'){
      for(const opts of [{name:'sphere',pair:0,alpha:.5,mode:'tet',w:480,h:270,windowing:false,repeat:2},
        {name:'barkley48',pair:10,alpha:.5,mode:'tet',w:480,h:270,repeat:2},
        {name:'barkley48',pair:10,alpha:.5,mode:'ray',w:480,h:270,steps:96,repeat:2},
        {name:'barkley96',pair:10,alpha:.5,mode:'tet',w:480,h:270,repeat:2},
        {name:'barkley96',pair:10,alpha:.5,mode:'edge',sample:999,w:480,h:270,repeat:2},
        {name:'barkley96',pair:10,alpha:.5,mode:'ray',w:480,h:270,steps:192,repeat:2}]){
          const label=opts.name+'-'+opts.mode;const r=await capture(page,opts,label);res.push(r);console.log(label,r.timings,r.read,r.triangles);
      }
   }else if(mode==='hybrid'){
     for(const name of ['barkley96-s085','barkley96-nb0','barkley96-nb2','barkley96-nb4']){
       const opts={name,pair:10,alpha:.5,mode:'flying',sample:999,w:960,h:540,view:0,style:1,repeat:2};
       const label='hybrid-'+name;const r=await capture(page,opts,label);res.push(r);console.log(label,r.timings);
     }
   }else if(mode==='filter'){
     for(const name of ['barkley96','barkley96-s050','barkley96-s085','barkley96-s120']){
       const opts={name,pair:10,alpha:.5,mode:'flying',sample:999,w:960,h:540,view:0,style:1,repeat:2};
       const label='filter-'+name;const r=await capture(page,opts,label);res.push(r);console.log(label,r.timings);
     }
   }else if(mode==='style'){
     for(const style of [0,1]){
       const opts={name:'barkley96',pair:10,alpha:.5,mode:'flying',sample:999,w:960,h:540,view:0,style,repeat:2};
       const label='style-'+style;const r=await capture(page,opts,label);res.push(r);console.log(label,r.timings);
     }
   }else if(mode==='steps'){
     for(const steps of [48,96,192,256]){
       const r=await capture(page,{name:'barkley96',pair:10,alpha:.5,mode:'ray',w:960,h:540,steps,repeat:2},'ray-steps-'+steps);res.push(r);console.log(steps,r.timings);
     }
   }else if(mode==='normals'){
     for(const normalMode of [0,1]){
       const opts={name:'barkley96',pair:10,alpha:.5,mode:'edge',sample:999,w:960,h:540,view:0,normalMode,repeat:2};
       const label='normal-'+normalMode;const r=await capture(page,opts,label);res.push(r);console.log(label,r.timings);
     }
   }else if(mode==='angles'){
     for(const view of [0,1,2,3,4])for(const win of [true,false]){
       const opts={name:'barkley96',pair:10,alpha:.5,mode:'edge',sample:999,w:720,h:480,view,windowing:win,repeat:1};
       const label='angle-'+view+'-'+(win?'window':'full');const r=await capture(page,opts,label);res.push(r);console.log(label,r.timings);
     }
   }else if(mode==='witness'){
     for(const [name,pair,a] of [['sphere',0,0],['sphere',0,.37],['sphere',0,1],['birth',0,.1],['birth',0,.9],['barkley48',10,.37]]){
        const r=await page.evaluate(o=>window.lab.witness(...o),[name,pair,a]);const label=`tf-${name}-${a}`;
        fs.writeFileSync(path.join(out,label+'.f32'),Buffer.from(r.base64,'base64'));delete r.base64;res.push({label,name,pair,a,...r});console.log(label,r.count);
     }
   }else if(mode==='witness-indexed'){
     for(const [name,pair,a,sample,kind] of [['sphere',0,4/9,4,'edge'],['birth',0,1/9,1,'edge'],['birth',0,8/9,8,'flying'],['barkley48',10,.5,999,'edge'],['barkley96',10,.5,999,'edge'],['barkley96',10,.5,999,'flying']]){
        const r=await page.evaluate(o=>window.lab.witnessEdges(...o),[name,pair,a,sample,kind]);const label=`tf-idx-${name}-${kind}-${sample}`;
        fs.writeFileSync(path.join(out,label+'.f32'),Buffer.from(r.base64,'base64'));delete r.base64;res.push({label,name,pair,a,sample,kind,...r});console.log(label,r.count);
     }
   }else if(mode==='benchmark'){
     for(const [w,h] of [[480,270],[960,540],[540,960]])
       for(const name of ['barkley48','barkley96'])
         for(const method of ['tet','edge','flying','ray']){
          const opts={name,pair:10,alpha:.5,mode:method,sample:999,w,h,steps:name==='barkley96'?192:96,repeat:3};
          if(method==='tet'&&(w!==480||h!==270))continue;const label=`bench-${name}-${method}-${w}x${h}`;const r=await capture(page,opts,label);res.push(r);console.log(label,r.timings.map(x=>x.toFixed(2)),r.read,r.triangles);
         }
   }else if(mode==='stream'){
     const meta=JSON.parse(fs.readFileSync(path.join(dataRoot,'barkley96/flying-hd.json'))).slice(28,40);
     for(const method of ['flyingHD','ray']){
       const stream=[];
       for(const f of meta){
         const r=await page.evaluate(o=>window.lab.streamFrame(o),{name:'barkley96',pair:f.pair,alpha:f.alpha,mode:method,sample:f.seq,w:960,h:540,steps:48});
         stream.push(r);console.log(method,f.seq,r.total_ms,r.draw_sync_ms,r.load_ms);
       }
       res.push({method,stream});
     }
   }else if(mode==='motionHD'){
     const name='barkley96-s085',method='flyingHD';
     const meta=JSON.parse(fs.readFileSync(path.join(dataRoot,'barkley96/flying-hd.json')));
     for(const [aspect,w,h] of [['hd-wide',1920,1080],['hd-vertical',1080,1920]]){
       fs.mkdirSync(path.join(out,aspect),{recursive:true});
       for(const f of meta){const label=`${aspect}/frame-${String(f.seq).padStart(3,'0')}`;const r=await capture(page,{name,pair:f.pair,alpha:f.alpha,mode:method,sample:f.seq,w,h,style:1,repeat:1},label);res.push(r);if(f.seq%12===0)console.log(label,r.timings);}
     }
   }else if(mode==='motion'){
     const name=process.argv[3]||'barkley96',method=process.argv[4]||'edge';
     const meta=JSON.parse(fs.readFileSync(path.join(dataRoot,`${name}/${method==='flying'?'flying':'topology'}.json`))).filter(x=>x.seq<999);
     for(const [aspect,w,h] of [['wide',960,540],['vertical',540,960]]){
       fs.mkdirSync(path.join(out,aspect),{recursive:true});
       for(const f of meta){const label=`${aspect}/frame-${String(f.seq).padStart(3,'0')}`;const r=await capture(page,{name,pair:f.pair,alpha:f.alpha,mode:method,sample:f.seq,w,h,repeat:1},label);res.push(r);if(f.seq%8===0)console.log(label,r.timings);}
     }
   }
   fs.writeFileSync(path.join(out,mode+'-metrics.json'),JSON.stringify({res,errors},null,2)+'\n');
   if(errors.length)throw Error(errors.join(';'));
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});

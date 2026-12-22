// Minimal local interactive consumer witness. No provider, remote endpoint or
// automatic looping. Seek/pause/budget behavior is explicit.
const lab=window.lab;
const panel=document.createElement('section');
panel.setAttribute('aria-label','Elastic wrinkles controls');
panel.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:12px 16px;background:#101b2b;border:1px solid #52667d;color:#e6eef9;font:14px system-ui;border-radius:10px';
panel.innerHTML='<button type="button" id="play">Play</button><button type="button" id="reset">Reset</button><label>Model time <input type="range" id="seek" min="0" max="95" value="0" aria-label="Model time" /></label><span id="time">0.0</span><label><input type="checkbox" id="quality" checked /> Fine normals</label><span>One axis above threshold · two axes above threshold</span>';
document.body.append(panel);
const canvas=document.querySelector('canvas');
const play=panel.querySelector('#play'),reset=panel.querySelector('#reset'),seek=panel.querySelector('#seek'),quality=panel.querySelector('#quality'),time=panel.querySelector('#time');
play.style.minWidth='72px';reset.style.minWidth='72px';
let frame=0,playing=false,raf=0,origin=0,ready=false;
function draw(){
 if(!ready)return;
 lab.render(frame,true,false,quality.checked);
 seek.value=String(frame);time.textContent=(frame*.2).toFixed(1);
}
function resize(){
 if(!ready)return;
 const dpr=Math.min(devicePixelRatio||1,1.5);
 const available=Math.max(1,innerHeight-panel.getBoundingClientRect().height-32);
 canvas.style.width='100vw';canvas.style.height=available+'px';
 let w=Math.round(innerWidth*dpr),h=Math.round(available*dpr);
 const scale=Math.min(1,Math.sqrt(2073600/(w*h)));
 w=Math.max(1,Math.floor(w*scale));h=Math.max(1,Math.floor(h*scale));
 lab.setSize(w,h);draw();
}
function stop(){playing=false;cancelAnimationFrame(raf);raf=0;play.textContent='Play';}
function tick(now){
 if(!playing||document.hidden)return;
 const next=Math.min(95,Math.floor((now-origin)*24/1000));
 if(next!==frame){frame=next;draw();}
 if(frame===95){stop();return;}
 raf=requestAnimationFrame(tick);
}
function start(){
 if(!ready||document.hidden)return;
 if(frame===95){frame=0;draw();}
 playing=true;play.textContent='Pause';origin=performance.now()-frame*1000/24;raf=requestAnimationFrame(tick);
}
play.addEventListener('click',()=>playing?stop():start());
reset.addEventListener('click',()=>{stop();frame=0;draw();});
seek.addEventListener('input',()=>{stop();frame=Number(seek.value);draw();});
quality.addEventListener('change',draw);
addEventListener('resize',resize);
const observer=new ResizeObserver(()=>{if(ready)resize();});observer.observe(panel);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
play.disabled=reset.disabled=seek.disabled=quality.disabled=true;
try{await lab.init();ready=true;resize();play.disabled=reset.disabled=seek.disabled=quality.disabled=false;
 panel.dataset.ready='true';
}catch(e){panel.textContent='Unable to load local height fields';throw e;}

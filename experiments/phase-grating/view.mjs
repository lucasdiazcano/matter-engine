import * as T from './node_modules/three/build/three.module.js';
import {N,DF,PERIOD,LAMBDA,MAX_DEPTH,FLAT,axis,orderPower,phase,sample,schedule} from './model.mjs';
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0x0a1523,1);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.9;
renderer.info.autoReset=false;let prevW=0,prevH=0;
const panes=document.querySelector('#panes');panes.appendChild(renderer.domElement);
const grating=document.querySelector('#grating'),det=document.querySelector('#detector');
const scene=new T.Scene();scene.background=new T.Color(0x091120);
const camera=new T.PerspectiveCamera(34,1,.1,50);camera.position.set(3.1,-4.1,3.55);camera.up.set(0,0,1);camera.lookAt(0,0,0);
const plate=new T.Group();scene.add(plate);
const base=new T.Mesh(new T.BoxGeometry(2.63,2.63,.15),new T.MeshStandardMaterial({color:0x1f3246,metalness:.76,roughness:.27}));base.position.z=-.19;plate.add(base);
const body=new T.Mesh(new T.BoxGeometry(2.34,2.34,.18),new T.MeshStandardMaterial({color:0x477e91,metalness:.45,roughness:.2}));body.position.z=-.065;plate.add(body);
const uRelief={value:new T.Vector2(0,0)}, freq=2*Math.PI*7/2.34;
const material=new T.MeshStandardMaterial({color:0x6d9eb9,roughness:.19,metalness:.52,side:T.DoubleSide});
material.onBeforeCompile=s=>{
  s.uniforms.uRelief=uRelief;
  s.vertexShader='uniform vec2 uRelief; attribute float aRelief;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
    if(normal.z>.5 && aRelief>.5) objectNormal=normalize(vec3(uRelief.x*${freq.toFixed(12)}*sin(position.x*${freq.toFixed(12)}),uRelief.y*${freq.toFixed(12)}*sin(position.y*${freq.toFixed(12)}),1.0));`);
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    transformed.z+=aRelief*(uRelief.x*cos(position.x*${freq.toFixed(12)})+uRelief.y*cos(position.y*${freq.toFixed(12)}));`);
};
// Closed exaggerated relief: top grid plus four side strips and lower face.
function reliefGeometry(){
 const pos=[],norm=[],weights=[],indices=[],segments=160,h=1.17;
 function vertex(x,y,z,n,w){let i=pos.length/3;pos.push(x,y,z);norm.push(...n);weights.push(w);return i}
 for(let j=0;j<=segments;j++)for(let i=0;i<=segments;i++)vertex(-h+2*h*i/segments,-h+2*h*j/segments,.22,[0,0,1],1);
 for(let j=0;j<segments;j++)for(let i=0;i<segments;i++){let a=j*(segments+1)+i,b=a+1,c=a+segments+1,d=c+1;indices.push(a,b,c,b,d,c)}
 for(let [a,b,n] of [[[-h,-h],[h,-h],[0,-1,0]],[[h,-h],[h,h],[1,0,0]],[[h,h],[-h,h],[0,1,0]],[[-h,h],[-h,-h],[-1,0,0]]]){
   let first=pos.length/3;for(let i=0;i<=segments;i++){let t=i/segments,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;vertex(x,y,.025,n,0);vertex(x,y,.22,n,1)}for(let i=0;i<segments;i++){let k=first+2*i;indices.push(k,k+2,k+1,k+1,k+2,k+3)}
 }
 let k=pos.length/3;for(let [x,y] of [[-h,-h],[-h,h],[h,h],[h,-h]])vertex(x,y,.025,[0,0,-1],0);indices.push(k,k+1,k+2,k,k+2,k+3);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.setAttribute('aRelief',new T.Float32BufferAttribute(weights,1));g.setIndex(indices);return g;
}
const mesh=new T.Mesh(reliefGeometry(),material);plate.add(mesh);
for(let x of [-1.22,1.22])for(let y of [-1.22,1.22]){const m=new T.Mesh(new T.CylinderGeometry(.04,.04,.025,16),new T.MeshStandardMaterial({color:0xc2b29b,metalness:.8,roughness:.18}));m.rotation.x=Math.PI/2;m.position.set(x,y,-.09);plate.add(m)}
scene.add(new T.HemisphereLight(0xb5d2ff,0x1b273b,1.1));
for(const [color,int,pos] of [[0xe9f6ff,3.0,[-3,-4,6]],[0x6fb9ff,2.0,[4,1,2]],[0xffca81,1.7,[0,4,3]]]){const light=new T.DirectionalLight(color,int);light.position.set(...pos);scene.add(light)}
const detector=new T.Scene(), ortho=new T.OrthographicCamera(-1,1,1,-1,.1,4);ortho.position.z=2;
const data=new Float32Array(N*6),tex=new T.DataTexture(data,N,6,T.RedFormat,T.FloatType);tex.minFilter=tex.magFilter=T.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
const uniforms={curves:{value:tex},crossed:{value:0},aspect:{value:1},debug:{value:0},domain:{value:.115}};
const shader=new T.ShaderMaterial({uniforms,toneMapped:false,depthTest:false,depthWrite:false,vertexShader:`varying vec2 uv0; void main(){uv0=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec2 uv0;uniform sampler2D curves;uniform float crossed,aspect,debug,domain;
float samplePower(float f,float row){float k=f*${(1/DF).toFixed(2)}+${(N/2).toFixed(1)};if(k<0.||k>=${(N-1).toFixed(1)})return 0.;float a=floor(k);return mix(texture2D(curves,vec2((a+.5)/${N.toFixed(1)},(row+.5)/6.)).r,texture2D(curves,vec2((a+1.5)/${N.toFixed(1)},(row+.5)/6.)).r,fract(k));}
float wave(vec2 p,float lambda,float row){return samplePower(p.x*20./lambda,row)*samplePower(p.y*20./lambda,row+1.);}
void main(){vec2 p=(uv0-.5)*2.*domain; if(aspect>1.)p.x*=aspect; else p.y/=aspect;
float g=wave(p,.532,2.);if(debug>.5){gl_FragColor=vec4(vec3(g),1.);return;}
vec3 l=g*vec3(.14,1.,.24);if(crossed>.5){l=(l+wave(p,.450,0.)*vec3(.15,.21,1.)+wave(p,.633,4.)*vec3(1.,.11,.035))/3.;}
vec3 c=vec3(.003,.006,.012)+(vec3(1.)-exp(-7.*sqrt(max(l,vec3(0.)))));
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});
detector.add(new T.Mesh(new T.PlaneGeometry(2,2),shader));
let state={seconds:0,mode:'mono',running:true}, last=performance.now(), cache=null, stats={};
function compute(t,mode){
  const {depthX,depthY}=schedule(t,mode), xs=[],ys=[];
  for(let k=0;k<3;k++){let x=axis(phase(depthX,LAMBDA[k])),y=depthY?axis(phase(depthY,LAMBDA[k])):FLAT;xs.push(x);ys.push(y);for(let j=0;j<N;j++){data[(k*2)*N+j]=x.power[j]/FLAT.peak;data[(k*2+1)*N+j]=y.power[j]/FLAT.peak}}
  tex.needsUpdate=true;uRelief.value.set(.095*depthX/MAX_DEPTH,.095*depthY/MAX_DEPTH);uniforms.crossed.value=mode==='cross'?1:0;
  plate.rotation.z=.10*Math.sin(t*.6);
  const zero=orderPower(xs[1].power,0)*orderPower(ys[1].power,0),resid=Math.max(...xs.map((x,k)=>Math.abs(x.sum*ys[k].sum-1)));
  document.querySelector('#depth').textContent=(depthX*1e6).toFixed(3)+' μm';document.querySelector('#zero').textContent=(zero*100).toFixed(2)+'%';document.querySelector('#resid').textContent=resid.toExponential(1);
  document.querySelector('#subtitle').textContent=mode==='mono'?'532 nm · one-dimensional sinusoidal relief':'Three incoherent laser lines · crossed sinusoidal relief';
  document.querySelector('#seek').value=t;cache={xs,ys,zero,resid,depthX,depthY};return cache;
}
function viewport(view){const pr=panes.getBoundingClientRect(),r=view.getBoundingClientRect();return [r.left-pr.left,pr.bottom-r.bottom,r.width,r.height]}
function render(){
  const w=panes.clientWidth,h=panes.clientHeight;if(w!==prevW||h!==prevH){renderer.setSize(w,h,false);prevW=w;prevH=h}renderer.info.reset();renderer.setScissorTest(false);renderer.setViewport(0,0,w,h);renderer.clear();
  renderer.setScissorTest(true);
  for(let [view,world,cam] of [[grating,scene,camera],[det,detector,ortho]]){
    const a=viewport(view);renderer.setViewport(...a);renderer.setScissor(...a);if(world===scene){camera.aspect=a[2]/a[3];camera.position.setLength(camera.aspect>1.45?5.6:camera.aspect>1?6.3:7.8);camera.updateProjectionMatrix()}else uniforms.aspect.value=a[2]/a[3];renderer.render(world,cam);
  }renderer.setScissorTest(false);
  stats={drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles};
}
function set(t,mode=state.mode){state.seconds=Math.max(0,Math.min(6,t));state.mode=mode;document.querySelector('#mode').value=mode;compute(state.seconds,mode);render();return {zero:cache.zero,resid:cache.resid,depthX:cache.depthX,depthY:cache.depthY}}
function tick(now){const dt=Math.min(.07,(now-last)/1000);last=now;if(state.running){let n=state.seconds+dt;if(n>6)n=0;set(n)}requestAnimationFrame(tick)}
function pause(v){state.running=!v;document.querySelector('#pause').textContent=v?'Play':'Pause'}
document.querySelector('#pause').onclick=()=>pause(state.running);
document.querySelector('#reset').onclick=()=>set(0);
document.querySelector('#mode').onchange=e=>set(state.seconds,e.target.value);
document.querySelector('#seek').oninput=e=>{pause(true);set(+e.target.value)};
window.addEventListener('resize',render);
window.lab={set:(t,m)=>{pause(true);return set(t,m)},state:()=>({...state,...cache,stats,gl:renderer.getContext().getError()}),
 raw:()=>{const W=360,H=360;const rt=new T.WebGLRenderTarget(W,H,{depthBuffer:false});uniforms.aspect.value=1;uniforms.debug.value=1;renderer.setRenderTarget(rt);renderer.render(detector,ortho);const buf=new Uint8Array(W*H*4);renderer.readRenderTargetPixels(rt,0,0,W,H,buf);renderer.setRenderTarget(null);uniforms.debug.value=0;rt.dispose();
 let s=0,max=0,n=0;let peak=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){let x=((i+.5)/W-.5)*.23*PERIOD/LAMBDA[1],y=((j+.5)/H-.5)*.23*PERIOD/LAMBDA[1],truth=sample(cache.xs[1].power,x)/FLAT.peak*sample(cache.ys[1].power,y)/FLAT.peak,e=buf[(j*W+i)*4]/255-truth;s+=e*e;max=Math.max(max,Math.abs(e));peak=Math.max(peak,buf[(j*W+i)*4]);n++}
 render();return {rmse:Math.sqrt(s/n),max,peak,gl:renderer.getContext().getError()};}};
pause(false);set(0);requestAnimationFrame(tick);

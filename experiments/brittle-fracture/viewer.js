import {loadMotion,reconstruct} from './motion.js';
const vs=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aStress;
layout(location=2) in float aKind;
uniform vec2 uHalf;
uniform vec2 uAngles;
uniform bool uPacked;
out vec3 vP;
out vec3 vStress;
flat out float vKind;
void main(){
  vec3 p=aPos/(uPacked?512.:1.)/14.;
  vStress=aStress/(uPacked?100000.:1.);
  vKind=aKind;
  float c=cos(uAngles.x),s=sin(uAngles.x);
  p.xy=mat2(c,s,-s,c)*p.xy;
  c=cos(uAngles.y);s=sin(uAngles.y);
  p.yz=mat2(c,s,-s,c)*p.yz;
  vP=p;
  gl_Position=vec4(p.xy/uHalf,-p.z/12.,1.);
}`;
const fs=`#version 300 es
precision highp float;
in vec3 vP;
in vec3 vStress;
flat in float vKind;
uniform sampler2D uLut;
uniform int uMode;
uniform float uOptical;
out vec4 outColor;
vec3 linearToSrgb(vec3 x){
  return mix(12.92*x,1.055*pow(max(x,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),x));
}
vec3 spectrum(float opd) {
  float u=clamp(opd/3.,0.,1.)*4095.;
  int i=min(4094,int(floor(u)));
  return mix(texelFetch(uLut,ivec2(i,0),0).rgb,texelFetch(uLut,ivec2(i+1,0),0).rgb,u-float(i));
}
vec3 light(vec3 N,vec3 V,vec3 L,vec3 color,vec3 base,float rough){
  float nl=max(dot(N,L),0.),nv=max(dot(N,V),0.);
  vec3 H=normalize(L+V);float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);
  float a2=pow(rough,4.),d=nh*nh*(a2-1.)+1.;
  float D=a2/(3.14159265*d*d+1e-5);
  float k=pow(rough+1.,2.)/8.;
  float G=nl/(nl*(1.-k)+k)*nv/(nv*(1.-k)+k);
  vec3 F=vec3(.045)+vec3(.955)*pow(1.-vh,5.);
  return color*nl*(base*(1.-F)/3.14159265+F*D*G/max(.01,4.*nl*nv));
}
void main(){
  if(uMode==1){
    float sigma=length(vec2(vStress.x-vStress.y,2.*vStress.z));
    vec3 rgb=spectrum(sigma*uOptical);
    outColor=vec4(linearToSrgb(clamp(rgb,0.,1.)),1.);
    return;
  }
  vec3 N=normalize(cross(dFdx(vP),dFdy(vP)));
  vec3 V=normalize(vec3(.0,0.,8.)-vP);
  vec3 base=vKind==2.?vec3(.18,.26,.29):vKind==1.?vec3(.028,.09,.13):vec3(.023,.067,.10);
  float rough=vKind==2.?.34:.22;
  vec3 rgb=base*.18;
  rgb+=light(N,V,normalize(vec3(-.39,.32,1.)),vec3(1.3,1.6,1.9),base,rough);
  rgb+=light(N,V,normalize(vec3(.9,.16,.65)),vec3(1.9,1.13,.55),base,rough);
  rgb+=light(N,V,normalize(vec3(-.6,-.3,.33)),vec3(.34,1.25,1.9),base,rough);
  float nv=max(dot(N,V),0.);
  float fresnel=.045+.955*pow(1.-nv,5.);
  // Finite rectangular softbox seen through the dielectric reflection,
  // evaluated angularly (lookdev approximation, not a traced environment).
  vec3 R=reflect(-V,N);
  float box=exp(-pow((R.x+.08)/.36,4.)-pow((R.y+.54)/.14,4.))*smoothstep(.1,.8,R.z);
  float strip=exp(-pow((R.x-.28)/.105,4.)-pow((R.y+.40)/.52,4.))*smoothstep(.1,.8,R.z);
  rgb+=fresnel*(vec3(.72,1.12,1.65)*box*2.8+vec3(1.5,.96,.51)*strip*2.1);
  rgb+=fresnel*vec3(.07,.21,.32)*(.5+.5*max(N.y,0.));
  outColor=vec4(linearToSrgb(clamp(rgb/(1.+rgb),0.,1.)),1.);
}`;
const canvas=document.querySelector('#cv');
const gl=canvas.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,alpha:false,depth:true});
if(!gl)throw Error('WebGL2 unavailable');
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
const U=Object.fromEntries(['uHalf','uAngles','uPacked','uLut','uMode','uOptical'].map(n=>[n,gl.getUniformLocation(prog,n)]));
const vao=gl.createVertexArray();gl.bindVertexArray(vao);
const vbo=gl.createBuffer(),ebo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ebo);
for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);
const lut=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,lut);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const texture=new Uint8Array(await (await fetch('spectrum.rgba')).arrayBuffer());if(texture.length!==4096*4)throw Error('LUT');
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,4096,1,0,gl.RGBA,gl.UNSIGNED_BYTE,texture);gl.uniform1i(U.uLut,0);
gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
const meta={};for(const k of ['fracture','control'])meta[k]=await (await fetch(k+'/meta.json')).json();
let count=0,packed=true,indexed=true,frame=0,spec='fracture',view='dual',optical=25,play=false,token=0,timer=null,uploaded=null,draws=0;
const cache=new Map(),cacheLimit=18,motions=new Map();
function url(k,i,raw=false){return k+'/'+(raw?'raw-':'')+String(i).padStart(3,'0')+(raw?'.bin':'.bin.gz');}
async function data(k,i,source='param'){
  if(source==='param'){
    if(!motions.has(k))motions.set(k,loadMotion(k+'.motion.gz'));
    const m=await motions.get(k);const t=performance.now(),d=reconstruct(m,i);
    d.key=k+'/param-'+i;d.reconstructionMs=performance.now()-t;return d;
  }
  const raw=source==='raw',key=url(k,i,raw);if(cache.has(key))return cache.get(key);
  const response=await fetch(key);if(!response.ok)throw Error('fetch '+key);
  const bytes=raw?await response.arrayBuffer():await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const h=new DataView(bytes);
  let n=h.getUint32(0,true),indices=raw?0:h.getUint32(4,true),vertices;
  if(raw){if(bytes.byteLength!==4+n*28)throw Error('raw size');vertices=new Float32Array(bytes,4,n*7);}
  else{if(bytes.byteLength!==8+n*14+indices*2||indices%3)throw Error('packed size');vertices=new Int16Array(bytes,8,n*7);}
  const result={vertices,indices:raw?null:new Uint16Array(bytes,8+n*14,indices),n,key,raw};
  if(result.indices&&result.indices.some(v=>v>=n))throw Error('index range');cache.set(key,result);if(cache.size>cacheLimit)cache.delete(cache.keys().next().value);return result;
}
function upload(d){
  const raw=d.raw;
  if(uploaded===d.key)return;
  gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,d.vertices,gl.DYNAMIC_DRAW);
  const type=raw?gl.FLOAT:gl.SHORT,stride=raw?28:14;
  gl.vertexAttribPointer(0,3,type,false,stride,0);gl.vertexAttribPointer(1,3,type,false,stride,raw?12:6);gl.vertexAttribPointer(2,1,type,false,stride,raw?24:12);
  if(d.indices){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ebo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,d.indices,gl.DYNAMIC_DRAW);}
  count=d.indices?d.indices.length:d.n;indexed=!!d.indices;packed=!raw;uploaded=d.key;
}
function subview(x,y,w,h,mode){
  gl.viewport(x,y,w,h);
  const aspect=w/h, halfW=Math.max(3.43,2.12*aspect),halfH=halfW/aspect;
  gl.uniform2f(U.uHalf,halfW,halfH);
  gl.uniform2f(U.uAngles,mode===0?-.10:0,mode===0?.29:0);
  gl.uniform1i(U.uMode,mode);gl.uniform1f(U.uOptical,optical);gl.uniform1i(U.uPacked,packed?1:0);
  if(indexed)gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);else gl.drawArrays(gl.TRIANGLES,0,count);draws++;
}
function draw(){
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.015,.023,.037,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);draws=0;
  const W=canvas.width,H=canvas.height;
  if(view==='dual'){
    if(W>=H){
      const m=Math.round(W*.026),left=Math.round(W*.33);
      subview(m,Math.round(H*.26),left,Math.round(H*.45),0);
      subview(m*2+left,Math.round(H*.17),W-left-3*m,Math.round(H*.65),1);
    }else{
      const m=Math.round(W*.04),w=W-2*m;
      subview(m,Math.round(H*.10),w,Math.round(H*.35),0);
      subview(m,Math.round(H*.49),w,Math.round(H*.38),1);
    }
  }else{
    subview(0,0,W,H,view==='stone'?0:1);
  }
  return gl.getError();
}
function status(){const f=meta[spec].frames[frame];document.querySelector('#seek').value=frame;document.querySelector('#readout').textContent='Sample '+(frame+1)+' / '+meta[spec].frames.length+' · t='+f.time.toFixed(2)+' (model units) · '+f.broken+' new failed bonds';}
async function show(i,k=spec,source='param'){
  const id=++token;const m=meta[k];i=Math.max(0,Math.min(m.frames.length-1,i|0));const started=performance.now();const d=await data(k,i,source);if(id!==token)return null;
  spec=k;frame=i;upload(d);const e=draw();status();if(e!==gl.NO_ERROR)throw Error('GL '+e);
  return {frame,time:m.frames[i].time,broken:m.frames[i].broken,triangles:count/3,draws,uploadBytes:d.vertices.byteLength+(d.indices?.byteLength??0),error:e,hashKey:uploaded,reconstructionMs:d.reconstructionMs??null,submitMs:performance.now()-started,computedBreaks:d.broken??null};
}
function stop(){play=false;token++;clearTimeout(timer);document.querySelector('#play').textContent='Play';}
async function tick(){if(!play)return;let start=performance.now();await show((frame+1)%meta[spec].frames.length);if(play)timer=setTimeout(tick,Math.max(0,1000/24-(performance.now()-start)));}
document.querySelector('#play').onclick=()=>{if(play){stop();return}play=true;document.querySelector('#play').textContent='Pause';tick();};
document.querySelector('#reset').onclick=()=>{stop();show(0)};
document.querySelector('#seek').oninput=e=>{stop();show(+e.target.value)};
document.querySelector('#spec').onchange=e=>{stop();show(frame,e.target.value)};
document.querySelector('#view').onchange=e=>{view=e.target.value;draw()};
document.querySelector('#opt').onchange=e=>{optical=+e.target.value;draw()};
function resize(){if(document.body.classList.contains('capture'))return;const w=Math.max(320,Math.min(1500,canvas.clientWidth|0));canvas.width=w;canvas.height=Math.round(w*(w<640?1.52:.60));draw();}
window.addEventListener('resize',resize);
const debug=gl.getExtension('WEBGL_debug_renderer_info');
window.lab={render:async({i=0,k='fracture',w=1920,h=1080,mode='dual',scale=25,source='param'}={})=>{stop();document.body.classList.add('capture');view=mode;optical=scale;canvas.width=w;canvas.height=h;return await show(i,k,source);},actualRenderer:debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),meta,get state(){return{frame,spec,play,view,draws,uploaded}},read:()=>{const b=new Uint8Array(canvas.width*canvas.height*4);gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,b);return b;},dispose:()=>{stop();gl.deleteBuffer(vbo);gl.deleteBuffer(ebo);gl.deleteTexture(lut);gl.deleteVertexArray(vao);gl.deleteProgram(prog);}};
await show(0);resize();window.ready=true;

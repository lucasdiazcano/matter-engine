// Fixed-topology instanced surface; native field samples drive all deformation.
// Analytical environment softboxes + Schlick conductor reflectance.
// This is an optical approximation, not Cycles or full area-light transport.
const canvas=document.querySelector('#view'),gl=canvas.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true});
if(!gl)throw new Error('WebGL2 unavailable');
const vs=`#version 300 es
precision highp float;
precision highp sampler2DArray;
layout(location=0) in vec2 aXY;
layout(location=1) in float aKind;
layout(location=2) in float aMat;
uniform sampler2DArray uHeight;
uniform vec2 uHalf;
uniform int uPortrait;
out vec3 vNormal;
out vec3 vWorld;
out vec2 vLocal;
flat out int vLayer;
flat out float vKind;
flat out float vMat;
const float L=50.2654824574;
const vec3 view=vec3(0.,-.809017,.587785);
const vec3 up=vec3(0.,.587785,.809017);
// Periodic Catmull-Rom value and analytic derivatives. C1 across cells.
vec4 weights(float t){return vec4(-.5*t+t*t-.5*t*t*t,1.-2.5*t*t+1.5*t*t*t,.5*t+2.*t*t-1.5*t*t*t,-.5*t*t+.5*t*t*t);}
vec4 deriv(float t){return vec4(-.5+2.*t-1.5*t*t,-5.*t+4.5*t*t,.5+4.*t-4.5*t*t,-t+1.5*t*t);}
vec3 heightGrad(vec2 uv,int layer){
 vec2 f=uv*128.;ivec2 a=ivec2(floor(f));vec2 t=fract(f);
 vec4 wx=weights(t.x),wy=weights(t.y),dx=deriv(t.x),dy=deriv(t.y);
 vec3 sum=vec3(0.);
 for(int j=0;j<4;j++)for(int i=0;i<4;i++){
   ivec2 pos=(a+ivec2(i-1,j-1)+ivec2(256))%128;
   float h=texelFetch(uHeight,ivec3(pos,layer),0).r;
   sum+=h*vec3(wx[i]*wy[j],dx[i]*wy[j],wx[i]*dy[j]);
 }
 return sum*vec3(1.,128./L,128./L);
}
void main(){
 vec2 uv=aXY/6.+.5;
 vec3 surface=aKind<1.5?heightGrad(uv,gl_InstanceID):vec3(0.);
 float z=aKind<1.5?surface.x*6./L:(aKind<2.5?-.10:-.27);
 vec3 n;
 if(aKind<.5){
   n=normalize(vec3(-surface.y,-surface.z,1.));
 }else n=normalize(vec3(aXY,0.));
 vec3 p=vec3(aXY,z);
 float side=gl_InstanceID==0?-1.:1.;
 p+=uPortrait==1?up*(-side*2.36):vec3(side*2.92,0.,0.);
 vNormal=n;vWorld=p;vLocal=aXY;vLayer=gl_InstanceID;vKind=aKind;vMat=aMat;
 gl_Position=vec4(p.x/uHalf.x,dot(p,up)/uHalf.y,-dot(p,view)/12.,1.);
}`;
const fs=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec3 vNormal;in vec3 vWorld;in vec2 vLocal;flat in int vLayer;flat in float vKind;flat in float vMat;
uniform sampler2DArray uHeight;
uniform bool uFineNormals;
out vec4 color;
const vec3 view=vec3(0.,-.809017,.587785);
const float L=50.2654824574;
vec4 weights(float t){return vec4(-.5*t+t*t-.5*t*t*t,1.-2.5*t*t+1.5*t*t*t,.5*t+2.*t*t-1.5*t*t*t,-.5*t*t+.5*t*t*t);}
vec4 deriv(float t){return vec4(-.5+2.*t-1.5*t*t,-5.*t+4.5*t*t,.5+4.*t-4.5*t*t,-t+1.5*t*t);}
vec3 heightGrad(vec2 uv,int layer){
 vec2 f=uv*128.;ivec2 a=ivec2(floor(f));vec2 t=fract(f);
 vec4 wx=weights(t.x),wy=weights(t.y),dx=deriv(t.x),dy=deriv(t.y);
 vec3 sum=vec3(0.);
 for(int j=0;j<4;j++)for(int i=0;i<4;i++){
   ivec2 pos=(a+ivec2(i-1,j-1)+ivec2(256))%128;
   float h=texelFetch(uHeight,ivec3(pos,layer),0).r;
   sum+=h*vec3(wx[i]*wy[j],dx[i]*wy[j],wx[i]*dy[j]);
 }
 return sum*vec3(1.,128./L,128./L);
}
float box(vec3 r,vec3 d,float wx,float wy){
 d=normalize(d);vec3 a=normalize(cross(d,vec3(0.,0.,1.))),b=cross(d,a);
 float x=abs(dot(r,a))/wx,y=abs(dot(r,b))/wy;
 return exp(-x*x-y*y)*smoothstep(.6,.95,dot(r,d));
}
vec3 env(vec3 r){
 vec3 l=mix(vec3(.005,.009,.016),vec3(.021,.035,.062),smoothstep(-.1,.85,r.z));
 l+=box(r,vec3(-.25,.75,.62),.12,.48)*vec3(.30,.64,1.18);
 l+=box(r,vec3(.24,.76,.60),.10,.43)*vec3(1.38,.78,.30);
 l+=box(r,vec3(-.55,.78,.31),.13,.35)*vec3(.035,.25,.65);
 l+=box(r,vec3(.48,.81,.34),.10,.25)*vec3(.55,.24,.08);
 l+=box(r,vec3(.03,.96,.28),.38,.075)*vec3(.18,.25,.36);
 l+=box(r,vec3(.02,.79,.61),.045,.34)*vec3(.30,.40,.55);
 return l;
}
vec3 srgb(vec3 x){
 x=max(x,vec3(0.));x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 return mix(12.92*x,1.055*pow(max(x,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),x));
}
void main(){
 vec3 n=normalize(vNormal);
 if(uFineNormals&&vKind<.5){vec3 v=heightGrad(vLocal/6.+.5,vLayer);n=normalize(vec3(-v.y,-v.z,1.));}
 vec3 r=reflect(-view,n);
 float nv=max(dot(n,view),0.);
 vec3 f0=vMat<.5?vec3(.40,.51,.64):(vMat<1.5?vec3(.52,.32,.13):vec3(.11,.14,.19));
 vec3 fresnel=f0+(1.-f0)*pow(1.-nv,5.);
 vec3 lighting=env(r)*fresnel;
 vec3 d=normalize(vec3(-.4,-.6,1.));
 lighting+=f0*(.018+.08*max(dot(n,d),0.));
 // Edge substrate and trim use the same environment, deliberately roughened.
 if(vKind>.5)lighting*=.95;
 color=vec4(srgb(lighting),1.);
}`;
function shader(type,source){const a=gl.createShader(type);gl.shaderSource(a,source);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(a));return a;}
const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
gl.useProgram(program);
// Disk topology matches native Cycles crop; independent rim vertices keep side normals hard.
const N=48,M=160,R=2.55,v=[],idx=[];
const push=(x,y,k,m=0)=>{v.push(x,y,k,m);return v.length/4-1};
push(0,0,0);
for(let i=1;i<=N;i++)for(let j=0;j<M;j++){const a=2*Math.PI*j/M;push(R*i/N*Math.cos(a),R*i/N*Math.sin(a),0);}
for(let j=0;j<M;j++)idx.push(0,1+j,1+(j+1)%M);
for(let i=0;i<N-1;i++){const a=1+i*M,b=a+M;for(let j=0;j<M;j++){const k=(j+1)%M;idx.push(a+j,b+j,b+k,a+j,b+k,a+k);}}
for(let band=0;band<2;band++){
 const start=v.length/4;
 for(let k=0;k<2;k++)for(let j=0;j<M;j++){
  const a=2*Math.PI*j/M;push(R*Math.cos(a),R*Math.sin(a),band+k+1,band+1);
 }
 const a=start,b=a+M;
 for(let j=0;j<M;j++){const k=(j+1)%M;idx.push(a+j,b+j,b+k,a+j,b+k,a+k);}
}
const vao=gl.createVertexArray();gl.bindVertexArray(vao);
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,16,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,1,gl.FLOAT,false,16,8);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.FLOAT,false,16,12);
const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(idx),gl.STATIC_DRAW);
const texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,texture);
gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.R32F,128,128,2);
gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
gl.uniform1i(gl.getUniformLocation(program,'uHeight'),0);
const half=gl.getUniformLocation(program,'uHalf'),portrait=gl.getUniformLocation(program,'uPortrait'),fine=gl.getUniformLocation(program,'uFineNormals');
gl.uniform1i(fine,1);
gl.enable(gl.DEPTH_TEST);gl.clearColor(.015,.023,.038,1);
function halfFloat(b){const sign=b&0x8000?-1:1,e=(b>>10)&31,m=b&1023;return e===0?sign*m*2**-24:e===31?NaN:sign*(1+m/1024)*2**(e-15);}
function readPack(buffer){
 if(new Uint8Array(new Uint16Array([1]).buffer)[0]!==1)throw Error('little-endian platform required');
 const d=new DataView(buffer);
 if(d.getUint32(0,true)!==0x314b5257||d.getUint32(4,true)!==128)throw Error('pack header');
 const count=d.getUint32(8,true),n=d.getUint32(12,true);
 if(count!==96||n<2||n>96||buffer.byteLength!==16+n*4+n*128*128*2)throw Error('pack shape');
 const ids=new Uint32Array(buffer,16,n);
 if(ids[0]!==0||ids[n-1]!==95||ids.some((x,i)=>i>0&&x<=ids[i-1]))throw Error('pack keys');
 const values=new Uint16Array(buffer,16+n*4);
 // Decode each key once; no expanded 96-frame animation.
 const floats=new Float32Array(values.length);
 for(let i=0;i<values.length;i++){floats[i]=halfFloat(values[i]);if(!Number.isFinite(floats[i]))throw Error('bad half value');}
 return {ids,floats,count};
}
function keyAt(p,i,out){
 let hi=1;while(p.ids[hi]<i)hi++;
 const a=p.ids[hi-1],b=p.ids[hi],u=(i-a)/(b-a),k=128*128;
 for(let j=0;j<k;j++)out[j]=p.floats[(hi-1)*k+j]*(1-u)+p.floats[hi*k+j]*u;
}
let packed=[],raw=[];const work=new Float32Array(128*128*2),pixels={};
async function init(validate=false){
 const names=['uniaxial','biaxial'];
 packed=await Promise.all(names.map(async n=>readPack(await (await fetch('data/'+n+'.wrk')).arrayBuffer())));
 if(validate){
  raw=await Promise.all(names.map(async n=>new Float32Array(await (await fetch('data/'+n+'.f32')).arrayBuffer())));
  if(raw.some(x=>x.length!==96*128*128))throw Error('raw shape');
 }
 const dbg=gl.getExtension('WEBGL_debug_renderer_info');
 return {renderer:dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),instances:2,triangles:2*idx.length/3,drawCalls:1,packedKeys:packed.map(p=>p.ids.length),textureUploadBytes:work.byteLength};
}
function setSize(w,h){
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w*h>8294400)throw Error("invalid canvas budget");
 canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);
 const isV=h>w,hy=isV?5.4:6.2*h/w;
 gl.uniform2f(half,hy*w/h,hy);gl.uniform1i(portrait,isV?1:0);
}
function render(i,usePack=true,read=true,fineNormals=true){
 gl.uniform1i(fine,fineNormals?1:0);
 if(!Number.isInteger(i)||i<0||i>=96)throw Error('frame index');
 const t0=performance.now();
 for(let j=0;j<2;j++){
  const dest=work.subarray(j*16384,(j+1)*16384);
  if(usePack)keyAt(packed[j],i,dest);else {if(!raw[j])throw Error("raw validation source not loaded");dest.set(raw[j].subarray(i*16384,(i+1)*16384));}
 }
 const decodeMs=performance.now()-t0;
 gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,0,128,128,2,gl.RED,gl.FLOAT,work);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.drawElementsInstanced(gl.TRIANGLES,idx.length,gl.UNSIGNED_INT,0,2);
 if(read){
  const key=canvas.width+'x'+canvas.height;
  const buffer=pixels[key]??(pixels[key]=new Uint8Array(canvas.width*canvas.height*4));
  gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,buffer);
 }
 const duration=performance.now()-t0, e=gl.getError();
 if(e!==gl.NO_ERROR)throw Error('GL error '+e);
 return {duration,decodeMs};
}
window.lab={init,setSize,render,fieldError(i){let h=0;for(let j=0;j<2;j++){const d=work.subarray(j*16384,(j+1)*16384);keyAt(packed[j],i,d);for(let k=0;k<16384;k++)h=Math.max(h,Math.abs(d[k]-raw[j][i*16384+k]));}return h;}};
// The capture harness uses the imperative API; a local opt-in lab is separate.
if(new URLSearchParams(location.search).get('play')==='1')import('./browser_demo.mjs');

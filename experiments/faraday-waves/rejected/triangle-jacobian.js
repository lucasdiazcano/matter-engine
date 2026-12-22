'use strict';
(async()=>{
const data=await (await fetch('state.json')).json(), canvas=document.querySelector('canvas'), gl=canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:true});
if(!gl)throw Error('WebGL2 unavailable');
const isCapture=new URLSearchParams(location.search).has('capture');if(isCapture)document.body.classList.add('capture');
const vs=`#version 300 es
precision highp float;
layout(location=0) in vec2 xy;
uniform float a[81];
uniform mat4 camera;
uniform int stage;
out vec3 vPos;
out vec3 vNormal;
const float PI=3.141592653589793;
vec2 sincosPi(float x){
 float r=PI*min(x,1.-x),z=r*r;
 float sn=r*(1.+z*(-.1666666667+z*(.008333333333+z*(-.0001984126984+z*(.000002755731922+z*(-.00000002505210839+z*.0000000001605904384))))));
 float cs=1.+z*(-.5+z*(.04166666667+z*(-.001388888889+z*(.00002480158730+z*(-.0000002755731922+z*.000000002087675699)))));
 return vec2(x>.5?-cs:cs,sn);
}
vec2 cmul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}
void main(){
 float cx[9],sx[9],cz[9],sz[9];
 vec2 bx=sincosPi(xy.x),bz=sincosPi(xy.y),xv=vec2(1.,0.),zv=vec2(1.,0.);
 for(int j=0;j<9;j++){
  cx[j]=xv.x;sx[j]=xv.y;cz[j]=zv.x;sz[j]=zv.y;
  xv=cmul(xv,bx);zv=cmul(zv,bz);
 }
 float h=0.,dx=0.,dz=0.;
 for(int i=0;i<9;i++)for(int j=0;j<9;j++){
  float q=a[i*9+j];h+=q*cx[i]*cz[j];
  dx-=q*float(i)*PI*sx[i]*cz[j];
  dz-=q*float(j)*PI*cx[i]*sz[j];
 }
 vPos=vec3(xy.x-.5,h,xy.y-.5);
 vNormal=normalize(vec3(-dx,1.,-dz));
 gl_Position=camera*vec4(vPos,1.);
}`;
const fs=`#version 300 es
precision highp float;
in vec3 vPos;
in vec3 vNormal;
uniform vec3 eyeDir;
uniform float depth;
uniform int diagnostic;
uniform sampler2D causticMap;
uniform int useCaustics;
out vec4 color;
const float IOR=1.333;
float fresnel(float c){
 float t=sqrt(max(0.,1.-(1.-c*c)/(IOR*IOR)));
 float rs=(c-IOR*t)/(c+IOR*t),rp=(IOR*c-t)/(IOR*c+t);
 return .5*(rs*rs+rp*rp);
}
float panel(vec3 d,vec3 origin,vec3 U,vec3 V,vec2 size){
 vec3 n=normalize(cross(U,V));
 float den=dot(d,n);
 if(abs(den)<.00001)return 0.;
 float t=dot(origin-vPos,n)/den;
 if(t<0.)return 0.;
 vec3 p=vPos+d*t-origin;
 vec2 uv=abs(vec2(dot(p,U),dot(p,V)))/size;
 return (1.-smoothstep(.55,1.,uv.x))*(1.-smoothstep(.32,1.,uv.y));
}
vec3 env(vec3 r){
 vec3 c=mix(vec3(.018,.039,.071),vec3(.105,.16,.24),max(0.,r.y));
 c+=vec3(8.4,7.4,5.8)*panel(r,vec3(-.75,1.1,-1.29),normalize(vec3(.87,0.,-.49)),normalize(vec3(.49,0.,.87)),vec2(.88,.23));
 c+=vec3(2.2,5.0,9.0)*panel(r,vec3(-.30,.85,-1.27),vec3(0.,0.,1.),vec3(1.,0.,0.),vec2(.8,.17));
 c+=vec3(7.0,4.8,2.4)*panel(r,vec3(-.85,.76,-.64),vec3(1.,0.,0.),vec3(0.,0.,1.),vec2(.65,.15));
 return c;
}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 srgb(vec3 x){return mix(12.92*x,1.055*pow(max(x,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),x));}
void main(){
 vec3 n=normalize(vNormal),v=normalize(eyeDir),r=reflect(-v,n);
 float f=fresnel(clamp(dot(v,n),0.,1.));
 vec3 refr=refract(-v,n,1./IOR);
 float tBottom=(-depth-vPos.y)/min(-.00001,refr.y);
 float tx=(sign(refr.x)*.5-vPos.x)/(abs(refr.x)<1e-6?1e-6:refr.x);
 float tz=(sign(refr.z)*.5-vPos.z)/(abs(refr.z)<1e-6?1e-6:refr.z);
 float chord=min(tBottom,min(max(tx,0.),max(tz,0.)));
 vec3 b=vPos+refr*chord;
 vec3 bottom=vec3(.026,.105,.134);
 // Weak, matte etched marks on the tank base, seen through refraction.
 vec2 grid=abs(fract((b.xz+.5)*8.)-.5);
 float line=1.-smoothstep(.012,.028,min(grid.x,grid.y));
 float central=1.-smoothstep(.45,.65,length(b.xz*1.5));
 bottom+=vec3(.045,.075,.077)*line*central;
 if(chord<tBottom-.0001)bottom=vec3(.009,.018,.029);
 else if(useCaustics==1){
  vec3 irradiance=texture(causticMap,b.xz+.5).rgb;
  bottom*=.39+1.08*irradiance;
 }

 // Illustrative tinted fluid absorption, coefficients per metre.
 vec3 trans=exp(-vec3(18.,5.,2.)*chord*.064);
 vec3 c=f*env(r)+(1.-f)*(bottom*trans+vec3(.012,.05,.065)*(1.-trans));
 // Optical light sources above the surface only. No invented phase glow.
 if(diagnostic==1){
  float h=clamp(vPos.y*.064/.00032,-1.,1.);
  c=mix(vec3(.035,.10,.16),h<0.?vec3(.13,.46,.85):vec3(1.8,.72,.14),abs(h));
  c*=.65+.45*max(0.,dot(n,normalize(vec3(-.4,1.,.5))));
 }
 color=vec4(srgb(aces(c)),1.);
}`;
const causticVS=vs.replace('uniform mat4 camera;','uniform mat4 camera;\nuniform float depth;')
 .replace('out vec3 vNormal;','out vec3 vNormal;\nout vec2 sourceUV;\nout vec3 flux;')
 .replace('gl_Position=camera*vec4(vPos,1.);',`
 vec3 ray=refract(vec3(0.,-1.,0.),vNormal,1./1.333);
 float lengthInside=(-depth-h)/ray.y;
 vec2 hit=vPos.xz+ray.xz*lengthInside;
 float ci=vNormal.y,ct=sqrt(max(0.,1.-(1.-ci*ci)/(1.333*1.333)));
 float rs=(ci-1.333*ct)/(ci+1.333*ct),rp=(1.333*ci-ct)/(1.333*ci+ct);
 float f=.5*(rs*rs+rp*rp);
 flux=(1.-f)*exp(-vec3(18.,5.,2.)*lengthInside*.064);
 sourceUV=xy;
 gl_Position=vec4(hit*2.,0.,1.);
 `);
const causticFS=`#version 300 es
precision highp float;
in vec2 sourceUV;
in vec3 flux;
uniform float targetSize;
out vec4 color;
void main(){
 vec2 a=dFdx(sourceUV),b=dFdy(sourceUV);
 float invJac=abs(a.x*b.y-a.y*b.x)*targetSize*targetSize;
 color=vec4(flux*invJac,1.);
}`;
const boxVS=`#version 300 es
precision highp float;layout(location=0)in vec3 pos;layout(location=1)in vec3 norm;
uniform mat4 camera;out vec3 n;out vec3 p;
void main(){p=pos;n=norm;gl_Position=camera*vec4(pos,1.);}`;
const boxFS=`#version 300 es
precision highp float;in vec3 n;in vec3 p;uniform vec3 base;out vec4 color;
void main(){float d=.55+.45*max(0.,dot(normalize(n),normalize(vec3(-.6,1.,.6))));float g=pow(max(0.,dot(normalize(n),normalize(vec3(.6,.5,.5)))),8.);color=vec4(base*d+vec3(.07,.09,.11)*g,1.);}`;
function shader(kind,src){const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
function prog(v,f,tf=false){let p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,v));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,f));if(tf)gl.transformFeedbackVaryings(p,['vPos','vNormal'],gl.INTERLEAVED_ATTRIBS);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p}
const surface=prog(vs,fs,true), box=prog(boxVS,boxFS), caustic=prog(causticVS,causticFS);
const N=128;let vertices=[],indices=[];
for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)vertices.push(i/N,j/N);
for(let j=0;j<N;j++)for(let i=0;i<N;i++){let q=j*(N+1)+i;indices.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}
function vao(data,attr,size,idx){let v=gl.createVertexArray();gl.bindVertexArray(v);let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);let off=0;for(let i=0;i<attr.length;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,attr[i],gl.FLOAT,false,size*4,off*4);off+=attr[i]}if(idx){let ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(idx),gl.STATIC_DRAW)}return v}
const surfvao=vao(vertices,[2],2,indices);
const mapSize=256;
if(!gl.getExtension('EXT_color_buffer_float'))throw Error('float render target unavailable');
const mapTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,mapTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,mapSize,mapSize,0,gl.RGBA,gl.FLOAT,null);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const framebuffer=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,mapTex,0);
if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('caustic framebuffer incomplete');gl.bindFramebuffer(gl.FRAMEBUFFER,null);

let boxes=[];
function cuboid(cx,cy,cz,sx,sy,sz){
 const P=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
 const faces=[[[0,3,2,1],[0,0,-1]],[[4,5,6,7],[0,0,1]],[[0,4,7,3],[-1,0,0]],[[1,2,6,5],[1,0,0]],[[3,7,6,2],[0,1,0]],[[0,1,5,4],[0,-1,0]]];
 for(const [f,n] of faces)for(const i of [f[0],f[1],f[2],f[0],f[2],f[3]]){let p=P[i];boxes.push(cx+p[0]*sx/2,cy+p[1]*sy/2,cz+p[2]*sz/2,...n)}
}
const dep=data.tank.depth/data.tank.length;
cuboid(0,-dep-.018,0,1.045,.035,1.045);
for(let s of [-1,1]){cuboid(s*.514,-dep/2,0,.028,dep+.015,1.055);cuboid(0,-dep/2,s*.514,1.00,dep+.015,.028)}
const tankvao=vao(boxes,[3,3],6);
function unit(a){let l=Math.hypot(...a);return a.map(x=>x/l)}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
let frame=0,mode='supercritical',diagnostic=0,useCaustics=true,paused=true,draws=0,raf=0,last=0,mat,dir;
const u=(p,n)=>gl.getUniformLocation(p,n);
function camera(){
 // Orthographic oblique studio viewpoint; distinct vertical fit.
 dir=unit([.70,.95,1.20]);let right=unit(cross([0,1,0],dir)),up=unit(cross(dir,right));
 const aspect=canvas.width/canvas.height,span=1.58,xx=span*Math.max(1,aspect),yy=span*Math.max(1,1/aspect);
 // Column-major orthographic coordinate basis, centered slightly below water.
 const center=[0,-.065,0];let dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 mat=new Float32Array([right[0]*2/xx,up[0]*2/yy,-dir[0]*.6,0,right[1]*2/xx,up[1]*2/yy,-dir[1]*.6,0,right[2]*2/xx,up[2]*2/yy,-dir[2]*.6,0,-dot(right,center)*2/xx,-dot(up,center)*2/yy,dot(dir,center)*.6,1]);
}
function resize(w,h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);camera()}
function amps(){const a=new Float32Array(81);let q=data.systems[mode].q_um[frame];for(let i=0;i<data.modes.length;i++){let [m,n]=data.modes[i];a[m*9+n]=q[i]*(1e-6/data.tank.length)}return a}
function surfaceUniforms(){gl.useProgram(surface);gl.uniformMatrix4fv(u(surface,'camera'),false,mat);gl.uniform1fv(u(surface,'a[0]'),amps());gl.uniform3fv(u(surface,'eyeDir'),dir);gl.uniform1f(u(surface,'depth'),dep);gl.uniform1i(u(surface,'diagnostic'),diagnostic);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,mapTex);gl.uniform1i(u(surface,'causticMap'),0);gl.uniform1i(u(surface,'useCaustics'),useCaustics?1:0)}
function renderCaustic(){
 gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer);gl.viewport(0,0,mapSize,mapSize);
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.useProgram(caustic);gl.uniform1fv(u(caustic,'a[0]'),amps());gl.uniform1f(u(caustic,'depth'),dep);gl.uniform1f(u(caustic,'targetSize'),mapSize);
 gl.bindVertexArray(surfvao);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height)
}

function draw(){if(useCaustics)renderCaustic();gl.clearColor(.027,.042,.067,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
 gl.useProgram(box);gl.uniformMatrix4fv(u(box,'camera'),false,mat);gl.uniform3f(u(box,'base'),.135,.17,.205);gl.bindVertexArray(tankvao);gl.drawArrays(gl.TRIANGLES,0,boxes.length/6);
 surfaceUniforms();gl.bindVertexArray(surfvao);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0);
 draws++;let e=gl.getError();if(e!==gl.NO_ERROR)throw Error('GL error '+e);
 canvas.dataset.frame=String(frame);canvas.dataset.state=mode;canvas.dataset.draws=String(draws);document.querySelector('#seek').value=frame;
 document.querySelector('#info').textContent=`${data.clock_s[frame].toFixed(3)} s physical time · ${data.systems[mode].rms_um[frame].toFixed(2)} µm RMS · ${frame<data.strobe_frames?'Phase-locked time-lapse':'10× slow motion'}`;
}
function fit(){const rec=canvas.getBoundingClientRect();resize(Math.max(1,Math.round(rec.width*devicePixelRatio)),Math.max(1,Math.round(rec.height*devicePixelRatio)));draw()}
function loop(now){if(paused)return;if(now-last>=1000/24){frame=(frame+1)%data.clock_s.length;draw();last=now}raf=requestAnimationFrame(loop)}
function pause(){paused=true;cancelAnimationFrame(raf);document.querySelector('#play').textContent='Play'}
function play(){paused=false;last=performance.now();document.querySelector('#play').textContent='Pause';raf=requestAnimationFrame(loop)}
document.querySelector('#seek').max=data.clock_s.length-1;document.querySelector('#seek').oninput=e=>{pause();frame=+e.target.value;draw()};
document.querySelector('#state').onchange=e=>{mode=e.target.value;draw()};
document.querySelector('#caustic').onchange=e=>{useCaustics=e.target.checked;draw()};
document.querySelector('#view').onchange=e=>{diagnostic=+e.target.value;draw()};
document.querySelector('#play').onclick=()=>paused?play():pause();
if(!isCapture){window.addEventListener('resize',fit);fit();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play()}else{resize(innerWidth,innerHeight);draw()}
window.lab={data,draws:()=>draws,render:(i,m,style,w,h,enabled=true)=>{pause();frame=i;mode=m;diagnostic=style;useCaustics=enabled;if(w!==canvas.width||h!==canvas.height)resize(w,h);let t=performance.now();draw();gl.finish();let b=new Uint8Array(canvas.width*canvas.height*4);gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,b);return {ms:performance.now()-t,hash:b.reduce((a,x)=>((a*31+x)|0),0),drawCalls:useCaustics?3:2,triangles:indices.length/3*(useCaustics?2:1)+boxes.length/18};},
 causticPixels:(i,m)=>{pause();frame=i;mode=m;renderCaustic();gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer);let f=new Float32Array(mapSize*mapSize*4);gl.readPixels(0,0,mapSize,mapSize,gl.RGBA,gl.FLOAT,f);gl.bindFramebuffer(gl.FRAMEBUFFER,null);if(gl.getError()!==gl.NO_ERROR)throw Error('caustic readback');return Array.from(f);},
 feedback:(i,m)=>{pause();frame=i;mode=m;surfaceUniforms();gl.bindVertexArray(surfvao);let buf=gl.createBuffer();gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,buf);gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,vertices.length/2*6*4,gl.STREAM_READ);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,buf);gl.enable(gl.RASTERIZER_DISCARD);gl.beginTransformFeedback(gl.POINTS);gl.drawArrays(gl.POINTS,0,vertices.length/2);gl.endTransformFeedback();gl.disable(gl.RASTERIZER_DISCARD);let f=new Float32Array(vertices.length/2*6);gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER,0,f);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null);gl.deleteBuffer(buf);return Array.from(f);}};
window.ready=true;
})().catch(e=>{window.error=String(e);console.error(e)});

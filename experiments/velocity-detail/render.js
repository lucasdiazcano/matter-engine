const cvs=document.querySelector('canvas'),gl=cvs.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
if(!gl)throw Error('WebGL2 unavailable');
const vert=`#version 300 es
const vec2 p[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));out vec2 uv;
void main(){gl_Position=vec4(p[gl_VertexID],0.,1.);uv=p[gl_VertexID];}`;
const frag=`#version 300 es
precision highp float;precision highp sampler3D;
in vec2 uv;out vec4 color;
uniform sampler3D massField,flowMap,flowNext;uniform float scale,t,invN,invM,mapBlend;uniform int quality,stride,useMap,correctMass;
vec3 invFlow(vec3 p){
 for(int j=2;j>=0;j--){
 float k=float(j),a=.035*(k+1.)*sin(t*(.7+.13*k)),b=.045*sin(t*(1.1-.15*k)),c=.05*sin(t*(.55+.18*k));
 p.z-=c*sin((4.2+3.*k)*p.x+(3.+2.*k)*p.y+.6*k);
 p.y-=b*sin((4.+2.*k)*p.x-(3.1+2.*k)*p.z+1.4*k);
 p.x-=a*sin((4.5+2.*k)*p.y+(3.+3.*k)*p.z+.5*k);
 }
 return p;
}
vec2 dye(vec3 p){
 if(any(greaterThan(abs(p),vec3(1.))))return vec2(0.);
 if(useMap==1){
  vec3 x=p*.5+.5;vec4 m=texture(flowMap,x+.5*invM);if(mapBlend>.00001)m=mix(m,texture(flowNext,x+.5*invM),mapBlend);
  vec3 q=fract(x+m.rgb);
  return texture(massField,q*(1.-invN)+.5*invN).rg*scale*(correctMass==1?m.a:1.);
 }
 vec3 q=invFlow(p);if(any(greaterThan(abs(q),vec3(1.))))return vec2(0.);return texture(massField,q*.5*(1.-invN)+.5).rg*scale;
}
float rho(vec3 p){vec2 r=dye(p);return 12.6*(r.x+r.y);}
float shadow(vec3 p,vec3 key){
 const float ts[6]=float[6](.035,.10,.22,.43,.72,1.15);
 const float ws[6]=float[6](.07,.065,.16,.26,.36,.50);
 float tau=0.;for(int j=0;j<6;j++){if(j>=quality)break;tau+=rho(p+key*ts[j])*ws[j];}return tau;
}
vec3 srgb(vec3 c){return mix(12.92*c,1.055*pow(max(vec3(0.),c),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
void main(){
 vec3 p=vec3(uv*.90,-1.);float T=1.;vec3 acc=vec3(0.);
 vec3 key=normalize(vec3(-.7,.8,.15)),rim=normalize(vec3(.35,.45,1.));
 const int N=84;float ds=2./float(N);float tau=0.,r=0.;int lastShadow=-100;
 for(int j=0;j<N;j++){
   p.z=-1.+(float(j)+.5)*ds;vec2 m=dye(p);float total=m.x+m.y;if(total<.001)continue;
   float sigma=12.6*total,alpha=1.-exp(-sigma*ds);
   if(j-lastShadow>=stride){tau=shadow(p,key);r=shadow(p,rim);lastShadow=j;}float tr=exp(-tau);float broad=exp(-.38*tau);
   vec3 tint=(m.x*vec3(.91,.18,.39)+m.y*vec3(.075,.51,.92))/total;
   float L=.035+2.4*tr+.24*broad+1.4*exp(-r);
   tint=tint*.83+.17*min(1.,L/2.8);
   acc+=T*alpha*tint*L;T*=1.-alpha;if(T<.005)break;
 }
 acc+=T*vec3(.0009,.0018,.005);acc/=1.+acc;color=vec4(srgb(acc),1.);
}`;
function sh(type,code){const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const program=gl.createProgram();gl.attachShader(program,sh(gl.VERTEX_SHADER,vert));gl.attachShader(program,sh(gl.FRAGMENT_SHADER,frag));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
const meta=await fetch('meta.json').then(r=>r.json()),bytes=new Uint8Array(await fetch('density.rg8').then(r=>r.arrayBuffer()));
const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_3D,tex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,p,gl.CLAMP_TO_EDGE);
gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,meta.N,meta.N,meta.N,0,gl.RG,gl.UNSIGNED_BYTE,bytes);
gl.uniform1i(gl.getUniformLocation(program,'massField'),0);gl.uniform1f(gl.getUniformLocation(program,'scale'),meta.scale);gl.uniform1f(gl.getUniformLocation(program,'invN'),1/meta.N);gl.uniform1i(gl.getUniformLocation(program,'quality'),6);
const data=new Uint16Array(await fetch('maps.rgba16f').then(r=>r.arrayBuffer()));
const count=meta.M**3*4,flow=gl.createTexture();if(data.length!==count*meta.frames)throw Error('Invalid flow data');
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_3D,flow);
for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_3D,p,gl.LINEAR);
for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,p,gl.REPEAT);
gl.texImage3D(gl.TEXTURE_3D,0,gl.RGBA16F,meta.M,meta.M,meta.M,0,gl.RGBA,gl.HALF_FLOAT,data.subarray(0,count));
const flowNext=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_3D,flowNext);
for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_3D,p,gl.LINEAR);
for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,p,gl.REPEAT);
gl.texImage3D(gl.TEXTURE_3D,0,gl.RGBA16F,meta.M,meta.M,meta.M,0,gl.RGBA,gl.HALF_FLOAT,data.subarray(0,count));
gl.uniform1i(gl.getUniformLocation(program,'flowNext'),2);gl.uniform1i(gl.getUniformLocation(program,'flowMap'),1);gl.uniform1f(gl.getUniformLocation(program,'invM'),1/meta.M);
const time=gl.getUniformLocation(program,'t');const pixels=new Uint8Array(cvs.width*cvs.height*4);
let cur=-1,next=-1;
function drawFrame(i,useMap=1,correct=1,readback=true){
 if(!Number.isFinite(i)||i<0||i>meta.frames-1)throw Error('map index');
 const start=performance.now();gl.uniform1i(gl.getUniformLocation(program,'stride'),1);gl.uniform1i(gl.getUniformLocation(program,'quality'),4);
 gl.uniform1f(time,i*meta.dt);gl.uniform1i(gl.getUniformLocation(program,'useMap'),useMap);gl.uniform1i(gl.getUniformLocation(program,'correctMass'),correct);
 if(useMap){const k=Math.floor(i),q=Math.min(meta.frames-1,k+1);
 gl.uniform1f(gl.getUniformLocation(program,'mapBlend'),i-k);
 if(cur!==k){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_3D,flow);gl.texSubImage3D(gl.TEXTURE_3D,0,0,0,0,meta.M,meta.M,meta.M,gl.RGBA,gl.HALF_FLOAT,data.subarray(k*count,(k+1)*count));cur=k;}
 if(next!==q){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_3D,flowNext);gl.texSubImage3D(gl.TEXTURE_3D,0,0,0,0,meta.M,meta.M,meta.M,gl.RGBA,gl.HALF_FLOAT,data.subarray(q*count,(q+1)*count));next=q;}
 }
 gl.drawArrays(gl.TRIANGLES,0,3);if(readback)gl.readPixels(0,0,cvs.width,cvs.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
 return {ms:performance.now()-start,error:gl.getError()};
}
window.draw=(i,m=1,c=1)=>drawFrame(i,m,c,true);
window.draw(0);window.frameCount=meta.frames;window.ready=true;
if(new URLSearchParams(location.search).has('live')){
 let t=0,last=performance.now(),playing=true,mode=1,raf=0;
 const end=meta.dt*(meta.frames-1);
 function update(){
  drawFrame(Math.min(meta.frames-1,t/meta.dt),mode,1,false);
  cvs.dataset.time=t.toFixed(6);cvs.dataset.playing=String(playing);cvs.dataset.mode=String(mode);
 }
 function schedule(){if(!raf&&playing)raf=requestAnimationFrame(loop);}
 function loop(now){raf=0;const dt=Math.max(0,Math.min(.10,(now-last)*.001));last=now;
  if(playing)t=Math.min(end,t+dt);
  if(t>=end)playing=false;
  update();schedule();
 }
 window.addEventListener('keydown',e=>{
  if(e.code==='Space'){playing=!playing&&t<end;e.preventDefault();last=performance.now();if(!playing&&raf){cancelAnimationFrame(raf);raf=0;}}
  else if(e.key==='1')mode=0;else if(e.key==='2')mode=1;else if(e.key==='r'){t=0;playing=true;last=performance.now();}
  else return;
  update();schedule();
 });
 update();schedule();
}

const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
if(!gl)throw Error('WebGL2 unavailable');
const vs=`#version 300 es
const vec2 points[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));out vec2 uv;
void main(){uv=points[gl_VertexID];gl_Position=vec4(uv,0.,1.);}`;
const fs=`#version 300 es
precision highp float;in vec2 uv;out vec4 color;
uniform sampler2D crystal;uniform float pitch,yaw;uniform int style;
mat3 spin(){
 float c=cos(pitch),s=sin(pitch),a=cos(yaw),b=sin(yaw);
 return mat3(a,0.,-b, 0.,1.,0., b,0.,a)*mat3(1.,0.,0., 0.,c,s,0.,-s,c);
}
float field(vec3 p){
 if(any(greaterThan(abs(p.xy),vec2(1.))))return max(abs(p.x)-1.,abs(p.y)-1.);
 vec2 d=texture(crystal,p.xy*.5+.5).rg;
 float h=.016+.027*smoothstep(0.,.05,-d.x)+.014*d.y;
 float v=abs(p.z)-h;
 // Planar micro-bevel: intersect with diagonally sloped bevel face.
 return max(max(d.x,v),(.008+d.x+v)*.70710678);
}
vec3 normal(vec3 p){const float h=.0030;return normalize(vec3(field(p+vec3(h,0,0))-field(p-vec3(h,0,0)),field(p+vec3(0,h,0))-field(p-vec3(0,h,0)),field(p+vec3(0,0,h))-field(p-vec3(0,0,h))));}
float bisect(vec3 o,vec3 d,float a,float b,bool inside){
 for(int j=0;j<7;j++){float m=(a+b)*.5;if((field(o+d*m)<0.)==inside)a=m;else b=m;}return (a+b)*.5;
}
float entry(vec3 o,vec3 d){
 vec3 v=1./(sign(d+vec3(1.e-9))*max(abs(d),vec3(1.e-7)));
 vec3 a=(-vec3(1.,1.,.075)-o)*v,b=(vec3(1.,1.,.075)-o)*v;
 vec3 lo=min(a,b),hi=max(a,b);float t=max(0.,max(lo.x,max(lo.y,lo.z))),stop=min(hi.x,min(hi.y,hi.z));
 if(stop<t)return -1.;float prev=t;
 for(int j=0;j<144;j++){float f=field(o+d*t);if(f<0.)return bisect(o,d,prev,t,false);if(t>stop)return -1.;prev=t;t+=max(.0012,.58*f);}
 return -1.;
}
float exitIce(vec3 o,vec3 d){
 float t=.0015,prev=0.;
 for(int j=0;j<96;j++){float f=field(o+d*t);if(f>=0.)return bisect(o,d,prev,t,true);prev=t;t+=max(.0012,-.52*f);if(t>.4)return -1.;}
 return -1.;
}
float fresnel(float c,float n1,float n2){c=clamp(c,0.,1.);float s=(n1/n2)*(n1/n2)*(1.-c*c);if(s>=1.)return 1.;float q=sqrt(1.-s);float a=(n1*c-n2*q)/max(1.e-6,n1*c+n2*q),b=(n2*c-n1*q)/max(1.e-6,n2*c+n1*q);return .5*(a*a+b*b);}
float panel(vec3 d,vec3 axis,vec2 sz,float soft){
 axis=normalize(axis);vec3 x=normalize(cross(vec3(0.,1.,0.),axis)),y=normalize(cross(axis,x));float z=dot(d,axis);if(z<=0.)return 0.;
 vec2 q=abs(vec2(dot(d,x),dot(d,y))/z);return (1.-smoothstep(sz.x,sz.x+soft,q.x))*(1.-smoothstep(sz.y,sz.y+soft,q.y));
}
vec3 env(vec3 d){
 vec3 c=vec3(.016,.033,.056)+vec3(.03,.05,.09)*max(d.y,0.);
 c+=panel(d,vec3(-.45,.58,-.67),vec2(.34,.22),.15)*vec3(3.1,3.8,4.8);
 c+=panel(d,vec3(.75,.25,-.55),vec2(.11,.52),.13)*vec3(1.4,2.5,3.8);
 c+=panel(d,vec3(.25,-.45,.85),vec2(.23,.19),.07)*vec3(3.8,1.8,.56);
 c+=panel(d,vec3(-.5,.50,.7),vec2(.40,.35),.12)*vec3(1.3,3.3,5.2);
 return c;
}
vec3 shade(vec3 p,vec3 I,vec3 N,mat3 R){
 vec3 nw=R*N,iw=R*I;
 float F=fresnel(dot(-I,N),1.,1.31);
 vec3 reflected=env(reflect(iw,nw));vec3 D=refract(I,N,1./1.31);
 float t=exitIce(p,D);vec3 tr=vec3(.015,.04,.08);
 if(t>0.){
  vec3 q=p+D*t,n=normal(q),outD=refract(D,-n,1.31);
  float Fe=fresnel(dot(D,n),1.31,1.);
  if(dot(outD,outD)>.001)tr=(1.-Fe)*env(R*outD)*exp(-vec3(4.0,1.6,.7)*t);
 }
 // Stylized frost component, proportional to non-specular transmitted
 // energy, for legibility of extremely thin branching ice.
 vec2 tex=texture(crystal,p.xy*.5+.5).rg;
 float edge=1.-smoothstep(.002,.028,-tex.x);
 float lit=max(0.,dot(nw,normalize(vec3(-.65,.7,-.35))));
 float fill=max(0.,dot(nw,normalize(vec3(.75,-.25,-.6))));
 float frost=style==0?.39:.68;
 vec3 scatter=vec3(.32,.64,.91)*(.18+.78*lit+.24*fill+.35*edge);
 vec3 v=F*reflected+(1.-F)*mix(tr,scatter,frost);
 return v;
}
vec3 tone(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
void main(){
 mat3 R=spin();mat3 W=transpose(R);
 vec3 o=vec3(uv*1.06,-2.8),d=vec3(0.,0.,1.);vec3 a=W*o,b=W*d;
 float q=entry(a,b);vec3 v=vec3(.0025,.005,.012)+vec3(.004,.009,.02)*exp(-2.*dot(uv,uv));
 if(q>0.){vec3 p=a+q*b;v=shade(p,b,normal(p),R);}
 color=vec4(srgb(tone(v)),1.);
}`;
function sh(kind,src){const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vs));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
const meta=await fetch('meta.json').then(r=>r.json());const data=await Promise.all(meta.variants.map(async i=>new Uint16Array(await fetch('ice-'+i+'.rg16f').then(r=>r.arrayBuffer()))));
const size=meta.N**2*2,tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);
for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,meta.N,meta.N,0,gl.RG,gl.HALF_FLOAT,data[0].subarray(0,size));gl.uniform1i(gl.getUniformLocation(prog,'crystal'),0);
let old=-1,oldVar=-1;const pixels=new Uint8Array(canvas.width*canvas.height*4);
function drawFrame(frame,variant=0,pitch=.42,yaw=-.22,style=0,readback=true){
 const start=performance.now();
 if(old!==frame||oldVar!==variant){gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,meta.N,meta.N,gl.RG,gl.HALF_FLOAT,data[variant].subarray(frame*size,(frame+1)*size));old=frame;oldVar=variant;}
 gl.uniform1f(gl.getUniformLocation(prog,'pitch'),pitch);gl.uniform1f(gl.getUniformLocation(prog,'yaw'),yaw);gl.uniform1i(gl.getUniformLocation(prog,'style'),style);gl.drawArrays(gl.TRIANGLES,0,3);if(readback)gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
 return {ms:performance.now()-start,error:gl.getError()};
}
window.draw=(i,v=0,p=.42,y=-.22,s=0)=>drawFrame(i,v,p,y,s,true);
window.draw(47,1);window.ready=true;
if(new URLSearchParams(location.search).has('live')){
 let t=0,last=performance.now(),playing=true,variant=1,pitch=.42,yaw=-.22,raf=0;
 function draw(){const i=Math.min(meta.frames-1,Math.floor(t*24));drawFrame(i,variant,pitch,yaw,0,false);canvas.dataset.frame=String(i);canvas.dataset.playing=String(playing);canvas.dataset.variant=String(variant);}
 function schedule(){if(!raf&&playing)raf=requestAnimationFrame(loop);}
 function loop(now){raf=0;const dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now;t=Math.min((meta.frames-1)/24,t+dt);if(t>=(meta.frames-1)/24)playing=false;draw();schedule();}
 window.addEventListener('keydown',e=>{if(e.code==='Space'){playing=!playing&&t<(meta.frames-1)/24;last=performance.now();e.preventDefault();if(!playing&&raf){cancelAnimationFrame(raf);raf=0;}}else if(e.key==='1'||e.key==='2'){variant=Number(e.key)-1;t=0;playing=true;last=performance.now();}else if(e.key==='r'){t=0;playing=true;last=performance.now();}else return;draw();schedule();});
 canvas.addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect();yaw=(2*(e.clientX-b.left)/b.width-1)*.65;pitch=.35+(2*(e.clientY-b.top)/b.height-1)*.42;draw();});
 draw();schedule();
}

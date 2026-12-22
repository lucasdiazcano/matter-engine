import {capillary} from '../../capillary-optics/physics.mjs';
const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
if(!gl)throw Error('WebGL2 unavailable');
const vertex=`#version 300 es
const vec2 points[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));out vec2 vUV;
void main(){vUV=points[gl_VertexID];gl_Position=vec4(vUV,0.,1.);}`;
const fragment=`#version 300 es
precision highp float;in vec2 vUV;out vec4 color;
uniform sampler2D spectralLUT;uniform sampler2D filteredLUT;uniform vec4 modes;uniform vec2 higher;uniform float normR;uniform int material;uniform vec2 pointer;
float shape(vec3 n){
 return 1.+modes.x*(n.x*n.x-n.y*n.y)+modes.y*2.*n.x*n.y+
 modes.z*.5*(3.*n.z*n.z-1.)+modes.w*n.x*(n.x*n.x-3.*n.z*n.z)+higher.x*n.y*(n.y*n.y-3.*n.z*n.z)+higher.y*(n.x*n.x*n.x*n.x-6.*n.x*n.x*n.y*n.y+n.y*n.y*n.y*n.y);
}
float field(vec3 p){float L=length(p);return L-normR*shape(p/max(L,1.e-7));}
vec3 gradient(vec3 p){float h=.0018;return normalize(vec3(field(p+vec3(h,0,0))-field(p-vec3(h,0,0)),field(p+vec3(0,h,0))-field(p-vec3(0,h,0)),field(p+vec3(0,0,h))-field(p-vec3(0,0,h))));}
float refine(vec3 o,vec3 d,float a,float b,bool inside){
 for(int j=0;j<8;j++){float m=(a+b)*.5;bool negative=field(o+d*m)<0.;if(negative==inside)a=m;else b=m;}
 return (a+b)*.5;
}
float intersectDrop(vec3 o,vec3 d){
 float b=dot(o,d),c=dot(o,o)-1.58*1.58,D=b*b-c;if(D<=0.)return -1.;
 float t=max(0.,-b-sqrt(D)),end=-b+sqrt(D),prev=t;
 for(int j=0;j<120;j++){
  float f=field(o+t*d);if(f<0.)return refine(o,d,prev,t,false);
  if(t>end)return -1.;prev=t;t+=max(.007,.42*f);
 }return -1.;
}
float exitDrop(vec3 o,vec3 d){
 float t=.004,prev=0.;
 for(int j=0;j<128;j++){
  float f=field(o+t*d);if(f>=0.)return refine(o,d,prev,t,true);
  prev=t;t+=max(.006,-.42*f);if(t>3.4)break;
 }return -1.;
}
float Fresnel(float cosi,float n1,float n2){
 cosi=clamp(cosi,0.,1.);float s2=(n1/n2)*(n1/n2)*(1.-cosi*cosi);
 if(s2>=1.)return 1.;
 float cost=sqrt(1.-s2);
 float rs=(n1*cosi-n2*cost)/max(n1*cosi+n2*cost,.000001);
 float rp=(n2*cosi-n1*cost)/max(n2*cosi+n1*cost,.000001);return .5*(rs*rs+rp*rp);
}
// Finite studio rectangles in direction space, analytic HDR lights.
float panel(vec3 d,vec3 n,vec3 up,vec2 size,float soft){
 n=normalize(n);vec3 right=normalize(cross(up,n));up=normalize(cross(n,right));
 float z=dot(d,n);if(z<=0.)return 0.;
 vec2 q=abs(vec2(dot(d,right),dot(d,up))/z);
 return (1.-smoothstep(size.x,size.x+soft,q.x))*(1.-smoothstep(size.y,size.y+soft,q.y));
}
vec3 environment(vec3 o,vec3 d){
 vec3 base=vec3(.002,.004,.009)+vec3(.008,.012,.024)*max(d.y,0.);
 // Off-camera soft boxes with controlled HDR intensity and contrasting warmth.
 vec3 key=normalize(vec3(-.62+.48*pointer.x,.63+.37*pointer.y,-.55));
 base+=panel(d,key,vec3(0,1,0),vec2(.25,.19),.10)*vec3(6.2,5.7,5.0);
 base+=panel(d,vec3(.74,.30,-.60),vec3(0,1,0),vec2(.085,.45),.065)*vec3(1.25,3.2,5.0);
 base+=panel(d,vec3(.06,-.82,-.53),vec3(0,1,0),vec2(.45,.065),.025)*vec3(2.3,1.55,.87);
 base+=panel(d,vec3(-.60,.12,.79),vec3(0,1,0),vec2(.13,.43),.06)*vec3(.5,2.1,4.5);
 base+=panel(d,vec3(.71,.48,.51),vec3(0,1,0),vec2(.13,.24),.05)*vec3(4.8,2.2,.65);
 // A distant dark studio wall; the stripes bend through a transparent drop.
 if(d.z>.06){
   vec2 q=(o+d*((3.8-o.z)/d.z)).xy;
   float s=exp(-pow((q.x+1.8+.28*q.y)/.18,2.))*exp(-.16*q.y*q.y);
   float r=exp(-pow((q.x-1.65-.16*q.y)/.09,2.))*exp(-.23*q.y*q.y);
   base+=s*vec3(.10,.60,1.35)+r*vec3(1.35,.72,.22);
   // A luminous curved studio strip makes actual optical distortion legible.
   float rr=length(q*vec2(.95,1.15)-vec2(.28,-.12));
   float ring=exp(-pow((rr-.90)/.026,2.));
   float diffuse=exp(-pow((rr-.90)/.17,2.));
   vec3 arc=mix(vec3(.12,.52,1.25),vec3(1.2,.67,.22),smoothstep(-.35,.5,q.x));
   base+=arc*(.36*ring+.045*diffuse);
   float str=exp(-pow((q.y-.33*q.x+.38)/.029,2.))*exp(-.9*dot(q,q));
   base+=str*vec3(.46,.71,1.)*.20;
   base+=.024*vec3(.12,.20,.36)*exp(-.18*dot(q,q));
 }
 return base;
}
vec3 transmit(vec3 p,vec3 I,vec3 N,float ior,float sigma){
 vec3 D=refract(I,N,1./ior);
 float hit=exitDrop(p,D);
 if(hit<0.)return vec3(0.);
 vec3 q=p+D*hit,M=gradient(q);
 float F=Fresnel(dot(D,M),ior,1.);
 vec3 outD=refract(D,-M,ior);
 vec3 reflected=reflect(D,-M);
 vec3 transmitted=vec3(0.);
 if(dot(outD,outD)>.001)transmitted=(1.-F)*environment(q,outD);
 // One additional internal reflection. If it remains trapped, omit residual.
 float k=exitDrop(q,reflected);
 if(k>0.){
   vec3 b=q+reflected*k,n=gradient(b),ext=refract(reflected,-n,ior);
   if(dot(ext,ext)>.001){
     float f=Fresnel(dot(reflected,n),ior,1.);
     transmitted+=F*(1.-f)*environment(b,ext)*exp(-sigma*k);
   }
 }
 return transmitted*exp(-sigma*hit);
}
vec3 water(vec3 p,vec3 D,vec3 N){
 vec3 result=vec3(0.),E=environment(p,reflect(D,N));
 const float ns[3]=float[3](1.331,1.334,1.340);
 const float sig[3]=float[3](.12,.036,.013);
 for(int c=0;c<3;c++){
   float F=Fresnel(dot(-D,N),1.,ns[c]);
   vec3 tr=transmit(p,D,N,ns[c],sig[c]);
   result[c]=F*E[c]+(1.-F)*tr[c];
 }return result;
}
// Air/water/air single-layer interference at three representative wavelengths.
// This is an illustrative RGB sample, not full spectral integration.
vec3 lutFilm(sampler2D table,float co,float thickness){
 vec2 uv=vec2(pow(clamp(thickness/1600.,0.,1.),2./3.)*640.,pow(clamp((co-.001)/.999,0.,1.),2./3.)*192.);
 ivec2 i=ivec2(floor(uv));ivec2 j=min(i+ivec2(1),ivec2(640,192));vec2 f=fract(uv);
 return mix(mix(texelFetch(table,i,0).rgb,texelFetch(table,ivec2(j.x,i.y),0).rgb,f.x),mix(texelFetch(table,ivec2(i.x,j.y),0).rgb,texelFetch(table,j,0).rgb,f.x),f.y);
}
vec3 film(vec3 p,vec3 D,vec3 N){
 float co=clamp(dot(-D,N),0.,1.),n=1.337;
 float ct=sqrt(1.-(1.-co*co)/(n*n));
 float rs=(co-n*ct)/(co+n*ct),rp=(n*co-ct)/(n*co+ct);
 float thickness=55.+690.*pow(clamp((1.-p.y)/2.,0.,1.),1.8)+90.*(1.+sin(8.*p.x-4.*p.z+3.*sin(p.y*4.)));
 vec3 phase=12.5663706*n*ct*thickness/vec3(610.,550.,460.);
 vec3 Q=cos(phase);
 float a=rs*rs,b=rp*rp;
 vec3 R=.5*((2.*a*(1.-Q))/max(vec3(.000001),1.+a*a-2.*a*Q)+(2.*b*(1.-Q))/max(vec3(.000001),1.+b*b-2.*b*Q));
 if(material==2)R=lutFilm(spectralLUT,co,thickness);if(material==3)R=lutFilm(filteredLUT,co,thickness);
 vec3 ref=vec3(dot(environment(p,reflect(D,N)),vec3(.2126,.7152,.0722)));
 // Thin layer through an air-filled shell: ignore displacement in nanometers.
 vec3 tr=vec3(dot(environment(p,D),vec3(.2126,.7152,.0722)));
 return max(vec3(0.),R*ref+(1.-R)*tr);
}
vec3 tone(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
void main(){
 vec3 o=vec3(vUV*1.46,-3.4),d=vec3(0.,0.,1.);
 float s=intersectDrop(o,d);vec3 v=environment(o,d);if(material>0)v=vec3(dot(v,vec3(.2126,.7152,.0722)));
 if(s>0.){vec3 p=o+s*d,n=gradient(p);v=material==0?water(p,d,n):film(p,d,n);}
 color=vec4(srgb(tone(v)),1.);
}`;
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
async function upload(name,file,unit){const data=new Float32Array(await (await fetch(file)).arrayBuffer());if(data.length!==641*193*3)throw Error("bad LUT size");const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB32F,641,193,0,gl.RGB,gl.FLOAT,data);gl.uniform1i(gl.getUniformLocation(program,name),unit);if(gl.getError())throw Error("LUT upload");}
await upload("spectralLUT","lut-0.bin",0);await upload("filteredLUT","lut-25.bin",1);
const modes=gl.getUniformLocation(program,'modes'),higher=gl.getUniformLocation(program,'higher'),norm=gl.getUniformLocation(program,'normR'),mat=gl.getUniformLocation(program,'material'),ptr=gl.getUniformLocation(program,'pointer');
const pixels=new Uint8Array(canvas.width*canvas.height*4);
function drawFrame(t,material=0,px=0,py=0,readback=true){const f=capillary(t);gl.uniform4fv(modes,f.m);gl.uniform2fv(higher,f.h);gl.uniform1f(norm,f.r);gl.uniform1i(mat,material);gl.uniform2f(ptr,px,py);const start=performance.now();gl.drawArrays(gl.TRIANGLES,0,3);if(readback)gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);return {ms:performance.now()-start,error:gl.getError(),m:f.m,h:f.h,r:f.r}}
window.draw=(t,m=0,x=0,y=0)=>drawFrame(t,m,x,y,true);
window.draw(0,2);window.ready=true;
if(new URLSearchParams(location.search).has('live')){
 let material=2,x=0,y=0,tx=0,ty=0,playing=true,simTime=0,last=performance.now();
 canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();tx=2*(e.clientX-r.left)/r.width-1;ty=1-2*(e.clientY-r.top)/r.height;});
 window.addEventListener('keydown',e=>{if(e.code==='Space'){playing=!playing;e.preventDefault();}else if(e.key==='1')material=0;else if(e.key==='2')material=1;else if(e.key==='3')material=2;else if(e.key==='4')material=3;});
 function loop(now){const dt=Math.min(.08,(now-last)/1000);last=now;if(playing)simTime+=dt;x+=(tx-x)*.12;y+=(ty-y)*.12;drawFrame(simTime,material,x,y,false);requestAnimationFrame(loop);}
 requestAnimationFrame(loop);
}

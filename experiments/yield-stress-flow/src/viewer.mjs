import {model} from './rheology.mjs';
const base={radius:1,gradient:4,consistency:1,index:1,yieldStress:0}, models=[model(base),model({...base,yieldStress:2.2})];
document.querySelector('#flow').textContent=(models[1].flow/models[0].flow*100).toFixed(1)+'%';
// Profile graphs read the same model as the shader; each normalized to its own maximum.
for(let i=0;i<2;i++){
 const m=models[i], g=document.createElement('div');g.className='profile';
 const path=Array.from({length:121},(_,j)=>{let r=1-j/60;return (j?'L':'M')+(14+73*m.velocity(Math.abs(r))/m.peak).toFixed(3)+','+(8+j*.58).toFixed(3);}).join(' ');
 const y=8+60*.58,h=60*.58*m.plugRadius;
 g.innerHTML='<div>VELOCITY / LOCAL MAX</div><svg viewBox="0 0 100 86" role="img" aria-label="Radial axial velocity profile"><rect x="14" width="73" y="'+(y-h)+'" height="'+2*h+'" fill="#e8c48b" opacity=".17"/><path d="M14 8V78H87 M14 '+y+'H87" fill="none" stroke="#68839a" stroke-width=".8" stroke-dasharray="2 2"/><path d="'+path+'" fill="none" stroke="'+(i?'#ffc77e':'#87dbff')+'" stroke-width="2.2"/><text x="4" y="10">R</text><text x="3" y="'+(y+2)+'">0</text><text x="1" y="79">-R</text><text x="13" y="85">0</text><text x="85" y="85">1</text></svg>';
 document.querySelectorAll('.case')[i].append(g);
}
const vert=`#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}`;
const fragment=`#version 300 es
precision highp float;
out vec4 frag; uniform vec2 res; uniform float time, rp, exponent, peak, viewScale; uniform int diagnostic;
const float L=4.55;
float u(float r) {return peak*max(0.,1.-pow(clamp((r-rp)/max(1.-rp,1e-6),0.,1.),exponent));}
vec2 intersectTube(vec3 ro,vec3 rd,float radius,float len){
 float a=dot(rd.yz,rd.yz), b=dot(ro.yz,rd.yz), c=dot(ro.yz,ro.yz)-radius*radius, disc=b*b-a*c;
 if(disc<0.)return vec2(1.,-1.);
 float s=sqrt(disc);vec2 t=vec2(-b-s,-b+s)/a;
 vec2 cap=(vec2(-len,len)-ro.x)/rd.x;
 return vec2(max(t.x,min(cap.x,cap.y)),min(t.y,max(cap.x,cap.y)));
}
vec3 normalAt(vec3 p,float len){return abs(p.x)>len-.004?vec3(sign(p.x),0.,0.):normalize(vec3(0.,p.yz));}
float spec(vec3 n,vec3 rd,vec3 ld,float power){return pow(max(0.,dot(n,normalize(ld-rd))),power);}
void main(){
 if(diagnostic==1){float r=(gl_FragCoord.x-.5)/max(res.x-1.,1.);float v=u(r);float code=floor(clamp(v/max(peak,1e-8),0.,1.)*65535.+.5);frag=vec4(floor(code/256.)/255.,mod(code,256.)/255.,0.,1.);return;}
 vec2 st=(gl_FragCoord.xy-.5*res)/res.y;
 vec3 rd=normalize(vec3(-.21,-.10,-1.)), right=normalize(cross(rd,vec3(0,1,0))), up=cross(right,rd);
 float scale=max(2.75,10.2/(res.x/res.y))*viewScale;
 vec3 ro=-rd*11.+(st.x*right+st.y*up)*scale;
 vec3 key=normalize(vec3(-.4,.8,.65)), rim=normalize(vec3(.65,.12,-.75));
 vec3 bg=mix(vec3(.003,.006,.012),vec3(.001,.002,.005),clamp(length(st*vec2(.75,1.6)),0.,1.));
 vec3 color=bg;
 vec2 inner=intersectTube(ro,rd,1.,L), outer=intersectTube(ro,rd,1.034,L+.055);
 if(inner.x<inner.y){
   float ds=(inner.y-inner.x)/128.;vec3 acc=vec3(0.);float T=1.;
   for(int i=0;i<128;i++){
     vec3 p=ro+rd*(inner.x+(float(i)+.5)*ds);float r=length(p.yz);
     float xi=p.x-u(r)*time; // exact backtrace; marker texture moves with material
     float f1=exp(-pow((xi+3.7)/.16,2.)),f2=exp(-pow((xi+1.55)/.14,2.));
     float marker=max(f1,f2*.62);
     // A fine, material-coordinate ring/checker in the dye supplies trackable structure.
     float bands=.96+.04*cos(7.*r+2.*p.y);
     float fill=.004+.008*(1.-r*r);
     float den=fill+marker*bands*6.2;
     vec3 c=rp>0.?mix(vec3(.80,.22,.026),vec3(1.27,.84,.23),1.-smoothstep(rp-.025,rp+.025,r)):vec3(.025,.59,1.3);
     float light=.63+.37*clamp(.5+.5*p.y,0.,1.);
     vec3 sc=mix(vec3(.07,.18,.28),c*light,marker);
     float a=1.-exp(-den*ds);acc+=T*a*sc;T*=1.-a;
   }
   color=acc+T*color;
 }
 if(outer.x<outer.y){
   vec3 p=ro+rd*outer.x,n=normalAt(p,L+.055);float f=.025+.975*pow(1.-max(0.,dot(n,-rd)),5.);
   float endRing=smoothstep(L-.13,L-.035,abs(p.x));
   float glint=.07*spec(n,rd,key,130.)+.085*spec(n,rd,rim,55.);
   float rimline=smoothstep(.88,1.03,length(p.yz))*.055;
   color=color*(1.-.14*f)+vec3(.16,.28,.43)*(f*.09+rimline)+vec3(.7,.87,1.)*glint;
   if(endRing>.01 && length(p.yz)>.86){vec3 metal=vec3(.08,.16,.24)*(.65+.35*max(dot(n,key),0.))+vec3(.54,.66,.8)*spec(n,rd,key,20.);color=mix(color,metal,endRing*.68);}
 }
 // Display transfer; no scene-wide overexposure.
 frag=vec4(pow(max(color,vec3(0.)),vec3(1./2.2)),1.);
}`;
function compile(gl,type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
function renderer(canvas,m){
 const gl=canvas.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});if(!gl)throw Error('WebGL2 required');
 const prog=gl.createProgram();gl.attachShader(prog,compile(gl,gl.VERTEX_SHADER,vert));gl.attachShader(prog,compile(gl,gl.FRAGMENT_SHADER,fragment));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
 const U=Object.fromEntries(['res','time','rp','exponent','peak','viewScale','diagnostic'].map(k=>[k,gl.getUniformLocation(prog,k)]));
 const uniforms=(v,t,d=0)=>{gl.uniform2f(U.res,canvas.width,canvas.height);gl.uniform1f(U.rp,v.plugRadius);gl.uniform1f(U.peak,v.peak);gl.uniform1f(U.exponent,1+1/v.index);gl.uniform1f(U.time,t);gl.uniform1f(U.viewScale,1);gl.uniform1i(U.diagnostic,d);};
 const draw=(t)=>{let w=Math.round(canvas.clientWidth*devicePixelRatio),h=Math.round(canvas.clientHeight*devicePixelRatio);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);uniforms(m,t);gl.drawArrays(gl.TRIANGLES,0,3);};
 const probe=()=>{const list=[];for(let p of [{index:1,yieldStress:0},{index:1,yieldStress:2.2},{index:.55,yieldStress:1.1}]){
   let v=model({...base,...p});canvas.width=257;canvas.height=1;gl.viewport(0,0,257,1);uniforms(v,0,1);gl.drawArrays(gl.TRIANGLES,0,3);let arr=new Uint8Array(257*4);gl.readPixels(0,0,257,1,gl.RGBA,gl.UNSIGNED_BYTE,arr);let err=0;for(let i=0;i<257;i++){let z=(arr[4*i]*256+arr[4*i+1])/65535;err=Math.max(err,Math.abs(z-v.velocity(i/256)/v.peak));}list.push({p,err,glError:gl.getError()});}draw(0);return list;};
 return {draw,probe,sync:()=>{let a=new Uint8Array(4);gl.readPixels(canvas.width>>1,canvas.height>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,a);return gl.getError();}};
}
const views=[renderer(document.querySelector('#newton'),models[0]),renderer(document.querySelector('#bingham'),models[1])];let paused=new URLSearchParams(location.search).has('capture'),last=performance.now(),t=0;
function setTime(x){t=x;for(let r of views)r.draw(t);document.querySelector('#time').textContent='t = '+t.toFixed(2)+' (model time)';return views.map(v=>v.sync());}
window.witness={setTime,probe:()=>views[0].probe(),stats:()=>({drawCalls:2,triangles:2,models:models.map(({velocity,shear,advect,...m})=>m)})};
if(paused)document.querySelector('#play').style.visibility='hidden';
document.querySelector('#play').onclick=()=>{paused=!paused;document.querySelector('#play').textContent=paused?'Play':'Pause';last=performance.now();};
function tick(now){if(!paused){t=(t+(now-last)*.00030)%2.4;setTime(t);}last=now;requestAnimationFrame(tick);}
setTime(0);requestAnimationFrame(tick);

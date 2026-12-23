const data=await(await fetch('./data.json')).json();
const stage=document.getElementById('stage'),canvas=document.getElementById('canvas'),wins=[...document.querySelectorAll('.window')];
const capture=new URLSearchParams(location.search).has('capture');if(capture)document.body.classList.add('capture');
const gl=canvas.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,alpha:true});if(!gl)throw Error('WebGL2 required');
const vert=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;
const frag=`#version 300 es
precision highp float;
uniform vec4 uRect;
uniform vec3 uCap; // base radius, height, curvature radius (mm)
uniform float uStart;
out vec4 color;
const float IOR=1.333;
const vec3 D=vec3(0.,.927184,-.374607); // camera elevation 22 deg
const vec3 UP=vec3(0.,.374607,.927184);
vec3 env(vec3 d){
 vec3 c=mix(vec3(.004,.009,.017),vec3(.13,.19,.29),smoothstep(-.3,.9,d.z));
 vec3 a=normalize(vec3(-.48,.55,.75)),b=normalize(vec3(.80,.45,.55));
 vec3 t=normalize(cross(a,vec3(0,0,1))),u=cross(a,t);
 float sa=(1.-smoothstep(.23,.28,abs(dot(d,t))))*(1.-smoothstep(.49,.55,abs(dot(d,u))))*smoothstep(.56,.78,dot(a,d));
 t=normalize(cross(b,vec3(0,0,1)));u=cross(b,t);
 float sb=(1.-smoothstep(.075,.10,abs(dot(d,t))))*(1.-smoothstep(.50,.57,abs(dot(d,u))))*smoothstep(.5,.76,dot(b,d));
 c+=vec3(19.,20.,21.)*sa+vec3(11.,9.,6.5)*sb;
 return c;
}
vec3 floorColor(vec3 p){
 float edge=max(abs(p.x)/1.12,abs(p.y)/.95);
 if(edge>1.65)return vec3(.004,.008,.016);
 vec2 grid=p.xy/.145;vec2 g=abs(fract(grid+.5)-.5);
 float line=1.-smoothstep(.016,.046,min(g.x,g.y));
 float rr=length(p.xy),ring=1.-smoothstep(.004,.013,abs(rr-uStart));
 float fineRing=1.-smoothstep(.003,.007,abs(rr-uCap.x));
 vec3 c=mix(vec3(.014,.024,.039),vec3(.045,.064,.085),.47+.45*cos(3.*p.x+1.5*p.y));
 c=mix(c,vec3(.13,.20,.28),line*.58);
 c=mix(c,vec3(.65,.40,.16),ring*.90);
 // Hairline contact radius indicator, subordinate to the refracted board.
 c=mix(c,vec3(.22,.45,.59),fineRing*.60);
 c*=.88+.12*smoothstep(0.,.6,1.-edge);
 return mix(c,vec3(.004,.008,.016),smoothstep(.95,1.6,edge));
}
float floorT(vec3 o,vec3 d){return d.z<-.000001?-o.z/d.z:1e4;}
vec3 air(vec3 o,vec3 d){
 float z=floorT(o,d);return z>0.&&z<20.?floorColor(o+d*z):env(d);
}
vec2 roots(vec3 o,vec3 d,vec3 c,float r){
 vec3 rel=o-c;float b=dot(rel,d),h=b*b-dot(rel,rel)+r*r;
 return h<0.?vec2(1e4):vec2(-b-sqrt(h),-b+sqrt(h));
}
float fresnel(float cosi,float n1,float n2){
 cosi=clamp(cosi,0.,1.);float s2=(n1/n2)*(n1/n2)*max(0.,1.-cosi*cosi);
 if(s2>=1.)return 1.;
 float cost=sqrt(max(0.,1.-s2)),rs=(n1*cosi-n2*cost)/(n1*cosi+n2*cost),rp=(n2*cosi-n1*cost)/(n2*cosi+n1*cost);
 return .5*(rs*rs+rp*rp);
}
vec3 inside(vec3 o,vec3 d,vec3 c,float r){
 vec3 trans=vec3(1.),col=vec3(0.);
 for(int bounce=0;bounce<2;bounce++){
   float t=roots(o,d,c,r).y,base=floorT(o,d);
   if(base>0.&&base<t){trans*=exp(-vec3(.025,.009,.004)*base);return col+trans*floorColor(o+d*base);}
   if(t<0.||t>20.)break;
   vec3 p=o+d*t,N=normalize(p-c);
   trans*=exp(-vec3(.025,.009,.004)*t);
   float F=fresnel(dot(N,d),IOR,1.);
   vec3 exit=refract(d,-N,IOR);
   if(length(exit)>.001)col+=trans*(1.-F)*air(p+exit*.0001,exit);
   trans*=F;d=reflect(d,N);o=p+d*.0001;
 }
 return col; // higher internal reflections omitted rather than inventing energy
}
vec3 sampleRay(vec2 pix){
 vec2 uv=(pix-uRect.xy)/uRect.zw;
 float scale=max(1.29,2.05*uRect.w/uRect.z);
 vec2 p=(uv-.5)*vec2(scale*uRect.z/uRect.w,scale);
 vec3 o=vec3(p.x,0.,.30)+UP*p.y-D*4.;
 vec3 center=vec3(0,0,uCap.y-uCap.z);
 float ft=floorT(o,D);vec2 rt=roots(o,D,center,uCap.z);
 float t=rt.x;
 if(t>0.&&t<ft){
   vec3 pos=o+D*t,N=normalize(pos-center);float F=fresnel(-dot(D,N),1.,IOR);
   vec3 tr=refract(D,N,1./IOR);
   vec3 refl=air(pos+reflect(D,N)*.0001,reflect(D,N));
   return F*refl+(1.-F)*inside(pos+tr*.0001,tr,center,uCap.z);
 }
 return air(o,D);
}
void main(){
 vec3 c=(sampleRay(gl_FragCoord.xy+vec2(-.25,-.25))+sampleRay(gl_FragCoord.xy+vec2(.25,.25)))*.5;
 c=c/(1.+c);color=vec4(pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
}`;
function shader(type,code){const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vert));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
const uRect=gl.getUniformLocation(p,'uRect'),uCap=gl.getUniformLocation(p,'uCap'),uStart=gl.getUniformLocation(p,'uStart');gl.uniform1f(uStart,data.frames[0].rows[0].a);
let rects=[];
function resize(){const box=stage.getBoundingClientRect(),DPR=devicePixelRatio;canvas.width=Math.round(box.width*DPR);canvas.height=Math.round(box.height*DPR);rects=wins.map(w=>{const b=w.getBoundingClientRect();return [Math.round((b.left-box.left)*DPR),Math.round((box.bottom-b.bottom)*DPR),Math.round(b.width*DPR),Math.round(b.height*DPR)]});}
window.addEventListener('resize',resize);resize();
let playing=!capture,frame=0,last=performance.now(),elapsed=0;
window.drawFrame=i=>{
 frame=Math.max(0,Math.min(192,i|0));const f=data.frames[frame];gl.useProgram(p);gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);
 const uniforms=[];
 for(let j=0;j<2;j++){
  const r=f.rows[j],rect=rects[j];gl.viewport(...rect);gl.scissor(...rect);gl.uniform4f(uRect,...rect);gl.uniform3f(uCap,r.a,r.h,r.R);gl.drawArrays(gl.TRIANGLES,0,3);
  uniforms.push([...gl.getUniform(p,uCap)]);
  document.getElementById('r'+j).textContent=r.a.toFixed(3)+' mm';document.getElementById('a'+j).textContent=r.theta.toFixed(1)+'°';
  document.getElementById('s'+j).textContent=j===0?(f.t<3.6?'SPREADING':f.t<4.4?'HOLD':f.t>=7.5?'RETURNED':'RETRACTING'):r.state;
 }
 gl.disable(gl.SCISSOR_TEST);
 document.getElementById('phase').textContent=f.t<3.6?'ADDING LIQUID':f.t<4.4?'HOLD VOLUME':f.t>=7.5?'SAME VOLUME':'WITHDRAWING LIQUID';
 document.getElementById('v').textContent=f.volume.toFixed(3)+' µL';document.getElementById('time').textContent=f.t.toFixed(2)+' s';
 document.getElementById('meter').style.width=100*f.volume/.36+'%';
 return {frame,uniforms,draws:2,gl:gl.getError(),rects,w:canvas.width,h:canvas.height};
};
window.info=()=>({frame,playing,overflow:document.documentElement.scrollWidth>innerWidth});
document.getElementById('play').onclick=()=>{if(frame===192){elapsed=0;frame=0}playing=!playing;last=performance.now();document.getElementById('play').textContent=playing?'Pause':'Play'};
function loop(now){if(playing){elapsed+=(now-last)/1000;window.drawFrame(Math.floor(elapsed*24));if(frame===192){playing=false;document.getElementById('play').textContent='Replay'}}last=now;requestAnimationFrame(loop)}
window.drawFrame(0);resize();window.drawFrame(0);if(!capture)requestAnimationFrame(loop);window.ready=true;

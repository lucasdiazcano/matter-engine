import * as THREE from './node_modules/three/build/three.module.js';
const manifest=await(await fetch('data/manifest.json')).json(), N=manifest.grid;
const probes=await(await fetch('tracers.json')).json();
const canvas=document.querySelector('canvas');
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
const scene=new THREE.Scene(),camera=new THREE.Camera();
const data=new Uint8Array(N*N*N*2),tex=new THREE.Data3DTexture(data,N,N,N);
tex.format=THREE.RGFormat;tex.type=THREE.UnsignedByteType;tex.minFilter=tex.magFilter=THREE.LinearFilter;tex.unpackAlignment=1;tex.needsUpdate=true;
const dir=new THREE.Vector3(.07,1,.14).normalize();
const U={field:{value:tex},aspect:{value:1},zoom:{value:2.35},centerZ:{value:-manifest.tau/2},right:{value:new THREE.Vector3()},up:{value:new THREE.Vector3()},dir:{value:dir},control:{value:0},cut:{value:0},debug:{value:0},tau:{value:0},tracers:{value:Array.from({length:8},()=>new THREE.Vector3())}};
const mat=new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,uniforms:U,vertexShader:`precision highp float;in vec3 position;out vec2 uv;void main(){uv=position.xy;gl_Position=vec4(position,1.);}`,
fragmentShader:`
precision highp float;precision highp sampler3D;in vec2 uv;out vec4 outColor;
uniform sampler3D field;uniform float aspect,zoom,centerZ,control,cut,tau,debug;uniform vec3 tracers[8];
uniform vec3 right,up,dir;
const float NOUT=1.29,NIN=1.48;
vec2 dye(vec3 p){return texture(field,p*.5+.5).rg;}
vec3 background(vec2 s,float z){
  float heat=control>.5?.5:smoothstep(-3.,3.,z);
  vec3 bg=mix(vec3(.0012,.004,.009),vec3(.009,.0038,.0023),heat);
  float vig=exp(-dot(s,s)*.105);
  float fineLine=(1.-smoothstep(.012,.035,abs(fract(s.x*.64+.5)-.5)));
  float thinLine=(1.-smoothstep(.007,.020,abs(fract(s.y*.64+.5)-.5)));
  return bg*(.58+.8*vig)+vec3(.026,.036,.045)*(fineLine+thinLine*.55)*.13;
}
float fresnel(float c,float ni,float nt){
  float sin2=pow(ni/nt,2.)*max(0.,1.-c*c);
  if(sin2>=1.)return 1.;
  float ct=sqrt(1.-sin2),rs=(ni*c-nt*ct)/(ni*c+nt*ct),rp=(nt*c-ni*ct)/(nt*c+ni*ct);
  return .5*(rs*rs+rp*rp);
}
float boxBeam(vec3 d,vec3 axis,vec3 side,float width,float height){
  vec3 v=normalize(cross(axis,side));
  float f=dot(d,axis);if(f<=0.)return 0.;
  vec2 q=vec2(abs(dot(d,side)/f),abs(dot(d,v)/f));
  return (1.-smoothstep(width*.68,width,q.x))*(1.-smoothstep(height*.68,height,q.y));
}
vec3 env(vec3 d){
  vec3 a=normalize(vec3(-.65,-.8,.62)),b=normalize(vec3(.83,-.64,-.13));
  vec3 sa=normalize(cross(a,vec3(0.,0.,1.))),sb=normalize(cross(b,vec3(0.,0.,1.)));
  return vec3(.024,.042,.064)+vec3(19.,23.,26.)*boxBeam(d,a,sa,.28,.50)
   +vec3(21.,15.,8.)*boxBeam(d,b,sb,.20,.43)
   +vec3(.40,.50,.65)*pow(max(0.,dot(d,normalize(vec3(0.,1.,.23)))),6.);
}

vec3 flow(vec3 p){return 1.5*vec3(p.x*p.z,p.y*p.z,1.-2.*(p.x*p.x+p.y*p.y)-p.z*p.z);}
vec3 traceBack(vec3 p){
 float h=-tau/128.;
 for(int i=0;i<128;i++){
   vec3 a=flow(p),b=flow(p+.5*h*a),c=flow(p+.5*h*b),d=flow(p+h*c);
   p+=h*(a+2.*b+2.*c+d)/6.;
 }
 return p;
}
float sq(float x){return x*x;}
vec2 materialDyeMeridian(vec3 p){
 float rho=length(p.xy),r2=dot(p,p),az=p.x<0.?3.141592653589793:0.;
 float taper=smoothstep(0.,.13,1.-r2);
 float zb=-.46-.10*p.x+.055*sin(7.*p.x+3.*p.y)+.021*sin(13.*p.y-8.*p.x);
 float blue=exp(-sq((p.z-zb)/.084)-sq((rho-.24)/.31))*(.58+.23*cos(13.*p.x+4.*p.y)+.16*cos(8.*p.y-3.*p.x));
 float zg=.34-.12*p.y+.065*sin(3.*az)+.031*sin(9.*az+4.*rho);
 float rg=.57+.045*cos(5.*az);
 float gold=exp(-sq((p.z-zg)/.078)-sq((rho-rg)/.135))*(.75+.22*cos(7.*az+8.*rho));
 return vec2(blue,gold)*taper;
}

void main(){
  vec2 scr=uv*vec2(aspect,1.)*zoom;vec3 origin=right*scr.x+up*scr.y-dir*10.;
  vec3 center=vec3(0.,0.,centerZ),o=origin-center;
  float h=dot(o,dir),disc=h*h-dot(o,o)+1.;
  vec3 bg=background(scr,dot(right*scr.x+up*scr.y,vec3(0.,0.,1.)));
  vec3 col=bg;
  if(cut>.5){
    vec3 q=right*scr.x+up*scr.y;
    float r2=dot(q,q);
    if(debug>.5){vec2 c=r2<1.?materialDyeMeridian(traceBack(q)):vec2(0.);outColor=vec4(c,0.,1.);return;}
    if(r2<1.){
      vec2 c=materialDyeMeridian(traceBack(q));
      col=vec3(.008,.014,.023)+c.x*vec3(.04,.88,1.5)+c.y*vec3(1.38,.68,.075);
      // Contours are the actual streamfunction; dots follow integrated paths.
      float psi=.75*(q.x*q.x+q.y*q.y)*(1.-r2);
      float d=abs(fract(psi/.021+.5)-.5);
      float contour=(1.-smoothstep(.025,.07+fwidth(psi/.021),d))*smoothstep(.02,.06,abs(q.x))*smoothstep(.015,.04,1.-r2);
      col+=vec3(.26,.38,.46)*contour*.27;
      float edge=1.-smoothstep(.002,.010,abs(1.-sqrt(r2)));
      col+=vec3(.12,.28,.39)*edge;
      for(int j=0;j<8;j++){
        float dd=length(q-tracers[j]);col+=vec3(.42,.68,.86)*exp(-dd*dd/.00045);
        col+=vec3(.8,.92,1.)*(1.-smoothstep(.009,.017,dd));
      }
    }
    col=col/(1.+.24*col);outColor=vec4(pow(max(col,0.),vec3(1./2.2)),1.);return;
  }
  if(disc>0.){
    vec3 p=o+dir*(-h-sqrt(disc)),n=normalize(p);
    float F=fresnel(max(0.,-dot(n,dir)),NOUT,NIN);
    vec3 rd=refract(dir,n,NOUT/NIN);
    float chord=max(0.,-2.*dot(p,rd)),step=chord/192.;
    vec3 T=vec3(1.),L=vec3(0.);
    const vec3 lk=vec3(-.386,-.648,.656);
    float jitter=.12+.76*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    for(int i=0;i<192;i++){
      vec3 q=p+rd*((float(i)+jitter)*step);
      vec2 c=dye(q);
      // Wavelength-dependent decorative dye absorption, not measured spectra.
      vec3 ext=vec3(.014,.012,.010)+c.x*vec3(7.3,1.0,.38)+c.y*vec3(.35,1.9,7.0);
      // Directional first-order scattering approximate; local coherent variation.
      vec2 sh=dye(q+lk*.045);
      float lit=.74+2.5*clamp((c.x+c.y-sh.x-sh.y),-.22,.30);
      if(c.x+c.y>.022){
        vec2 shade=vec2(0.);
        for(int j=1;j<=3;j++){vec3 ql=q+lk*(.10*float(j));if(dot(ql,ql)<1.)shade+=dye(ql);}
        lit*=exp(-.29*(shade.x+shade.y));
      }
      vec3 scat=(c.x*vec3(.025,1.30,2.0)+c.y*vec3(2.32,.85,.045))*lit;
      vec3 tr=exp(-ext*step);
      L+=T*scat*(1.-tr)/max(ext,vec3(.02));
      T*=tr;
    }
    vec3 exitP=normalize(p+rd*chord);
    float backF=fresnel(max(dot(rd,exitP),0.),NIN,NOUT);
    vec3 outDir=refract(rd,-exitP,NIN/NOUT);
    if(dot(outDir,outDir)<.001)outDir=reflect(rd,-exitP);
    // Refract the same actual procedural background plane, instead of filling
    // the sphere with an unrelated grey color.
    vec3 pe=center+exitP;
    float hit=(3.6-dot(pe,dir))/max(dot(outDir,dir),.12);
    vec3 plane=pe+outDir*hit;
    vec2 uvBack=vec2(dot(plane,right),dot(plane,up));
    vec3 through=background(uvBack,dot(plane,vec3(0.,0.,1.)))+vec3(.008,.012,.018);
    col=F*env(reflect(dir,n))+(1.-F)*(L+T*through*(1.-backF));

  }
  col=col/(1.+.24*col);outColor=vec4(pow(max(col,0.),vec3(1./2.2)),1.);
}`});
scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat));
let cutaway=false,index=0,paused=new URLSearchParams(location.search).has('capture'),zero=false,pending=false,loadId=0;
if(paused)document.documentElement.classList.add('capture');
function project(p){let v=new THREE.Vector3(...p);return[innerWidth*(.5+.5*v.dot(U.right.value)/(U.zoom.value*U.aspect.value)),innerHeight*(.5-.5*v.dot(U.up.value)/U.zoom.value)]}
function labels(){
 const svg=document.querySelector('svg');svg.setAttribute('viewBox',`0 0 ${innerWidth} ${innerHeight}`);
 let vertical=innerWidth<innerHeight;
 if(cutaway){svg.innerHTML="";return;}
 // Show the gradient with a guide behind the drop's route, avoiding the material.
 let start=project(vertical?[-1.35,0,-1.85]:[1.20,0,-2.10]),end=project(vertical?[-1.35,0,1.85]:[1.20,0,2.10]);
 let a=vertical?[start[0]+14,start[1]+15]:[start[0]-12,start[1]+20],b=vertical?[end[0]+14,end[1]-7]:[end[0]+12,end[1]+20];
 svg.innerHTML=zero?'':`<defs><linearGradient id="temp" x1="${vertical?'0%':'0%'}" y1="${vertical?'100%':'0%'}" x2="${vertical?'0%':'100%'}" y2="0%"><stop stop-color="#6abbe5"/><stop offset="1" stop-color="#eab271"/></linearGradient><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#eab271"/></marker></defs><path d="M${start.join(' ')} L${end.join(' ')}" stroke="#99bdce" stroke-width="1.6" opacity=".75" marker-end="url(#ar)"/><text x="${a[0]}" y="${a[1]}" fill="#94cce7" text-anchor="${vertical?'start':'end'}">Cool</text><text x="${b[0]}" y="${b[1]}" fill="#eab271">Warm</text>`;
}
function resize(){
 renderer.setSize(innerWidth,innerHeight);U.aspect.value=innerWidth/innerHeight;
 let vertical=innerWidth<innerHeight;
 if(vertical){U.right.value.set(1,0,0);U.right.value.addScaledVector(dir,-U.right.value.dot(dir)).normalize();U.up.value.crossVectors(U.right.value,dir).normalize()}
 else{U.right.value.set(0,0,1);U.right.value.addScaledVector(dir,-U.right.value.dot(dir)).normalize();U.up.value.crossVectors(U.right.value,dir).normalize()}
 if(cutaway){U.right.value.set(vertical?1:0,0,vertical?0:1);U.up.value.set(vertical?0:-1,0,vertical?1:0);U.zoom.value=vertical?2.35:1.83}
 else U.zoom.value=vertical?3.75:1.93;labels();renderer.render(scene,camera)
}
addEventListener('resize',resize);
async function frame(i,control=zero,cutMode=false){
 let id=++loadId;i=Math.min(120,Math.max(0,Math.round(i)));
 const changedCut=cutaway!==!!cutMode;cutaway=!!cutMode;U.cut.value=+cutaway;U.tau.value=control?0:manifest.tau*i/120;
 for(let k=0;k<8;k++)U.tracers.value[k].fromArray(probes.positions[control?0:i][k]);
 document.querySelector('h1').textContent=cutaway?'Inside the moving drop.':'Heat moves a droplet.';
 document.querySelector('.sub').textContent=cutaway?'Cross-section replay · actual tracer motion and streamlines':'A surface-tension gradient drives internal circulation';
 document.querySelector('#model-detail').textContent=cutaway?'YGB model · 1 mm drop · analytical cross-section · white flow probes':'Young–Goldstein–Block · 1 mm drop · optically prefiltered display';
 let j=control?0:i;
 if(!cutaway){const source=new URLSearchParams(location.search).has("raw")?"data":"filtered";const raw=await(await fetch(`${source}/${String(j).padStart(3,'0')}.bin`)).arrayBuffer();if(id!==loadId)return;
  if(raw.byteLength!==data.byteLength)throw Error("invalid volume size");
  data.set(new Uint8Array(raw));tex.needsUpdate=true;}
 index=i;zero=control;U.control.value=+zero;U.centerZ.value=-manifest.tau/2+(zero?0:manifest.tau*i/120);
 let distance=zero?0:manifest.translation_m*i/120*1000,time=manifest.physical_seconds*i/120;
 document.querySelector('#seek').value=i;document.querySelector('#timer').textContent=`${distance.toFixed(2)} mm · ${time.toFixed(1)} s`;
 document.querySelector('#zero').textContent=zero?'Gradient on':'Gradient off';document.querySelector('#cut').textContent=cutaway?'Optical view':'Cross-section';if(changedCut)resize();else{labels();renderer.render(scene,camera)}return renderer.info.render;
}
window.diagnosticSlice=(j,n=256)=>{
 const pr=renderer.getPixelRatio();renderer.setPixelRatio(1);renderer.setSize(n,n,false);
 U.aspect.value=1;U.zoom.value=1;U.right.value.set(1,0,0);U.up.value.set(0,0,1);U.cut.value=1;U.debug.value=1;U.tau.value=j*manifest.tau/120;
 renderer.render(scene,camera);
 const gl=renderer.getContext(),a=new Uint8Array(n*n*4);gl.readPixels(0,0,n,n,gl.RGBA,gl.UNSIGNED_BYTE,a);
 U.debug.value=0;U.cut.value=+cutaway;U.tau.value=index*manifest.tau/120;renderer.setPixelRatio(pr);resize();return Array.from(a)
};
window.renderFrame=frame;window.stats=()=>({index,paused,zero,cutaway,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,gl:renderer.getContext().getError()});
document.querySelector('#toggle').onclick=()=>{paused=!paused;document.querySelector('#toggle').textContent=paused?'Play':'Pause'};
document.querySelector('#seek').oninput=e=>{paused=true;document.querySelector('#toggle').textContent='Play';frame(+e.target.value,zero,cutaway)};
document.querySelector('#zero').onclick=()=>frame(index,!zero,cutaway);
document.querySelector('#cut').onclick=()=>frame(index,zero,!cutaway);
resize();await frame(0);window.ready=true;
setInterval(async()=>{if(!paused&&!pending){pending=true;await frame((index+1)%121,zero,cutaway);pending=false}},1000/24);

const canvas=document.querySelector('canvas'),err=document.querySelector('#error');
const force=document.querySelector('#force'),axis=document.querySelector('#axis');
const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
if(!gl)throw Error('WebGL2 required');
const vert=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;
const frag=`#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uForce,uAxis;
uniform sampler2D uStress,uSpectrum;
uniform int uSize,uLutSize;
out vec4 fragColor;
vec3 toSRGB(vec3 v){return mix(12.92*v,1.055*pow(max(v,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),v));}
vec3 spectrum(float op){float q=clamp(op,0.,1.)*float(uLutSize-1);int i=min(int(floor(q)),uLutSize-2);return mix(texelFetch(uSpectrum,ivec2(i,0),0).rgb,texelFetch(uSpectrum,ivec2(i+1,0),0).rgb,q-float(i));}
vec2 deviator(vec2 p){
 vec2 g=(vec2(p.x,-p.y)*.5+.5)*float(uSize)-.5;ivec2 i=ivec2(floor(g));vec2 f=fract(g);
 ivec2 a=clamp(i,ivec2(0),ivec2(uSize-1)),b=clamp(i+ivec2(1,0),ivec2(0),ivec2(uSize-1)),c=clamp(i+ivec2(0,1),ivec2(0),ivec2(uSize-1)),d=clamp(i+ivec2(1),ivec2(0),ivec2(uSize-1));
 return mix(mix(texelFetch(uStress,a,0).rg,texelFetch(uStress,b,0).rg,f.x),mix(texelFetch(uStress,c,0).rg,texelFetch(uStress,d,0).rg,f.x),f.y);
}
void main(){
 vec2 st=gl_FragCoord.xy/uResolution;
 bool stacked=uResolution.x<uResolution.y;
 float radius=stacked?min(uResolution.x*.44,uResolution.y*.21):min(uResolution.x*.228,uResolution.y*.44);
 vec2 center=stacked?vec2(.5,st.y>.5?.75:.25)*uResolution:vec2(st.x<.5?.25:.75,.5)*uResolution;
 bool circular=stacked?st.y<.5:st.x>.5;
 vec2 p=(gl_FragCoord.xy-center)/radius;float r=length(p);
 vec3 c=vec3(.003,.005,.009)+.006*max(0.,1.-length(st-.5));
 if(r<.985){
   vec2 v=deviator(p);
   float order=length(v),theta=order>1e-7?.5*atan(v.y,v.x):0.;
   c=.9*spectrum(order*uForce);
   // Pass linear axis only for the crossed plane polarizer.
   if(!circular){float a=sin(2.*(theta-uAxis));c*=a*a;}
   c+=.0025;
 }
 float ring=exp(-pow((r-.993)/.009,2.))*.24+exp(-pow((r-1.011)/.006,2.))*.05;
 c+=ring*(.48+.52*clamp(-p.y*.58-p.x*.34+.25,0.,1.))*vec3(.73,.86,1.);
 // Steel clamp decorative frame: actual stress force represented by uniform.
 if(abs(p.x)<.37&&abs(abs(p.y)-1.07)<.052){float z=sin(3.14159*(abs(abs(p.y)-1.07)/.104+.5));c=vec3(.055,.074,.105)+.04*z;}
 fragColor=vec4(toSRGB(clamp(c,0.,1.)),1.);
}`;
function compile(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vert));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,frag));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
function tex(unit,width,height,internal,format,data){gl.activeTexture(gl.TEXTURE0+unit);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,internal,width,height,0,format,gl.FLOAT,data);return t}
const meta=await fetch('generated/meta.json').then(r=>{if(!r.ok)throw Error('Run python pack.py first');return r.json()});
const [stress,spectrum]=await Promise.all(['stress.bin','spectral.bin'].map(n=>fetch('generated/'+n).then(r=>{if(!r.ok)throw Error('missing '+n);return r.arrayBuffer()}).then(b=>new Float32Array(b))));
const a=tex(0,meta.size,meta.size,gl.RG32F,gl.RG,stress),b=tex(1,meta.lutSize,1,gl.RGBA32F,gl.RGBA,spectrum);
gl.useProgram(program);const ul=Object.fromEntries(['uResolution','uForce','uAxis','uSize','uLutSize','uStress','uSpectrum'].map(n=>[n,gl.getUniformLocation(program,n)]));
gl.uniform1i(ul.uStress,0);gl.uniform1i(ul.uSpectrum,1);gl.uniform1i(ul.uSize,meta.size);gl.uniform1i(ul.uLutSize,meta.lutSize);
let auto=false,start=0;
function draw(load=Number(force.value),ang=Number(axis.value)){
 const d=Math.min(1.5,devicePixelRatio||1),w=Math.max(1,Math.round(canvas.clientWidth*d)),h=Math.max(1,Math.round(canvas.clientHeight*d));
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 gl.viewport(0,0,w,h);gl.uniform2f(ul.uResolution,w,h);gl.uniform1f(ul.uForce,load/meta.force);gl.uniform1f(ul.uAxis,ang*Math.PI/180);gl.drawArrays(gl.TRIANGLES,0,3);
 force.value=String(Math.round(load));axis.value=String(Math.round(ang));
 document.querySelector('#val').value=Math.round(load)+' N';document.querySelector('#ang').value=ang+'°';
 return {width:w,height:h,error:gl.getError(),drawCalls:1,triangles:1}
}
function loop(now){if(!auto)return;let q=(1-Math.cos((now-start)*.001*Math.PI/3))/2;force.value=String(Math.round(q*meta.force));draw();requestAnimationFrame(loop)}
document.querySelector('#auto').onclick=()=>{auto=!auto;document.querySelector('#auto').textContent=auto?'Pause':'Animate load';if(auto){start=performance.now();requestAnimationFrame(loop)}};
force.oninput=()=>{auto=false;document.querySelector('#auto').textContent='Animate load';draw()};axis.oninput=()=>draw();window.addEventListener('resize',()=>draw());
window.renderAt=draw;window.readPixel=(x,y)=>{const v=new Uint8Array(4);gl.readPixels(x,y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,v);return [...v]};
window.photoelasticMeta=meta;
draw();

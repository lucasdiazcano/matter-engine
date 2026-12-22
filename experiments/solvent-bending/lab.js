const data=await(await fetch('data/states.json')).json();
const canvas=document.getElementById('view'), gl=canvas.getContext('webgl2',{antialias:true,alpha:false,preserveDrawingBuffer:true});
if(!gl)throw Error('WebGL2 unavailable');
const L=data.length,W=data.width,N=data.n;
const bg=[.025,.041,.065];
const vs=`#version 300 es
precision highp float;
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;
uniform float uStretch,uK,uHalfX,uHalfY;
uniform vec3 uRight,uUp,uView,uCenter;
out vec3 vP,vN;out float vZ;
// Halved angle is at most pi/2 in the admitted non-self-intersecting
// model. Range-reduced polynomial avoids software GPU native trig
// approximation differences and gives stable exact-zero limits.
float polySinc(float x){float q=x*x;return 1.+q*(-.1666666667+q*(.008333333333+q*(-.0001984126984+q*(.000002755731922+q*(-.00000002505210839+q*.0000000001605904384)))));}
float stableSinc(float a){float x=abs(a);if(x<=1.57079632679)return polySinc(x);float b=3.14159265359-x;return b*polySinc(b)/x;}
float stableCos(float a){float x=abs(a),sgn=1.;if(x>1.57079632679){x=3.14159265359-x;sgn=-1.;}float q=x*x;return sgn*(1.+q*(-.5+q*(.04166666667+q*(-.001388888889+q*(.00002480158730+q*(-.0000002755731922+q*.000000002087675699))))));}
void main(){
 float theta=uK*aP.x,sn=stableSinc(theta),s=theta*sn,c=stableCos(theta);
 float halfTheta=.5*theta,sh=stableSinc(halfTheta);

 vec3 p=vec3(uStretch*aP.x*sn+aP.z*s,aP.y,-uStretch*aP.x*halfTheta*sh*sh+aP.z*c);
 vec3 tangent=vec3(c,0.,-s),normal=vec3(s,0.,c);
 vP=p;vZ=aP.z;vN=normalize(aN.x*tangent+vec3(0.,aN.y,0.)+aN.z*normal);
 vec3 q=p-uCenter;gl_Position=vec4(dot(q,uRight)/uHalfX,dot(q,uUp)/uHalfY,-dot(q,uView)/100.,1.);
}
`;
const fs=`#version 300 es
precision highp float;
uniform float uStretch,uK,uLength,uWidth,uConc[130];
uniform vec3 uView;
uniform int uStyle,uRounded;
in vec3 vP,vN;in float vZ;
out vec4 outColor;
const float IOR=1.34;
const float FILLET=.14;
float cAt(float z){
 float u=clamp(z+.5,0.,1.)*128.-.5;
 if(u<0.)return mix(uConc[0],uConc[1],clamp((u+.5)*2.,0.,1.));
 if(u>=127.)return mix(uConc[128],uConc[129],clamp((u-127.)*2.,0.,1.));
 int i=int(floor(u));return mix(uConc[i+1],uConc[i+2],fract(u));
}
vec3 coeff(float c){return mix(vec3(.035,.065,.10),vec3(1.85,.26,.055),c);}
float fresnel(float c,float n1,float n2){
 c=clamp(c,0.,1.);float s2=(n1/n2)*(n1/n2)*(1.-c*c);if(s2>=1.)return 1.;
 float ct=sqrt(max(0.,1.-s2));float rs=(n1*c-n2*ct)/max(1e-6,n1*c+n2*ct);
 float rp=(n2*c-n1*ct)/max(1e-6,n2*c+n1*ct);return .5*(rs*rs+rp*rp);
}
vec3 env(vec3 d){
 d=normalize(d);
 vec3 e=mix(vec3(.12,.16,.21),vec3(.72,.83,.94),smoothstep(-.36,.92,d.z));
 // Analytic studio softboxes; distinct cool fill and amber rim.
 vec3 k=normalize(vec3(-.65,-.45,.93));vec3 f=normalize(vec3(.7,.25,.64));vec3 r=normalize(vec3(.1,.85,.55));
 e+=vec3(4.3,4.,3.5)*pow(max(0.,dot(d,k)),32.)+vec3(.7,1.35,2.3)*pow(max(0.,dot(d,f)),18.)
   +vec3(2.1,1.6,.9)*pow(max(0.,dot(d,r)),24.);
 e+=vec3(.24,.32,.41)*exp(-pow((d.z+.05)*7.,2.));
 return e;
}
vec3 stage(vec3 p,vec3 d){
 if(d.z<-.035){
   float t=(-9.-p.z)/d.z;
   if(t>0.){
     vec2 q=p.xy+d.xy*t;
     float cold=exp(-dot((q-vec2(-6.,-2.))/vec2(13.,10.),(q-vec2(-6.,-2.))/vec2(13.,10.)));
     float warm=exp(-dot((q-vec2(7.,2.))/vec2(9.,8.),(q-vec2(7.,2.))/vec2(9.,8.)));
     float bands=.80+.20*cos(q.x*.65+q.y*.20);
     return vec3(.014,.025,.050)+vec3(.12,.31,.46)*cold*bands+vec3(.49,.20,.063)*warm;
   }
 }
 return env(d);
}
float matZ(vec3 p){
 if(abs(uK)<.000001)return p.z;
 float R=uStretch/uK;vec2 q=vec2(p.x,p.z+R);
 // Stable equivalent of sign(R)*(length(q)-abs(R)).
 return sign(R)*(p.x*p.x+p.z*p.z+2.*R*p.z)/(length(q)+abs(R));
}
bool inside(vec3 p){
 if(abs(p.y)>uWidth*.5+.004)return false;
 if(abs(uK)<.000001)return abs(p.x)<=uStretch*uLength*.5+.004&&abs(p.z)<=.504;
 float R=uStretch/uK;float th=atan(sign(R)*p.x,sign(R)*(p.z+R));
 return abs(matZ(p))<=.504&&abs(th)<=abs(uK)*uLength*.5+.0005;
}
void candidate(vec3 p,vec3 d,float t,vec3 n,inout float best,inout vec3 norm){
 if(t>.0001&&t<best&&inside(p+t*d)){best=t;norm=n;}
}
void plane(vec3 p,vec3 d,vec3 origin,vec3 n,inout float best,inout vec3 norm){
 float den=dot(d,n);if(den>1e-7)candidate(p,d,dot(origin-p,n)/den,n,best,norm);
}
void cylinder(vec3 p,vec3 d,float z,inout float best,inout vec3 norm){
 float R=uStretch/uK,A=dot(d.xz,d.xz);if(A<1e-8)return;
 float B=dot(p.xz,d.xz)+R*d.z;
 float C=dot(p.xz,p.xz)+2.*R*(p.z-z)-z*z;
 float disc=B*B-A*C;if(disc<0.)return;
 float root=sqrt(disc);float q=-B-(B>=0.?root:-root);
 float t0=q/A,t1=abs(q)>1e-12?C/q:1e20;
 vec3 a=p+t0*d,b=p+t1*d;
 vec3 na=normalize(vec3(a.x,0.,a.z+R))*sign(R)*sign(z);
 vec3 nb=normalize(vec3(b.x,0.,b.z+R))*sign(R)*sign(z);
 if(dot(d,na)>0.)candidate(p,d,t0,na,best,norm);
 if(dot(d,nb)>0.)candidate(p,d,t1,nb,best,norm);
}
bool exitSharp(vec3 p,vec3 d,out float t,out vec3 n){
 t=1e20;n=vec3(0.);
 plane(p,d,vec3(0.,uWidth*.5,0.),vec3(0.,1.,0.),t,n);
 plane(p,d,vec3(0.,-uWidth*.5,0.),vec3(0.,-1.,0.),t,n);
 if(abs(uK)<.000001){
   plane(p,d,vec3(uStretch*uLength*.5,0.,0.),vec3(1.,0.,0.),t,n);
   plane(p,d,vec3(-uStretch*uLength*.5,0.,0.),vec3(-1.,0.,0.),t,n);
   plane(p,d,vec3(0.,0.,.5),vec3(0.,0.,1.),t,n);
   plane(p,d,vec3(0.,0.,-.5),vec3(0.,0.,-1.),t,n);
 }else{
   cylinder(p,d,-.5,t,n);cylinder(p,d,.5,t,n);
   for(int i=0;i<2;i++){
     float side=i==0?-1.:1.,theta=side*uK*uLength*.5;
     vec3 center=vec3(uStretch*sin(theta)/uK,0.,-2.*uStretch*sin(theta*.5)*sin(theta*.5)/uK);
     vec3 normal=side*vec3(cos(theta),0.,-sin(theta));plane(p,d,center,normal,t,n);
   }
 }
 return t<1e19;
}
float matS(vec3 p){
 if(abs(uK)<.000001)return p.x/uStretch;
 float R=uStretch/uK;return atan(sign(R)*p.x,sign(R)*(p.z+R))/uK;
}
float roundDistance(vec3 p){
 vec2 q=abs(vec2(p.y,matZ(p)))-vec2(uWidth*.5-FILLET,.5-FILLET);
 float crossD=length(max(q,0.))+min(max(q.x,q.y),0.)-FILLET;
 return max(crossD,abs(matS(p))-uLength*.5);
}
vec3 roundedNormal(vec3 p){
 float z=matZ(p),s=matS(p),theta=uK*s;
 vec2 yz=vec2(p.y,z),q=abs(yz)-vec2(uWidth*.5-FILLET,.5-FILLET);
 float crossD=length(max(q,0.))+min(max(q.x,q.y),0.)-FILLET;
 vec3 t=vec3(cos(theta),0.,-sin(theta)),n=vec3(sin(theta),0.,cos(theta));
 if(abs(s)-uLength*.5>crossD)return t*sign(s);
 vec2 v=max(q,0.);if(dot(v,v)<1e-12)v=q.x>q.y?vec2(1.,0.):vec2(0.,1.);
 v=normalize(v)*sign(yz);return normalize(vec3(0.,v.x,0.)+n*v.y);
}
bool exitRounded(vec3 p,vec3 d,out float t,out vec3 n){
 float upper;vec3 flatN;
 if(!exitSharp(p,d,upper,flatN)){t=0.;n=vec3(0.);return false;}
 vec3 end=p+upper*d;
 // Exact flat core shortcut: either y remains in the non-fillet central
 // span, or the extrema of reference thickness along the chord do.
 float za=matZ(p),zb=matZ(end),zmin=min(za,zb),zmax=max(za,zb);
 if(abs(uK)>=.000001){
   float R=uStretch/uK,A=dot(d.xz,d.xz);
   if(A>1e-10){float q=clamp(-(dot(p.xz,d.xz)+R*d.z)/A,0.,upper);
     float zm=matZ(p+q*d);zmin=min(zmin,zm);zmax=max(zmax,zm);}
 }
 if((max(abs(p.y),abs(end.y))<=uWidth*.5-FILLET-.0008)||
    (zmax<=.5-FILLET-.0008&&zmin>=-.5+FILLET+.0008)){
   t=upper;n=flatN;return true;
 }
 t=0.;float f=roundDistance(p);n=vec3(0.);
 if(f>.004)return false;
 float factor=.85*min(1.,uStretch-abs(uK)*.5);
 for(int j=0;j<96;j++){
   float next=min(upper,t+max(.003,-f*factor));float v=roundDistance(p+next*d);
   if(v>=0.){
     float a=t,b=next;
     for(int k=0;k<7;k++){float m=(a+b)*.5;if(roundDistance(p+m*d)>0.)b=m;else a=m;}
     t=(a+b)*.5;n=roundedNormal(p+t*d);return true;
   }
   t=next;f=v;
   if(t>=upper-1e-5){if(abs(v)<.005){n=roundedNormal(p+t*d);return true;}return false;}
 }
 return false;
}
bool exitRay(vec3 p,vec3 d,out float t,out vec3 n){
 return uRounded==1?exitRounded(p,d,t,n):exitSharp(p,d,t,n);
}
vec3 absorption(vec3 q,vec3 d,float chord){
 // Four-point Gauss-Legendre quadrature along actual refracted chord.
 vec3 sigma=.17392742*(coeff(cAt(matZ(q+d*chord*.06943184)))+coeff(cAt(matZ(q+d*chord*.93056816))))
        +.32607258*(coeff(cAt(matZ(q+d*chord*.33000948)))+coeff(cAt(matZ(q+d*chord*.66999052))));
 return sigma*chord;
}
void main(){
 vec3 V=normalize(uView),N=normalize(vN);if(dot(N,V)<0.)N=-N;
 float nv=max(.00001,dot(N,V)),c=cAt(vZ);
 vec3 R=reflect(-V,N);vec3 color;
 if(uStyle==1||(uStyle==4&&vP.y<0.&&N.y<-.55)){
   vec3 ink=mix(vec3(.58,.25,.064),vec3(.018,.46,.66),c);
   float lit=.22+.70*max(0.,dot(N,normalize(vec3(-.6,-.4,1.))))+.22*max(0.,dot(N,normalize(vec3(.7,.4,.8))));
   color=ink*lit+fresnel(nv,1.,IOR)*stage(vP,R)*.35;
 }else{
   float F=fresnel(nv,1.,IOR);vec3 insideDir=refract(-V,N,1./IOR),q=vP+insideDir*.001,exitN;float chord;
   bool valid=exitRay(q,insideDir,chord,exitN);bool tir=false;
   if(uStyle==3){
      if(!valid){outColor=vec4(1.,0.,1.,1.);return;}
      uint value=uint(round(clamp(chord/32.,0.,1.)*16777214.));
      outColor=vec4(vec3(float((value>>16u)&255u),float((value>>8u)&255u),float(value&255u))/255.,1.);return;
   }
   if(uStyle==2){outColor=vec4(!valid?vec3(1.,0.,1.):fresnel(max(0.,dot(insideDir,exitN)),IOR,1.)>.99999?vec3(1.,.7,0.):vec3(0.,1.,0.),1.);return;}
   if(!valid)color=stage(vP,R)*F+vec3(.045,.065,.085);
   else{
     vec3 optical=vec3(0.),transmitted=vec3(0.);float throughput=1.;
     // Account for several internal reflected paths, rather than treating
     // the first total internal reflection as an opaque black wall.
     for(int bounce=0;bounce<4;bounce++){
       optical+=absorption(q,insideDir,chord);
       vec3 hit=q+insideDir*chord,outgoing=refract(insideDir,-exitN,IOR);
       float Fout=fresnel(max(0.,dot(insideDir,exitN)),IOR,1.);
       if(dot(outgoing,outgoing)>1e-8)transmitted+=throughput*(1.-Fout)*exp(-optical)*stage(hit,outgoing);
       else tir=true;
       throughput*=Fout;
       if(throughput<.015)break;
       insideDir=reflect(insideDir,exitN);q=hit+insideDir*.0015;
       if(!exitRay(q,insideDir,chord,exitN))break;
     }
     // Small declared diffuse polymer scattering proxy, not a solved volume scattering model.
     vec3 tint=mix(vec3(.13,.15,.16),vec3(.025,.18,.21),c);
     color=F*stage(vP,R)+(1.-F)*transmitted+.10*tint*(.4+.6*max(0.,N.z));
   }
   if(uStyle==2){outColor=vec4(!valid?vec3(1.,0.,1.):tir?vec3(1.,.7,0.):vec3(0.,1.,0.),1.);return;}
 }
 color=color/(1.+color);outColor=vec4(pow(max(vec3(0.),color),vec3(1./2.2)),1.);
}
`;
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
const vertices=[],indices=[];
function face(nu,nv,fn,normal){
 const start=vertices.length/6;
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)vertices.push(...fn(i/nu,j/nv),...normal);
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=start+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;indices.push(a,b,c,b,d,c);}
}
const s=u=>(u-.5)*L,y=v=>(v-.5)*W,z=v=>v-.5;
for(const sign of [-1,1]){
 face(192,16,(u,v)=>[s(u),y(v),sign*.5],[0,0,sign]);
 face(192,32,(u,v)=>[s(u),sign*W*.5,z(v)],[0,sign,0]);
 face(16,32,(u,v)=>[sign*L*.5,y(u),z(v)],[sign,0,0]);
}
function makeMesh(v,ix){
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);
 const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
 for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);}
 const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.STATIC_DRAW);
 return {vao,count:ix.length,vertices:v.length/6};
}
const sharpMesh=makeMesh(vertices,indices);
const ring=[],rad=.14,wy=W*.5-rad,hz=.5-rad;
function arc(cy,cz,start,end){for(let i=0;i<=12;i++){let a=start+(end-start)*i/12;ring.push([cy+rad*Math.cos(a),cz+rad*Math.sin(a),Math.cos(a),Math.sin(a)]);}}
function edge(a,b,ny,nz,n){for(let i=1;i<n;i++){let t=i/n;ring.push([a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t,ny,nz]);}}
arc(wy,hz,Math.PI/2,0);edge([W*.5,hz],[W*.5,-hz],1,0,24);arc(wy,-hz,0,-Math.PI/2);
edge([wy,-.5],[-wy,-.5],0,-1,24);arc(-wy,-hz,-Math.PI/2,-Math.PI);edge([-W*.5,-hz],[-W*.5,hz],-1,0,24);
arc(-wy,hz,Math.PI,Math.PI/2);edge([-wy,.5],[wy,.5],0,1,24);
const rv=[],ri=[],nr=ring.length;
for(let i=0;i<=192;i++)for(const r of ring)rv.push(s(i/192),r[0],r[1],0,r[2],r[3]);
for(let i=0;i<192;i++)for(let j=0;j<nr;j++){
 const a=i*nr+j,b=i*nr+(j+1)%nr,c=a+nr,d=b+nr;ri.push(a,b,c,b,d,c);
}
for(const sign of [-1,1]){
 const center=rv.length/6;rv.push(sign*L*.5,0,0,sign,0,0);
 for(const r of ring)rv.push(sign*L*.5,r[0],r[1],sign,0,0);
 for(let j=0;j<nr;j++)ri.push(center,center+1+j,center+1+(j+1)%nr);
}
const roundMesh=makeMesh(rv,ri);
// Background plane ray reconstructs the same analytic studio floor sampled
// by the refracted/reflected rays; one separate background draw.
const bvp=`#version 300 es
out vec2 vQ;void main(){vQ=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(vQ,0.,1.);}`;
const bfp=`#version 300 es
precision highp float;in vec2 vQ;out vec4 outColor;uniform vec3 uRight,uUp,uView,uCenter;uniform float uHalfX,uHalfY;
void main(){vec3 p=uCenter+uRight*vQ.x*uHalfX+uUp*vQ.y*uHalfY+uView*40.,d=-uView;float t=(-9.-p.z)/d.z;vec2 q=p.xy+t*d.xy;
 float cold=exp(-dot((q-vec2(-6.,-2.))/vec2(13.,10.),(q-vec2(-6.,-2.))/vec2(13.,10.)));
 float warm=exp(-dot((q-vec2(7.,2.))/vec2(9.,8.),(q-vec2(7.,2.))/vec2(9.,8.)));
 float bands=.80+.20*cos(q.x*.65+q.y*.20);
 vec3 c=vec3(.014,.025,.050)+vec3(.12,.31,.46)*cold*bands+vec3(.49,.20,.063)*warm;
 if(t<0.)c=vec3(.05,.07,.10);
 c=c/(1.+c);outColor=vec4(pow(c,vec3(1./2.2)),1.);
}`;
const bprog=gl.createProgram();gl.attachShader(bprog,shader(gl.VERTEX_SHADER,bvp));gl.attachShader(bprog,shader(gl.FRAGMENT_SHADER,bfp));gl.linkProgram(bprog);if(!gl.getProgramParameter(bprog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(bprog));
const bvao=gl.createVertexArray();
const uniforms={};for(const key of ['uStretch','uK','uHalfX','uHalfY','uRight','uUp','uView','uCenter','uLength','uWidth','uConc[0]','uStyle','uRounded'])uniforms[key]=gl.getUniformLocation(program,key);
const norm=a=>{let n=Math.hypot(...a);return a.map(x=>x/n);};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function draw(opt){
 const {frame=0,mode='one',style='glass',w=900,h=650,view=0,rounded=true}=opt;
 const model=data.cases[mode];if(!model||!Number.isInteger(frame)||frame<0||frame>=data.times.length)throw Error('Invalid model frame');
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 gl.viewport(0,0,w,h);gl.clearColor(...bg,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.disable(gl.CULL_FACE);
 const V=norm(view===1?[.28,-1,.44]:view===2?[.55,-1,.65]:[.15,-1,.42]);
 const right=norm(cross([0,0,1],V)),up=cross(V,right);
 const scale=13.35;
 if(style!=='diagnostic'&&style!=='chord'){
   gl.disable(gl.DEPTH_TEST);gl.useProgram(bprog);gl.bindVertexArray(bvao);
   for(const [key,val] of Object.entries({uRight:right,uUp:up,uView:V,uCenter:[0,0,-2.4]}))gl.uniform3fv(gl.getUniformLocation(bprog,key),val);
   gl.uniform1f(gl.getUniformLocation(bprog,'uHalfX'),scale);gl.uniform1f(gl.getUniformLocation(bprog,'uHalfY'),scale*h/w);
   gl.drawArrays(gl.TRIANGLES,0,3);
 }
 const mesh=rounded?roundMesh:sharpMesh;gl.enable(gl.DEPTH_TEST);gl.useProgram(program);gl.bindVertexArray(mesh.vao);
 gl.uniform1i(uniforms.uRounded,rounded?1:0);
 gl.uniform1f(uniforms.uHalfX,scale);gl.uniform1f(uniforms.uHalfY,scale*h/w);
 gl.uniform3fv(uniforms.uRight,right);gl.uniform3fv(uniforms.uUp,up);gl.uniform3fv(uniforms.uView,V);
 gl.uniform3fv(uniforms.uCenter,[0.,0.,-2.4]);gl.uniform1f(uniforms.uStretch,model.stretch[frame]);gl.uniform1f(uniforms.uK,model.kappa[frame]);
 gl.uniform1f(uniforms.uLength,L);gl.uniform1f(uniforms.uWidth,W);gl.uniform1i(uniforms.uStyle,style==='field'?1:style==='diagnostic'?2:style==='chord'?3:style==='cutaway'?4:0);
 const c=model.states[frame];gl.uniform1fv(uniforms['uConc[0]'],new Float32Array([mode==='both'?1:c[0],...c,1]));
 gl.drawElements(gl.TRIANGLES,mesh.count,gl.UNSIGNED_INT,0);
}
function render(opt){
 let t=performance.now();draw(opt);
 const pixels=new Uint8Array(canvas.width*canvas.height*4);gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
 const ms=performance.now()-t,err=gl.getError();if(err!==gl.NO_ERROR)throw Error('GL '+err);
 let invalid=0,tir=0,valid=0;
 if(opt.style==='diagnostic')for(let i=0;i<pixels.length;i+=4){
   if(pixels[i]>240&&pixels[i+1]<20&&pixels[i+2]>240)invalid++;
   else if(pixels[i]>240&&pixels[i+1]>150&&pixels[i+2]<20)tir++;
   else if(pixels[i]<20&&pixels[i+1]>240&&pixels[i+2]<20)valid++;
 }
 return {png:canvas.toDataURL('image/png'),ms,invalid,tir,valid,drawCalls:opt.style==='diagnostic'||opt.style==='chord'?1:2,materialDrawCalls:1,triangles:(opt.rounded===false?sharpMesh:roundMesh).count/3};
}
// Independent native vertex outputs for the reproducibility proof. No
// transform feedback or readback is performed in the interactive loop.
function geometryWitness(mode,frame,nativeTrig=false){
 const model=data.cases[mode];if(!model||!Number.isInteger(frame)||frame<0||frame>=144)throw Error('invalid witness');
 const pr=gl.createProgram();
 const native=vs.replace('float theta=uK*aP.x,sn=stableSinc(theta),s=theta*sn,c=stableCos(theta);','float theta=uK*aP.x,s=sin(theta),c=cos(theta);float sn=abs(theta)<.001?1.-theta*theta/6.:s/theta;').replace('float halfTheta=.5*theta,sh=stableSinc(halfTheta);','float halfTheta=.5*theta,sh=abs(halfTheta)<.001?1.-halfTheta*halfTheta/6.:sin(halfTheta)/halfTheta;').replace('aP.x*halfTheta*sh*sh','aP.x*sin(halfTheta)*sh');
 if(nativeTrig&&native===vs)throw Error('missing trig control');
 const v=shader(gl.VERTEX_SHADER,nativeTrig?native:vs),f=shader(gl.FRAGMENT_SHADER,"#version 300 es\nprecision highp float;out vec4 C;void main(){C=vec4(0.);}");
 gl.attachShader(pr,v);gl.attachShader(pr,f);gl.transformFeedbackVaryings(pr,['vP','vN'],gl.INTERLEAVED_ATTRIBS);gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
 gl.useProgram(pr);let u=k=>gl.getUniformLocation(pr,k);
 gl.uniform1f(u('uStretch'),model.stretch[frame]);gl.uniform1f(u('uK'),model.kappa[frame]);
 gl.uniform1f(u('uHalfX'),13.35);gl.uniform1f(u('uHalfY'),10.);gl.uniform3fv(u('uRight'),[1.,0.,0.]);gl.uniform3fv(u('uUp'),[0.,0.,1.]);gl.uniform3fv(u('uView'),[0.,-1.,0.]);
 gl.uniform3fv(u('uCenter'),[0.,0.,0.]);gl.bindVertexArray(roundMesh.vao);
 const count=roundMesh.vertices,tf=gl.createTransformFeedback(),buf=gl.createBuffer();
 gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,tf);gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,buf);gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,count*24,gl.STREAM_READ);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,buf);
 gl.enable(gl.RASTERIZER_DISCARD);gl.beginTransformFeedback(gl.POINTS);gl.drawArrays(gl.POINTS,0,count);gl.endTransformFeedback();gl.disable(gl.RASTERIZER_DISCARD);
 const result=new Float32Array(count*6);gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER,0,result);
 gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null);gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);gl.deleteTransformFeedback(tf);gl.deleteBuffer(buf);gl.deleteProgram(pr);gl.deleteShader(v);gl.deleteShader(f);
 const to64=arr=>{const bytes=new Uint8Array(arr.buffer);let encoded='';for(let i=0;i<bytes.length;i+=32768)encoded+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(encoded)};
 const error=gl.getError();if(error!==gl.NO_ERROR)throw Error('geometry witness '+error);
 return {count,rest:to64(new Float32Array(rv)),world:to64(result)};
}
window.lab={render,data,geometryWitness,glInfo:()=>{let e=gl.getExtension('WEBGL_debug_renderer_info');return {renderer:e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),version:gl.getParameter(gl.VERSION),triangles:roundMesh.count/3};}};
let frame=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=performance.now(),mode='one',style='cutaway',lastDraw='';
const play=document.getElementById('play'),seek=document.getElementById('seek'),read=document.getElementById('read'),select=document.getElementById('mode'),sty=document.getElementById('style');
play.textContent=playing?'Pause':'Play';
play.onclick=()=>{playing=!playing;play.textContent=playing?'Pause':'Play';last=performance.now();};
seek.oninput=()=>{playing=false;play.textContent='Play';frame=+seek.value;};
select.onchange=()=>mode=select.value;sty.onchange=()=>style=sty.value;
function tick(t){if(!window.labManual){if(document.hidden){last=t;}else{if(playing&&t-last>=1000/24){const n=Math.floor((t-last)/(1000/24));frame=(frame+n)%144;last+=n*(1000/24);}const w=Math.min(1000,innerWidth),h=Math.min(700,Math.max(300,innerHeight-60)),key=[frame,mode,style,w,h].join(':');if(key!==lastDraw){draw({frame,mode,style,w,h});lastDraw=key;seek.value=frame;read.value='τ '+data.times[frame].toFixed(3)+' · uptake '+data.cases[mode].mean[frame].toFixed(3);}}}requestAnimationFrame(tick);}
requestAnimationFrame(tick);

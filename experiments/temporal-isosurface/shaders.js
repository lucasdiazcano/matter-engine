// The split is consistent across shared cube faces (Freudenthal 0--7).
export const common = `
uniform highp sampler3D uA,uB;
uniform float uAlpha,uIso;
uniform int uN;
vec4 node(ivec3 p){return mix(texelFetch(uA,p,0),texelFetch(uB,p,0),uAlpha);}
vec4 sampleField(vec3 p){vec3 uv=((p*.5+.5)*float(uN-1)+.5)/float(uN);return mix(texture(uA,uv),texture(uB,uv),uAlpha);}
vec3 world(ivec3 p){return vec3(p)*(2./float(uN-1))-1.;}
ivec3 fromIndex(uint i){uint n=uint(uN);return ivec3(int(i%n),int((i/n)%n),int(i/(n*n)));}
`;
export const shade = `
const float PI=3.141592653589793;
uniform vec3 uCamera;
uniform highp sampler3D uRecoveryA,uRecoveryB;
uniform int uRecoveryN;
uniform float uRecoveryAlpha;
uniform int uStyle;
float recoveryAt(vec3 p){
 vec3 uv=((p*.5+.5)*float(uRecoveryN-1)+.5)/float(uRecoveryN);
 return mix(texture(uRecoveryA,uv).r,texture(uRecoveryB,uv).r,uRecoveryAlpha);
}
float ggx(vec3 N,vec3 V,vec3 L,float rough){
 vec3 H=normalize(L+V);
 float nl=max(0.,dot(N,L)),nv=max(.0001,dot(N,V)),nh=max(0.,dot(N,H)),vh=max(0.,dot(V,H));
 float a2=pow(rough,4.),d=nh*nh*(a2-1.)+1.;
 float D=a2/(PI*d*d),k=(rough+1.)*(rough+1.)/8.;
 float G=nv/(nv*(1.-k)+k)*nl/(nl*(1.-k)+k);
 float fs=.04+.96*pow(1.-vh,5.);
 return min(D*G*fs/max(.001,4.*nv*max(nl,.0001)),4.)*nl;
}
vec3 film(float cos0,float thickness){
 // Symmetric air--lossless dielectric--air film. Three representative
 // wavelengths are an illustrative RGB proxy, not a spectral calibration.
 float n=1.37;
 float cos1=sqrt(max(0.,1.-(1.-cos0*cos0)/(n*n)));
 float rs=(cos0-n*cos1)/(cos0+n*cos1);
 float rp=(n*cos0-cos1)/(n*cos0+cos1);
 vec3 phase=(4.*PI*n*thickness*cos1)/vec3(610.,535.,460.);
 vec3 m=1.-cos(phase);
 float s=rs*rs,p=rp*rp;
 vec3 Rs=2.*s*m/(vec3((1.-s)*(1.-s))+2.*s*m);
 vec3 Rp=2.*p*m/(vec3((1.-p)*(1.-p))+2.*p*m);
 return clamp(.5*(Rs+Rp),0.,1.);
}
vec3 colorSurface(vec3 p,vec3 N){
 vec3 V=normalize(uCamera-p); N=normalize(N);
 if(dot(N,V)<0.)N=-N;
 vec3 L=normalize(vec3(-.75,.95,1.15)),F=normalize(vec3(.83,-.13,-.82)),K=normalize(vec3(.65,.85,.15));
 float nl=max(0.,dot(N,L)),nf=max(0.,dot(N,F)),nk=max(0.,dot(N,K)),nv=max(0.,dot(N,V));
 // Recovery is the solved scalar, not a pigment or calibrated light yield.
 float v=recoveryAt(p);
 vec3 base=mix(vec3(.014,.145,.31),vec3(.57,.19,.035),smoothstep(.19,.62,v));
 base=mix(base,vec3(.14,.45,.52),.16*smoothstep(.0,.18,v));
 float fresnel=.04+.96*pow(1.-nv,5.);
 vec3 R=reflect(-V,N);
 // Analytic studio environment: broad key and rim are visual lighting,
 // not measured radiance or a dielectric volume transport solver.
 vec3 env=vec3(.02,.035,.065)+vec3(2.2,2.3,2.5)*pow(max(0.,dot(R,L)),28.)+
      vec3(.82,.44,.17)*pow(max(0.,dot(R,F)),15.)+
      vec3(.11,.45,.64)*pow(max(0.,dot(R,K)),10.);
 vec3 c=base*(.12+1.48*nl+.23*nk)+nf*vec3(.17,.06,.015) +
    vec3(1.4,1.35,1.23)*ggx(N,V,L,.24)+vec3(.18,.55,.85)*ggx(N,V,K,.28)+env*fresnel;
 if(uStyle==1){
   float d=155.+410.*smoothstep(.04,.72,v);
   vec3 refl=film(clamp(nv,.0001,1.),d);
   vec3 low=vec3(.023,.10,.17),high=vec3(.16,.085,.032);
   vec3 transmission=mix(low,high,smoothstep(.16,.55,v))*(.40+.80*nl+.25*nk);
   // Optical energies are weighted by T=1-R. A deliberately exposed
   // studio scene provides radiance; this does not raytrace through volume.
   vec3 reflected=vec3(.055,.083,.12)+env*1.9+
       vec3(1.25,1.13,.96)*pow(max(0.,dot(R,L)),8.)+
       vec3(.14,.39,.75)*pow(max(0.,dot(R,K)),5.)+
       vec3(.76,.34,.08)*pow(max(0.,dot(R,F)),4.);
   c=(vec3(1.)-refl)*transmission+refl*reflected;
 }
 c=c/(c+vec3(.68));return pow(max(c,vec3(0.)),vec3(1./2.2));
}
`;
export const tetVertex=`#version 300 es
precision highp float; precision highp int;
layout(location=0) in uint aTet;
uniform mat4 uVP;
${common}
out vec3 vWorld,vNormal;
out vec4 vWitness;
const ivec4 tetra[6]=ivec4[6](ivec4(0,1,3,7),ivec4(0,1,5,7),ivec4(0,2,3,7),ivec4(0,2,6,7),ivec4(0,4,5,7),ivec4(0,4,6,7));
ivec3 corner(int b){return ivec3(b&1,(b>>1)&1,(b>>2)&1);}
void main(){
 uint packedCell=aTet/6u; int which=int(aTet%6u);uint m=uint(uN-1);
 ivec3 cell=ivec3(int(packedCell%m),int((packedCell/m)%m),int(packedCell/(m*m)));
 ivec3 points[4];vec4 vals[4];int ins[4],outs[4],ni=0,no=0;
 for(int j=0;j<4;++j){
   points[j]=cell+corner(tetra[which][j]);vals[j]=node(points[j]);
   if(vals[j].x>=uIso){ins[ni]=j;ni++;}else{outs[no]=j;no++;}
 }
 int v=gl_VertexID;int a=0,b=0;bool valid=true;
 if(ni==1 && v<3){a=ins[0];b=outs[v];}
 else if(ni==3 && v<3){a=outs[0];b=ins[v];}
 else if(ni==2){int q=int[6](0,1,2,0,2,3)[v];a=ins[q<2?0:1];b=outs[(q==1||q==2)?1:0];}
 else valid=false;
 if(!valid){vWitness=vec4(0.);vWorld=vec3(0.);vNormal=vec3(0.,1.,0.);gl_Position=vec4(2.,2.,2.,1.);return;}
 float f=(uIso-vals[a].x)/(vals[b].x-vals[a].x);
 vec3 gp=mix(vec3(points[a]),vec3(points[b]),f);
 vWitness=vec4(gp,1.);
 vWorld=gp*(2./float(uN-1))-1.;
 vNormal=-mix(vals[a].yzw,vals[b].yzw,f);
 gl_Position=uVP*vec4(vWorld,1.);
}
`;
export const edgeVertex=`#version 300 es
precision highp float; precision highp int;
layout(location=0) in uint aEdge;
uniform mat4 uVP;
${common}
out vec3 vWorld,vNormal;
out vec4 vWitness;
void main(){
 ivec3 a=fromIndex(aEdge>>3u);uint d=aEdge&7u;
 ivec3 b=a+ivec3(int(d&1u),int((d>>1u)&1u),int((d>>2u)&1u));
 vec4 va=node(a),vb=node(b);
 float f=d==0u?0.:(uIso-va.x)/(vb.x-va.x);
 vec3 gp=mix(vec3(a),vec3(b),f);
 vWitness=vec4(gp,1.);
 vWorld=gp*(2./float(uN-1))-1.;
 vNormal=-mix(va.yzw,vb.yzw,f);
 gl_Position=uVP*vec4(vWorld,1.);
}
`;
export const surfaceFragment=`#version 300 es
precision highp float; precision highp int;
in vec3 vWorld,vNormal;
out vec4 frag;
${shade}
${common}
uniform int uWindow,uNormalMode;
void main(){
 if(uWindow==1 && dot(vWorld,vWorld)>1.)discard;
 vec3 normal=uNormalMode==1?-sampleField(vWorld).yzw:vNormal;
 frag=vec4(colorSurface(vWorld,normal),1.);
}
`;
export const rayVertex=`#version 300 es
precision highp float;
out vec2 vNdc;
void main(){vNdc=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(vNdc,0.,1.);}
`;
export const rayFrag=`#version 300 es
precision highp float; precision highp int;
in vec2 vNdc;
out vec4 frag;
uniform vec3 uRight,uUp,uForward;
uniform float uAspect,uTanFov;
uniform int uSteps,uWindow;
${common}
${shade}
void main(){
 vec3 rd=normalize(uForward+uTanFov*(vNdc.x*uAspect*uRight+vNdc.y*uUp)),o=uCamera;
 vec3 a=(-vec3(1.)-o)/rd,b=(vec3(1.)-o)/rd;
 vec3 mn=min(a,b),mx=max(a,b);
 float nearT=max(0.,max(mn.x,max(mn.y,mn.z))),farT=min(mx.x,min(mx.y,mx.z));
 if(uWindow==1){
  float q=dot(o,rd),d=q*q-dot(o,o)+1.;
  if(d<0.)discard;nearT=max(nearT,-q-sqrt(d));farT=min(farT,-q+sqrt(d));
 }
 if(farT<=nearT)discard;
 float step=(farT-nearT)/float(uSteps);
 float lo=nearT;
 bool before=sampleField(o+rd*lo).x>=uIso;
 for(int i=0;i<256;i++){
  if(i>=uSteps)break;
  float hi=nearT+float(i+1)*step;
  bool after=sampleField(o+rd*hi).x>=uIso;
  if(before!=after){
   float l=lo,h=hi;
   for(int k=0;k<6;k++){float m=.5*(l+h);if((sampleField(o+rd*m).x>=uIso)==before)l=m;else h=m;}
   vec3 p=o+rd*.5*(l+h);vec3 n=-sampleField(p).yzw;
   frag=vec4(colorSurface(p,n),1.);
   return;
  }
  lo=hi;before=after;
 }
 discard;
}
`;

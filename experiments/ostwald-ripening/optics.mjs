// Single-pass dielectric sphere against an analytic studio environment.
// Only a local optical illustration: it does not trace other inclusions or caustics.
export const vertex=`
varying vec3 vN;varying vec3 vTint;varying float vRadius;
void main(){vec4 p=instanceMatrix*vec4(position,1.);vec3 N=mat3(modelMatrix*instanceMatrix)*normal;vN=N/max(length(N),1e-9);vTint=instanceColor;vRadius=length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*modelViewMatrix*p;}
`;
export const fragment=`
varying vec3 vN;varying vec3 vTint;varying float vRadius;
float boxLight(vec3 d,vec3 a,vec3 b,vec3 c,vec2 size){float z=max(.001,dot(d,a));vec2 p=abs(vec2(dot(d,b),dot(d,c))/z);vec2 k=1.-smoothstep(size*.62,size*1.28,p);return k.x*k.y*step(.001,dot(d,a));}
vec3 panel(vec3 d,vec3 a,vec2 size,vec3 color){a=normalize(a);vec3 b=normalize(cross(vec3(0,1,0),a));vec3 c=cross(a,b);return boxLight(d,a,b,c,size)*color;}
vec3 env(vec3 d){
 vec3 sky=mix(vec3(.015,.035,.065),vec3(.22,.32,.45),smoothstep(-.55,.7,d.y));
 sky+=panel(d,vec3(-.8,.7,.9),vec2(.58,.19),vec3(6.2,6.5,7.));
 sky+=panel(d,vec3(.9,.35,.45),vec2(.14,.62),vec3(2.4,2.5,2.65));
 sky+=panel(d,vec3(-.2,.5,-1.),vec2(.32,.28),vec3(.85,1.25,1.8));
 sky+=vec3(.23,.32,.42)*pow(max(0.,dot(d,normalize(vec3(.1,-.55,-1.)))),4.);return sky;
}
void main(){
 vec3 N=normalize(vN), I=vec3(0,0,-1);
 float ct=max(0.,dot(-I,N)),n=1.333,f0=pow((n-1.)/(n+1.),2.),F=f0+(1.-f0)*pow(1.-ct,5.);
 // Two analytic interfaces of a sphere. Reflected component at entrance.
 vec3 tin=refract(I,N,1./n);float chord=max(0.,-2.*dot(N,tin));
 vec3 exitN=normalize(N+chord*tin);vec3 tout=refract(tin,-exitN,n);
 float cExit=max(0.,dot(tin,exitN));float Fexit=f0+(1.-f0)*pow(1.-cExit,5.);
 vec3 sig=vec3(.09)+0.85*(1.-clamp(vTint,0.,1.));
 vec3 atten=exp(-sig*chord*min(vRadius,2.4));
 vec3 transmit=env(length(tout)>.1?tout:reflect(tin,exitN))*atten;
 // Bounded color-coded diffuse scattering proxy (not an interior wave simulation).
 vec3 fill=vTint*(.08+.20*max(0.,dot(N,normalize(vec3(-.3,.65,1.)))));
 vec3 col=F*env(reflect(I,N))+(1.-F)*((1.-Fexit)*transmit*.78+fill*.75)+vec3(.004);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;

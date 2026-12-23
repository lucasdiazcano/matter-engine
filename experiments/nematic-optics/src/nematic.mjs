// One-constant Frank energy, positive susceptibility, rigid planar anchoring.
// Uniform prescribed magnetic field; dimensionless b = B/Bc. Equilibrium, not dynamics.
const PI=Math.PI;
const finite=(x,name)=>{if(typeof x!=='number'||!Number.isFinite(x))throw Error(name+' must be finite');return x;};
export function ellipticK(m){
 finite(m,'m'); if(m<0||m>=1)throw Error('m outside [0,1)');
 let a=1,g=Math.sqrt(1-m);
 for(let k=0;k<32;k++){
  const next=(a+g)/2;g=Math.sqrt(a*g);a=next;
  if(Math.abs(a-g)<=2e-15*a)return PI/(2*a);
 }
 throw Error('AGM did not converge');
}
export function amplitude(b){
 finite(b,'field ratio');if(b<0||b>3.2)throw Error('field ratio outside validated range');
 if(b<=1)return 0;
 let lo=0,hi=1-Number.EPSILON,target=PI*b/2;
 for(let i=0;i<52;i++){let m=(lo+hi)/2;if(ellipticK(m)>target)hi=m;else lo=m;}
 return Math.asin(Math.sqrt((lo+hi)/2));
}
// Integrate the regular second-order boundary-value solution outward from its exact midplane amplitude.
export function directorProfile(b,n=256){
 if(!Number.isInteger(n)||n<16||n>4096||n%2)throw Error('even interval count 16..4096 required');
 const a=amplitude(b),theta=new Float64Array(n+1),deriv=new Float64Array(n+1);
 theta[n/2]=a; const h=1/n,omega2=(PI*b)**2;
 let x=a,v=0;
 const f=x=>-omega2*Math.sin(x)*Math.cos(x);
 for(let j=1;j<=n/2;j++){
  const k1x=v,k1v=f(x),k2x=v+h*k1v/2,k2v=f(x+h*k1x/2),
        k3x=v+h*k2v/2,k3v=f(x+h*k2x/2),k4x=v+h*k3v,k4v=f(x+h*k3x);
  x+=h*(k1x+2*k2x+2*k3x+k4x)/6;
  v+=h*(k1v+2*k2v+2*k3v+k4v)/6;
  theta[n/2+j]=x;theta[n/2-j]=x;
  deriv[n/2+j]=v;deriv[n/2-j]=-v;
 }
 const boundaryResidual=Math.abs(theta[0]);
 if(boundaryResidual>2e-4)throw Error('unresolved boundary: increase resolution');
 // The raw integrator boundary is retained for audit; enforce known anchoring exactly.
 theta[0]=theta[n]=0;
 return {theta,deriv,amplitude:a,boundaryResidual,b,n};
}
function simpson(values){
 const n=values.length-1;if(n<2||n%2)throw Error('even Simpson grid');
 let q=values[0]+values[n];
 for(let i=1;i<n;i++)q+=(i%2?4:2)*values[i];
 return q/(3*n);
}
export function freeEnergy(profile){
 const {theta,deriv,b}=profile;
 return simpson(Float64Array.from(theta,(x,i)=>.5*(deriv[i]**2-(PI*b*Math.sin(x))**2)));
}
export function retardationNm(profile,thicknessUm,no=1.52,ne=1.72){
 [thicknessUm,no,ne].forEach((x,i)=>finite(x,['thickness','no','ne'][i]));
 if(thicknessUm<=0||thicknessUm>100||no<1||ne<=no||ne>3)throw Error('unsupported optical constants');
 // theta is measured from the plane (x), k along z. n_e,eff=ne at theta=0, no at pi/2.
 return thicknessUm*1000*simpson(Float64Array.from(profile.theta,theta=>{
  const s=Math.sin(theta),c=Math.cos(theta);
  return no*ne/Math.sqrt(ne*ne*s*s+no*no*c*c)-no;
 }));
}
export function transmission(retardation,wavelength,azimuth=PI/4){
 [retardation,wavelength,azimuth].forEach((x,i)=>finite(x,['retardation','wavelength','azimuth'][i]));
 if(retardation<0||wavelength<=0)throw Error('positive wavelength and nonnegative retardation required');
 return Math.sin(2*azimuth)**2*Math.sin(PI*retardation/wavelength)**2;
}
// Wyman, Sloan & Shirley 2013 eq. 4 Gaussian approximations for CIE 1931 2°.
function gaussian(w,c,a,b){const q=(w-c)*(w<c?a:b);return Math.exp(-q*q/2);}
export function cmf(w){
 return [1.056*gaussian(w,599.8,.0264,.0323)+.362*gaussian(w,442,.0624,.0374)-.065*gaussian(w,501.1,.049,.0382),
 .821*gaussian(w,568.8,.0213,.0247)+.286*gaussian(w,530.9,.0613,.0322),
 1.217*gaussian(w,437,.0845,.0278)+.681*gaussian(w,459,.0385,.0725)];
}
const xyzToRgb=([x,y,z])=>[3.2404542*x-1.5371385*y-.4985314*z,-.969266*x+1.8760108*y+.041556*z,.0556434*x-.2040259*y+1.0572252*z];
export function spectralRGB(retardation,azimuth=PI/4,step=2){
 if(!Number.isInteger(step)||step<1||step>10||400%step)throw Error('step must divide 400 nm');
 let xyz=[0,0,0],white=[0,0,0];
 for(let w=380;w<=780;w+=step){
  const c=cmf(w),wt=w===380||w===780?.5:1,T=transmission(retardation,w,azimuth);
  for(let i=0;i<3;i++){xyz[i]+=wt*c[i]*T;white[i]+=wt*c[i];}
 }
 const a=xyzToRgb(xyz),b=xyzToRgb(white);
 const raw=a.map((x,i)=>x/b[i]); // equal-energy reference white normalization, not a measured display.
 const relativeY=xyz[1]/white[1];
 // Display gamut compression along a neutral axis, preserving target luminance.
 // The source spectral integral is unchanged. This is a display approximation,
 // not a claim that out-of-gamut spectral chromaticities can be reproduced.
 const weight=[.2126,.7152,.0722],rawY=raw.reduce((a,x,i)=>a+x*weight[i],0);
 const delta=raw.map(x=>x-rawY);let gain=1;
 for(const v of delta){if(v>0)gain=Math.min(gain,(1-relativeY)/v);else if(v<0)gain=Math.min(gain,-relativeY/v);}
 const rgb=delta.map(x=>Math.min(1,Math.max(0,relativeY+gain*x)));
 return {rgb,raw,relativeY,gain};
}

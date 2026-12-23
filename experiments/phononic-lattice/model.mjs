// Linear longitudinal lattice: prescribed boundary displacement, fixed far end,
// dashpots only in last 24 sites. Units kg, N/m, s; display spacing arbitrary.
export const N=96, K=1, OMEGA=1, AMP=.18, RAMP=24, DURATION=120, DT=.02;
export function dispersion(q,m1,m2,k=1){
 if(![q,m1,m2,k].every(Number.isFinite)||Math.min(m1,m2,k)<=0)throw Error('parameters');
 const s=k*(1/m1+1/m2),p=4*k*k/(m1*m2)*Math.sin(q/2)**2;
 const d=Math.hypot(k*(1/m1-1/m2),2*k/Math.sqrt(m1*m2)*Math.cos(q/2));
 return [Math.sqrt(p/(s+d)),Math.sqrt(s+d)];
}
export function trace(omega,m1,m2,k=1){
 if(![omega,m1,m2,k].every(Number.isFinite)||Math.min(omega,m1,m2,k)<=0)throw Error('parameters');
 return (2-m1*omega*omega/k)*(2-m2*omega*omega/k)-2;
}
export function decayPerCell(omega,m1,m2,k=1){
 const z=Math.abs(trace(omega,m1,m2,k))/2;
 return z>1?Math.acosh(z):0;
}
export function boundary(t){
 if(t<=0)return [0,0];
 const u=Math.min(1,t/RAMP),w=u*u*u*(10+u*(-15+6*u)),dw=u<1?30*u*u*(u-1)**2/RAMP:0;
 return [AMP*w*Math.sin(OMEGA*t),AMP*(dw*Math.sin(OMEGA*t)+w*OMEGA*Math.cos(OMEGA*t))];
}
export function masses(kind,n=N){
 if(!['uniform','alternating'].includes(kind)||!Number.isInteger(n)||n<32||n>512)throw Error('chain');
 return Float64Array.from({length:n},(_,i)=>kind==='uniform'?2.5:i%2===0?1:4);
}
export function damping(n=N){
 return Float64Array.from({length:n},(_,i)=>.9*Math.max(0,(i-(n-24))/23)**3);
}
export function accelerator(u,m,x,out){
 for(let i=0;i<u.length;i++)out[i]=K*((i?u[i-1]:x)+(i+1<u.length?u[i+1]:0)-2*u[i])/m[i];
}
export function energy(u,v,m,x){
 let e=.5*K*(u[0]-x)**2+.5*K*u.at(-1)**2;
 for(let i=0;i<u.length;i++){e+=.5*m[i]*v[i]*v[i];if(i)e+=.5*K*(u[i]-u[i-1])**2}
 return e;
}
export function simulate(kind,{dt=DT,end=DURATION,stride=1,n=N}={}){
 if(!Number.isFinite(dt)||dt<=0||dt>.1||!Number.isFinite(end)||end<0||end/dt>1e6||!Number.isInteger(stride)||stride<1)throw Error('clock');
 const m=masses(kind,n),c=damping(n),u=new Float64Array(n),v=new Float64Array(n),a=new Float64Array(n);
 const steps=Math.round(end/dt);if(Math.abs(steps*dt-end)>1e-8||((steps/stride)+1)*n>4e6)throw Error('snapshot budget or nonaligned end');const snapshots=[],times=[];let work=0,loss=0,maxResidual=0,maxE=0,maxU=0;
 for(let j=0;j<=steps;j++){
   const t=j*dt,[x,xd]=boundary(t);
   if(j%stride===0){snapshots.push(Array.from(u));times.push(t)}
   const e=energy(u,v,m,x);maxE=Math.max(maxE,e);maxResidual=Math.max(maxResidual,Math.abs(e+loss-work));
   for(const z of u)maxU=Math.max(maxU,Math.abs(z));
   if(j===steps)break;
   const p0=K*(x-u[0])*xd;
   for(let i=0;i<n;i++){let before=v[i];v[i]*=Math.exp(-c[i]*dt/(2*m[i]));loss+=.5*m[i]*(before*before-v[i]*v[i])}
   accelerator(u,m,x,a);
   for(let i=0;i<n;i++){v[i]+=.5*dt*a[i];u[i]+=dt*v[i]}
   const [x1,xd1]=boundary(t+dt);accelerator(u,m,x1,a);
   for(let i=0;i<n;i++){v[i]+=.5*dt*a[i];let before=v[i];v[i]*=Math.exp(-c[i]*dt/(2*m[i]));loss+=.5*m[i]*(before*before-v[i]*v[i])}
   work+=dt*.5*(p0+K*(x1-u[0])*xd1);
 }
 return {snapshots,times,work,loss,maxResidual,maxE,maxU,final:Array.from(u),velocity:Array.from(v)};
}
export function interpolate(result,t){
 const dt=result.times[1]-result.times[0];let i=Math.max(0,Math.min(result.times.length-2,Math.floor(t/dt)));
 let f=Math.max(0,Math.min(1,(t-result.times[i])/dt));
 return result.snapshots[i].map((x,j)=>x+(result.snapshots[i+1][j]-x)*f);
}

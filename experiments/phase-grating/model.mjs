// Thin, scalar phase screen. x is in periods, frequency in reciprocal periods.
// Fixed grid and finite Gaussian illumination, not electromagnetic RCWA.
export const N=4096, DX=1/32, DF=1/(N*DX), PERIOD=20e-6, INDEX=1.45;
export const LAMBDA=[450e-9,532e-9,633e-9];
export const ZERO=2.404825557695773;
export const TARGET=ZERO*LAMBDA[1]/(2*Math.PI*(INDEX-1));
export const MAX_DEPTH=TARGET*1.18;
export function phase(depth,lambda) {
  if(!Number.isFinite(depth)||depth<0||depth>MAX_DEPTH || !LAMBDA.includes(lambda))throw Error('invalid phase screen');
  return 2*Math.PI*(INDEX-1)*depth/lambda;
}
export function fft(re,im,inverse=false) {
  const n=re.length;
  if(n<2||(n&(n-1))||im.length!==n)throw Error('power-of-two FFT required');
  for(let i=1,j=0;i<n;i++){
    let k=n>>1;while(j&k){j^=k;k>>=1}j^=k;
    if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}
  }
  for(let len=2;len<=n;len*=2){
    const angle=(inverse?2:-2)*Math.PI/len, ar=Math.cos(angle),ai=Math.sin(angle);
    for(let i=0;i<n;i+=len){
      let wr=1,wi=0;
      for(let j=0;j<len/2;j++){
        const a=i+j,b=a+len/2,rr=wr*re[b]-wi*im[b],ii=wr*im[b]+wi*re[b];
        re[b]=re[a]-rr;im[b]=im[a]-ii;re[a]+=rr;im[a]+=ii;
        const w=wr*ar-wi*ai;wi=wr*ai+wi*ar;wr=w;
      }
    }
  }
  if(inverse)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}
}
export function besselJ(order,m) {
  if(!Number.isInteger(order)||Math.abs(order)>32||!Number.isFinite(m)||Math.abs(m)>4.5)throw Error('outside series domain');
  const n=Math.abs(order);let term=1;
  for(let k=1;k<=n;k++)term*=m/(2*k);
  let sum=term;
  for(let k=1;k<64;k++){term*=-m*m/(4*k*(n+k));sum+=term;if(Math.abs(term)<1e-17)break}
  return order<0&&n%2?-sum:sum;
}
const envelope=Float64Array.from({length:N},(_,i)=>Math.exp(-((((i-N/2)*DX)/5)**2)));
const norm=envelope.reduce((s,x)=>s+x*x,0);
export function axis(m, offset=0) {
  if(!Number.isFinite(m)||Math.abs(m)>4.5||!Number.isFinite(offset))throw Error('invalid modulation');
  const re=new Float64Array(N),im=new Float64Array(N);
  for(let i=0;i<N;i++){
    const p=m*Math.cos(2*Math.PI*(i-N/2)*DX+offset);
    re[i]=envelope[i]*Math.cos(p);im[i]=envelope[i]*Math.sin(p);
  }
  fft(re,im);const power=new Float64Array(N);let sum=0;
  for(let i=0;i<N;i++){const j=(i+N/2)%N;power[i]=(re[j]**2+im[j]**2)/(N*norm);sum+=power[i]}
  return {power,sum,peak:power[N/2]};
}
export const FLAT=axis(0);
export function orderPower(power,m) {
  if(power.length!==N||!Number.isInteger(m)||Math.abs(m)>14)throw Error('invalid order');
  let a=0;for(let i=0;i<N;i++){const f=(i-N/2)*DF;if(f>=m-.5&&f<m+.5)a+=power[i]}return a;
}
export function sample(power,f) {
  const k=f/DF+N/2,i=Math.floor(k);
  if(i<0||i>=N-1)return 0;
  return power[i]*(1-(k-i))+power[i+1]*(k-i);
}
export function schedule(seconds,mode){
  if(!Number.isFinite(seconds)||seconds<0||!['mono','cross'].includes(mode))throw Error('bad clock');
  // Smooth ramp up to green J0 zero and slight overshoot; no edits to geometry remotely.
  const u=Math.min(1,seconds/6),smooth=u*u*u*(10+u*(-15+6*u));
  const depth=MAX_DEPTH*smooth;
  return {depthX:depth,depthY:mode==='cross'?depth*.82:0};
}

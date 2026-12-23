// Steady fully developed circular-tube Herschel–Bulkley model.
// g = |dp/dx|/2, tau(r)=g*r; K>0, n>0, tauY>=0. SI or consistent units.
const positive=(x)=>typeof x==='number'&&Number.isFinite(x)&&x>0;
export function model({radius:R,gradient:g,consistency:K,index:n,yieldStress:Y}){
  if(![R,g,K,n].every(positive)||typeof Y!=='number'||!Number.isFinite(Y)||Y<0)throw new RangeError('invalid rheology');
  const rp=Math.min(R,Y/g), d=R-rp,m=1/n, A=(g/K)**m, p=m+1;
  if(![m,A,p].every(Number.isFinite))throw new RangeError('unrepresentable model');
  const peak=A*d**p/p;
  const Q=Math.PI*A*(d**(m+3)/(m+3)+2*rp*d**(m+2)/(m+2)+rp*rp*d**(m+1)/(m+1));
  if(![peak,Q].every(Number.isFinite))throw new RangeError('unrepresentable flow');
  function velocity(r){
    if(typeof r!=='number'||!Number.isFinite(r)||r<0||r>R)throw new RangeError('outside pipe');
    if(d===0||r===R)return 0;
    if(r<=rp)return peak;
    // Stable near the no-slip wall.
    return -peak*Math.expm1(p*Math.log1p((r-R)/d));
  }
  return {radius:R,gradient:g,consistency:K,index:n,yieldStress:Y,plugRadius:rp,peak,flow:Q,velocity,
    shear:r=>{velocity(r);return A*Math.max(r-rp,0)**m;},
    advect:(x,r,t)=>{if(!Number.isFinite(x)||!Number.isFinite(t)||t<0)throw new RangeError('invalid trajectory');return x+velocity(r)*t;}};
}

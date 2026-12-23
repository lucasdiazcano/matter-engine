import {test} from 'node:test';import assert from 'node:assert/strict';
import {ellipticK,amplitude,directorProfile,freeEnergy,retardationNm,transmission,spectralRGB} from './nematic.mjs';
test('critical field and elliptic inversion',()=>{
 assert.equal(amplitude(.99),0);assert.equal(amplitude(1),0);
 for(const b of [1.0001,1.05,1.2,1.5,2.,3.2])assert.ok(Math.abs(2*ellipticK(Math.sin(amplitude(b))**2)/Math.PI-b)<1e-10);
});
test('quadratic free energy changes stability at threshold',()=>{
 for(const b of [.5,1.0,1.2,2.5]){
  const p=directorProfile(b);
  assert.ok(p.boundaryResidual<1e-6);
  assert.equal(p.theta[0],0);assert.equal(p.theta[p.n],0);
  for(let i=0;i<=p.n;i++)assert.equal(p.theta[i],p.theta[p.n-i]);
  assert.ok(b<=1?freeEnergy(p)===0:freeEnergy(p)<0);
 }
});
test('first integral is conserved',()=>{
 const p=directorProfile(3,1024),target=(Math.PI*3*Math.sin(p.amplitude))**2;
 for(let i=1;i<p.n;i++)assert.ok(Math.abs(p.deriv[i]**2+(Math.PI*3*Math.sin(p.theta[i]))**2-target)<1e-7);
});
test('near-threshold square-root scaling',()=>assert.ok(Math.abs(amplitude(1.000001)/(2*Math.sqrt(.000001))-1)<2e-5));
test('anchored planar optical limit and high field retardation decrease',()=>{
 const a=retardationNm(directorProfile(.5),3.6);
 assert.ok(Math.abs(a-720)<1e-10);
 let last=a;
 for(const b of [1.01,1.1,1.3,1.6,2,2.8,3.2]){let r=retardationNm(directorProfile(b),3.6);assert.ok(r<last&&r>0);last=r;}
});
test('Jones limiting cases',()=>{
 assert.ok(Math.abs(transmission(275,550)-1)<1e-15);
 assert.ok(transmission(550,550)<1e-29);
 assert.equal(transmission(275,550,0),0);
 for(const r of [0,100,275,1000,1700])for(let w=380;w<=780;w+=3)assert.ok(transmission(r,w)>=0&&transmission(r,w)<=1);
});
test('spectral quadrature converges and zero optical path is dark',()=>{
 assert.deepEqual(spectralRGB(0).rgb,[0,0,0]);
 for(let r=20;r<1700;r+=40){let a=spectralRGB(r,Math.PI/4,2),b=spectralRGB(r,Math.PI/4,1);assert.ok(Math.max(...a.rgb.map((x,i)=>Math.abs(x-b.rgb[i])))<1e-4);}
});
test('invalid inputs are rejected',()=>{
 for(const b of [NaN,Infinity,-1,3.3,true])assert.throws(()=>directorProfile(b));
 assert.throws(()=>directorProfile(2,17));assert.throws(()=>retardationNm(directorProfile(1),-1));assert.throws(()=>transmission(0,0));
});
test('gamut mapping preserves physical relative Y',()=>{
 for(let r=20;r<1700;r+=11){
   const c=spectralRGB(r),Y=.2126*c.rgb[0]+.7152*c.rgb[1]+.0722*c.rgb[2];
   assert.ok(Math.abs(Y-c.relativeY)<1e-12);
   assert.ok(c.rgb.every(x=>x>=0&&x<=1));
 }
});

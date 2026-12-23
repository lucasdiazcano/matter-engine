import assert from 'node:assert/strict';
import {N,DX,DF,LAMBDA,TARGET,ZERO,FLAT,axis,phase,besselJ,orderPower,sample,fft,schedule} from './model.mjs';
const tests=[];
function test(name,fn){fn();tests.push(name);console.log('PASS',name)}
test('FFT inverse/Parseval',()=>{const a=Float64Array.from({length:128},(_,i)=>Math.sin(i)*.7+.1*Math.cos(i*3)),b=new Float64Array(128),src=a.slice();fft(a,b);assert.ok(Math.abs(a.reduce((s,v,i)=>s+v*v+b[i]*b[i],0)/128-src.reduce((s,v)=>s+v*v,0))<1e-10);fft(a,b,true);assert.ok(Math.max(...a.map((v,i)=>Math.abs(v-src[i])))<1e-13)});
test('flat phase central order',()=>{assert.ok(orderPower(FLAT.power,0)>1-1e-12);assert.ok(Math.abs(FLAT.sum-1)<1e-12)});
test('Bessel J0 first root',()=>{assert.ok(Math.abs(besselJ(0,ZERO))<1e-14);assert.ok(Math.abs(phase(TARGET,LAMBDA[1])-ZERO)<1e-15)});
let max=0,conserve=0;
test('finite Gaussian FFT agrees with independent analytic orders over modulation range',()=>{for(let j=0;j<=80;j++){let m=4.2*j/80;const a=axis(m);conserve=Math.max(conserve,Math.abs(a.sum-1));for(let i=-10;i<=10;i++)max=Math.max(max,Math.abs(orderPower(a.power,i)-besselJ(i,m)**2));}assert.ok(max<1e-11);assert.ok(conserve<1e-11)});
test('offset phase redistributes complex phase but not separated powers',()=>{let a=axis(2.4),b=axis(2.4,.83);for(let i=-6;i<=6;i++)assert.ok(Math.abs(orderPower(a.power,i)-orderPower(b.power,i))<1e-12)});
test('crossed grating power factorizes and conserves energy',()=>{let x=axis(2.4),y=axis(1.95);let sum=0;for(let m=-10;m<=10;m++)for(let n=-10;n<=10;n++)sum+=orderPower(x.power,m)*orderPower(y.power,n);assert.ok(Math.abs(sum-1)<1e-11)});
test('wavelength changes angle and phase',()=>{assert.ok(phase(TARGET,LAMBDA[0])>ZERO);assert.ok(phase(TARGET,LAMBDA[2])<ZERO);assert.ok(sample(FLAT.power,0)>sample(FLAT.power,1));assert.ok(sample(FLAT.power,17)===0)});
test('bounds and invalid input',()=>{assert.throws(()=>axis(NaN));assert.throws(()=>axis(5));assert.throws(()=>phase(-1,LAMBDA[0]));assert.throws(()=>phase(TARGET,500e-9));assert.throws(()=>schedule(-1,'mono'));assert.throws(()=>fft(new Float64Array(7),new Float64Array(7)))});
test('time schedule monotonic and starts at flat',()=>{assert.equal(schedule(0,'cross').depthX,0);assert.equal(schedule(3,'mono').depthY,0);assert.ok(schedule(6,'cross').depthY>0);assert.equal(schedule(6,'cross').depthX,schedule(100,'cross').depthX)});
console.log(JSON.stringify({tests:tests.length,max_order_absolute_error:max,parseval_max_error:conserve}));

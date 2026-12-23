import {directorProfile,freeEnergy,retardationNm,spectralRGB,transmission} from './nematic.mjs';
import {writeFile} from 'node:fs/promises';
const start=performance.now(),cases=[];
for(const n of [128,256,512])for(const b of [.8,1,1.0001,1.01,1.1,1.4,1.8,2.2,2.7,3.2]){
 const p=directorProfile(b,n),ret=retardationNm(p,3.6),rgb=spectralRGB(ret);
 cases.push({n,b,theta:Array.from(p.theta),deriv:Array.from(p.deriv),amplitude:p.amplitude,boundaryResidual:p.boundaryResidual,freeEnergy:freeEnergy(p),ret,rgb,
  wavelengths:Array.from({length:81},(_,i)=>380+5*i),T:Array.from({length:81},(_,i)=>transmission(ret,380+5*i))});
}
const clips=[];
for(let i=0;i<192;i++){
 const t=i/191;
 // Smooth sweep, not physical response time; no time dynamics.
 const field=.55+1.8*(.5-.5*Math.cos(2*Math.PI*t));
 const cells=Array.from({length:11},(_,j)=>{
  const um=2.4+.24*j,b=field*um/3.6,p=directorProfile(b,256),ret=retardationNm(p,um),s=spectralRGB(ret);
  return {um,b,ret,rgb:s.rgb,raw:s.raw,Y:s.relativeY,amplitude:p.amplitude,theta:Array.from({length:17},(_,k)=>p.theta[k*16])};
 });
 clips.push({i,field,cells});
}
const frozen=Array.from({length:11},(_,j)=>{const um=2.4+.24*j,p=directorProfile(0);return {um,rgb:spectralRGB(retardationNm(p,um)).rgb};});
await writeFile('evidence/bench.json',JSON.stringify({cases,ms:performance.now()-start}));
await writeFile('browser/data.json',JSON.stringify({clips,frozen}));
console.log('30 cases; 192 frames; elapsed ms',performance.now()-start);

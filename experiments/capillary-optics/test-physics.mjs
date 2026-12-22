import assert from 'node:assert/strict';
import {capillary} from './physics.mjs';
const dirs=Array.from({length:20000},(_,i)=>{const y=1-2*(i+.5)/20000,r=Math.sqrt(1-y*y),a=i*2.399963229728653;return [r*Math.cos(a),y,r*Math.sin(a)]});
let worst=0,minR=9,maxR=0;
for(let k=0;k<=120;k++){
 const {m,h,r}=capillary(k/24);let sum=0;
 for(const [x,y,z] of dirs){
 const R=r*(1+m[0]*(x*x-y*y)+m[1]*2*x*y+m[2]*(3*z*z-1)/2+m[3]*x*(x*x-3*z*z)+h[0]*y*(y*y-3*z*z)+h[1]*(x*x*x*x-6*x*x*y*y+y*y*y*y));
 minR=Math.min(R,minR);maxR=Math.max(R,maxR);sum+=R**3;
 }worst=Math.max(worst,Math.abs(sum/dirs.length-1));
}
assert(worst<.0002);assert(minR>0);assert(maxR<1.58);
console.log({worstRelativeVolumeError:worst,minR,maxR});

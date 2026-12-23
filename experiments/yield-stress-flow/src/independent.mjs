import {model} from './rheology.mjs';
const rows=[];
for (const n of [.35,.5,.8,1,1.4,2.2])for(const a of [0,.02,.31,.55,.81,.97,1,1.2])for(const R of [.01,.3,1.7]){
 const p={radius:R,gradient:3.7/R,consistency:1.3,index:n,yieldStress:3.7*a},m=model(p);rows.push({p,Q:m.flow,peak:m.peak,points:Array.from({length:21},(_,i)=>[R*i/20,m.velocity(R*i/20)])});
}
console.log(JSON.stringify(rows));

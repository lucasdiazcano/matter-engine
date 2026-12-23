import {axis,phase,LAMBDA,TARGET,orderPower,FLAT,N,DF} from './model.mjs';
let out=[];for(let j=0;j<=40;j++){let depth=TARGET*1.18*j/40;for(let lambda of LAMBDA){let m=phase(depth,lambda),x=axis(m),y=axis(m*.82);let orders=[];for(let n=-8;n<=8;n++)orders.push([n,orderPower(x.power,n),orderPower(y.power,n)]);out.push({depth,lambda,m,orders,energy:x.sum*y.sum,zero:orderPower(x.power,0)*orderPower(y.power,0)})}}
const a=axis(phase(TARGET,LAMBDA[1]));
console.log(JSON.stringify({rows:out,target:{depth:TARGET,zero:orderPower(a.power,0),first:orderPower(a.power,1),second:orderPower(a.power,2)},flat:FLAT.sum}));

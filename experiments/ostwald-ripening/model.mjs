// Dimensionless dilute diffusion-limited Ostwald ripening.
// q = R^3, t = K t_phys/R0^3; dq/dt=3(R/Rc-1), Rc arithmetic mean.
export function seeded(seed){let x=seed>>>0;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
export function initial(seed=44,n=72){if(!Number.isInteger(n)||n<2||n>10000)throw Error('count');const rng=seeded(seed);return Array.from({length:n},()=> (.45+1.1*rng())**3)}
export function rates(q,active){const r=active.map(i=>Math.cbrt(Math.max(0,q[i]))), rc=r.reduce((a,b)=>a+b,0)/r.length;return r.map(x=>3*(x/rc-1))}
export function solve(q0,{duration=18,dt=.01,sample=.05}={}){
 if(!q0.length||q0.some(q=>!Number.isFinite(q)||q<0)||!q0.some(q=>q>0)||![duration,dt,sample].every(x=>Number.isFinite(x)&&x>0))throw Error('bad input');
 let q=q0.slice(),active=q.map((x,i)=>x>0?i:-1).filter(i=>i>=0),t=0,events=[],frames=[{t,q:q.slice()}],steps=0;
 const M=q.reduce((a,b)=>a+b,0);
 function trial(h,f){const mid=q.slice();active.forEach((i,j)=>mid[i]+=h*f[j]/2);if(active.some(i=>mid[i]<0))return null;const g=rates(mid,active);let next=q.slice();active.forEach((i,j)=>next[i]+=h*g[j]);return next}
 for(let k=1;;k++){const target=Math.min(k*sample,duration);
 while(t<target-1e-13&&active.length>1){
   if(++steps>5e6)throw Error('step bound');
   const f=rates(q,active);let h=Math.min(dt,target-t);
   // Keep all midpoint states positive. Event detection is on the midpoint endpoint.
   for(let j=0;j<active.length;j++)if(f[j]<0)h=Math.min(h,1.9*q[active[j]]/-f[j]);
   let next=trial(h,f);
   if(!next)throw Error('bad midpoint');
   if(active.some(i=>next[i]<=0)){
    let lo=0,hi=h;
    for(let j=0;j<52;j++){const m=(lo+hi)/2,v=trial(m,f);if(v&&active.every(i=>v[i]>0))lo=m;else hi=m}
    h=hi;next=trial(h,f);if(!next)throw Error('event midpoint');
    const dying=active.filter(i=>next[i]<=Math.max(1,M)*2e-14);
    if(!dying.length)throw Error('missed event');
    // Remove only event root roundoff, never renormalize the survivor population.
    for(const i of dying){next[i]=0;events.push({t:t+h,i})}
    active=active.filter(i=>!dying.includes(i));frames.push({t:t+h,q:next.slice()})
   }
   if(h<=0||t+h===t)throw Error('step underflow');
   q=next;t+=h;
 }
 t=target;if(target-frames.at(-1).t>1e-12)frames.push({t,q:q.slice()});else frames[frames.length-1]={t,q:q.slice()};
 if(target===duration)break;
 }
 return {frames,events,steps,M};
}
export function at(sim,t){let a=0,b=sim.frames.length-1;while(b-a>1){let m=(a+b)>>1;if(sim.frames[m].t<t)a=m;else b=m}const p=sim.frames[a],n=sim.frames[b],u=Math.max(0,Math.min(1,(t-p.t)/(n.t-p.t)));return p.q.map((q,i)=>q+(n.q[i]-q)*u)}
export function stats(q){const r=q.filter(x=>x>0).map(Math.cbrt);return {count:r.length,volume:q.reduce((a,b)=>a+b,0),area:r.reduce((s,x)=>s+x*x,0),mean:r.reduce((s,x)=>s+x,0)/r.length,volumeMeanRadius:Math.cbrt(q.reduce((a,b)=>a+b,0)/r.length)}}

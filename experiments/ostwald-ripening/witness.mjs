import {seeded,initial,solve,stats,at} from './model.mjs';
export const DURATION=18,SEED=44;
export function witness(seed=SEED){const q=initial(seed),sim=solve(q,{duration:DURATION,dt:.005,sample:.035}),maxR=q.map((_,i)=>Math.cbrt(Math.max(...sim.frames.map(f=>f.q[i]))));
 const rng=seeded(seed^0x32abcd),order=q.map((_,i)=>i).sort((a,b)=>maxR[b]-maxR[a]);let pos=Array(q.length);const final=sim.frames.at(-1).q;
 // Place all centres independently of growth time with clearance at maximum radii.
 for(const i of order){let p;for(let k=0;k<20000;k++){let v=[(rng()-.5)*29,(rng()-.5)*17,(rng()-.5)*10];if(pos.every((s,j)=>!s||Math.hypot(...s.map((x,a)=>x-v[a]))>maxR[i]+maxR[j]+.45&&(!(final[i]>0&&final[j]>0)||Math.hypot(s[0]-v[0],s[1]-v[1])>maxR[i]+maxR[j]+.45))){p=v;break}}if(!p)throw Error('packing failed');pos[i]=p}
 return {q,sim,pos,maxR}
}

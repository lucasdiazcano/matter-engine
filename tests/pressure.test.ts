import {describe,expect,it} from 'vitest';
import {InkSimulation} from '../packages/fluids/src/index';

function fixture(n:number, pattern:'checker'|'sine'|'constant'|'mixed'){
 const sim=new InkSimulation({size:n});
 sim.velocity.fill(0);
 for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const i=3*(x+n*(y+n*z)),w=2*Math.PI/n;
   sim.velocity[i]=.01*(pattern==='checker'?(-1)**(x+y+z):pattern==='sine'?Math.sin(w*x):pattern==='mixed'?Math.sin(w*x)+.3*Math.cos(4*w*y+2*w*x):1);
   if(pattern==='mixed')sim.velocity[i+2]=.02*Math.cos(3*w*z-2*w*x+w*y);
 }
 return sim;
}
describe('periodic pressure projection',()=>{
 for(const n of [23,24])for(const pattern of ['sine','mixed'] as const){
   it(`projects ${pattern} at ${n}³`,()=>{
     const sim=fixture(n,pattern);
     sim.project();
     const m=sim.inspect();
     expect(m.divergenceBefore).toBeGreaterThan(.01);
     expect(m.divergenceAfter).toBeLessThan(m.divergenceBefore*1e-5);
     expect(m.pressureIterations).toBeLessThanOrEqual(32);
   });
 }
 it('removes the even Nyquist mode which undamped Jacobi stalls on',()=>{
   const sim=fixture(24,'checker');sim.project(32);
   expect(sim.inspect().divergenceAfter).toBeLessThan(1e-6);
   expect(sim.inspect().pressureIterations).toBe(1);
 });
 it('preserves constant velocity and resets diagnostics',()=>{
   const sim=fixture(23,'constant'),original=sim.velocity.slice();
   sim.project();expect(sim.velocity).toEqual(original);
   expect(sim.inspect().pressureIterations).toBe(0);
   sim.step(1/30);sim.reset();expect(sim.inspect().time).toBe(0);
   expect(sim.inspect().divergenceAfter).toBe(0);
 });
 it('leaves finite nonnegative dye through 30 steps',()=>{
   const sim=new InkSimulation({size:16});
   for(let i=0;i<30;i++)sim.step(1/30);
   expect(sim.density.every(v=>Number.isFinite(v)&&v>=0)).toBe(true);
   expect(sim.inspect().densityMass).toBeGreaterThan(0);
 });
});

import {describe,it,expect} from 'vitest';
import {PigmentTransport} from '../packages/fluids/src/pigment';
import {InkSimulation} from '../packages/fluids/src/index';
const mass=(d:Float32Array,c:number)=>d.reduce((s,v,i)=>s+(i%4===c?v:0),0);
describe('bounded conservative scalar transport',()=>{
 it('conserves all three channels over periodic wraps at high CFL',()=>{
  const n=12,p=new PigmentTransport(n),d=new Float32Array(4*n**3),u=new Float32Array(3*n**3);
  for(let i=0;i<n**3;i++){u[3*i]=.63;u[3*i+1]=-.34;u[3*i+2]=.43;d[4*i]=i%7===0?1:0;d[4*i+1]=i%13===0?.5:0;d[4*i+2]=i%11===0?.25:0;}
  const before=[0,1,2].map(c=>mass(d,c));
  for(let k=0;k<80;k++)expect(p.advance(d,u,1/15,.0003)).toBeGreaterThan(1);
  for(let c=0;c<3;c++)expect(Math.abs(mass(d,c)/before[c]-1)).toBeLessThan(2e-6);
  expect(d.every(x=>Number.isFinite(x)&&x>=0)).toBe(true);
 });
 it('preserves constant concentration for a solenoidal variable face field',()=>{
  const n=9,p=new PigmentTransport(n),d=new Float32Array(4*n**3),u=new Float32Array(3*n**3);
  for(let i=0;i<n**3;i++){d[4*i]=.5;d[4*i+1]=.25;d[4*i+2]=.125;u[3*i]=.24*Math.sin(Math.floor(i/n)%n);u[3*i+1]=.13*Math.cos(i%n);}
  const initial=d.slice();p.advance(d,u,.2,.003);expect(d).toEqual(initial);
 });
 it('preserves per-pigment mass after real projected-velocity steps',()=>{
  const sim=new InkSimulation({size:16,pigmentMode:'conservative'});
  const before=[0,1,2].map(c=>mass(sim.density,c));
  for(let k=0;k<60;k++)sim.step(1/30);
  for(let c=0;c<3;c++)expect(Math.abs(mass(sim.density,c)/before[c]-1)).toBeLessThan(2e-6);
  expect(sim.density.every(v=>Number.isFinite(v)&&v>=0)).toBe(true);
 });
});
it('deposits the same integrated mass at periodic boundaries and multiple resolutions',()=>{
 for(const n of [12,20,32]){
  const sim=new InkSimulation({size:n});
  sim.density.fill(0);
  sim.injectMass(.99,.02,.5,2,.007,.05);
  expect(Math.abs(mass(sim.density,2)/n**3-.007)).toBeLessThan(1e-9);
  expect(sim.density[4*(0+n*(0+n*Math.round(n*.5)))+2]).toBeGreaterThan(0);
 }
});
it('improves translation accuracy vs linear semi-Lagrangian sampling on a periodic smooth wave',()=>{
 const n=20,p=new PigmentTransport(n),d=new Float32Array(4*n**3),u=new Float32Array(3*n**3);
 const v=.18,dt=1/30,steps=75,k=2*Math.PI/n;
 for(let i=0;i<n**3;i++){d[i*4]=.5+.4*Math.cos(k*(i%n));u[i*3]=v;}
 const initial=d.slice(),legacy=d.slice(),tmp=d.slice(),shift=v*dt*n;
 // Constant x velocity and no physical diffusion, so this is the previous
 // trilinear backtrace reduced to its exact one-dimensional linear stencil.
 for(let s=0;s<steps;s++){
  p.advance(d,u,dt,0);
  for(let i=0;i<n**3;i++){
   const j=i%n===0?i+n-1:i-1;tmp[4*i]=(1-shift)*legacy[4*i]+shift*legacy[4*j];
  }
  legacy.set(tmp);
 }
 let oldError=0,newError=0;
 for(let i=0;i<n**3;i++){
  const truth=.5+.4*Math.cos(k*(i%n)-2*Math.PI*v*dt*steps);
  oldError+=(legacy[4*i]-truth)**2;newError+=(d[4*i]-truth)**2;
 }
 expect(newError).toBeLessThan(oldError*.35);
 expect(Math.abs(mass(initial,0)-mass(d,0))).toBeLessThan(.001);
});

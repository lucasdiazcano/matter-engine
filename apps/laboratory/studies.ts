import {InkSimulation} from '../../packages/fluids/src/index';

/** Two shaped initial ink streams, not a simulated nozzle boundary. The
 * subsequent flow is the same solver used by the baseline preset. */
export function resetStudy(sim:InkSimulation,study:'streams'|'baseline'|'jets'):void {
  sim.reset();
  if(study==='baseline')return;
  sim.density.fill(0);
  sim.velocity.fill(0);
  const n=sim.size;
  for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*(x+n*(y+n*z)),w=2*Math.PI/n;
    // Continuous solenoidal swirl: each component is independent of its
    // own coordinate, so discrete periodic divergence starts at zero.
    sim.velocity[i]=.145*Math.sin(y*w)*Math.cos(z*w);
    sim.velocity[i+1]=-.19*Math.sin(x*w)*Math.cos(z*w);
    sim.velocity[i+2]=.115*Math.sin(x*w+y*w);
  }
  if(study==='jets')return;
  for(let s=0;s<15;s++){
    const t=s/14, angle=1.38*Math.PI*t;
    const v=t*(1-t)*4;
    sim.inject(.41+.16*Math.sin(angle),.76-.49*t,.49+.12*Math.cos(angle),0,.47+.25*v,[0,0,0]);
    sim.inject(.53+.16*Math.sin(angle-1.8),.76-.49*t,.52+.14*Math.cos(angle-1.8),2,.43+.24*v,[0,0,0]);
    if(s>=4&&s<=9)sim.inject(.49+.08*Math.sin(angle-.8),.76-.49*t,.43+.07*Math.cos(angle),1,.13,[0,0,0]);
  }
}

// Two prescribed moving sources. Integrated pigment charge is independent
// of grid resolution and timestep; not a resolved nozzle or injection jet.
export function feedStudy(sim:InkSimulation,t:number,dt:number):void{
  if(t>=2.0)return;
  const active=Math.min(dt,2-t);
  const radius=Math.max(.044,.5/sim.size);
  for(const c of [0,2] as const){
    const a=t*2.3+(c===0?0:Math.PI);
    sim.injectMass(.5+.105*Math.cos(a),.76,.5+.105*Math.sin(a),c,.004*active,radius);
  }
}

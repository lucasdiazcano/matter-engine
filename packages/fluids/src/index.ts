import {sample, seededRandom} from '../../math/src/index';
import {PeriodicPressure} from './pressure';
import {PigmentTransport} from './pigment';
export interface InkParameters { viscosity:number; diffusion:number; buoyancy:number; vorticity:number }
/** CPU periodic-cube research solver. Density is RGBA: three pigments and their sum. */
export class InkSimulation {
  readonly size:number; readonly density:Float32Array; readonly velocity:Float32Array;
  readonly pressure:Float32Array; readonly divergence:Float32Array;
  parameters:InkParameters={viscosity:0.0001,diffusion:0.00002,buoyancy:0.12,vorticity:0.15};
  private scratch:Float32Array; private pigmentTransport?:PigmentTransport; private pigmentMode:'legacy'|'conservative'; private pressureSolver:PeriodicPressure; private sweeps=0; private time=0;
  private before=0; private after=0;
  constructor({size=24,seed=9472,pigmentMode='legacy'}:{size?:number;seed?:number;pigmentMode?:'legacy'|'conservative'}={}) {
    if(!Number.isInteger(size)||size<8||size>48) throw new RangeError('Grid size must be 8–48');
    this.size=size; this.pigmentMode=pigmentMode; if(pigmentMode==='conservative')this.pigmentTransport=new PigmentTransport(size); const cells=size**3;
    this.density=new Float32Array(cells*4); this.velocity=new Float32Array(cells*3);
    this.pressure=new Float32Array(cells); this.divergence=new Float32Array(cells);
    this.pressureSolver=new PeriodicPressure(size); this.scratch=new Float32Array(cells*4); this.reset(seed);
  }
  private index(x:number,y:number,z:number):number {const n=this.size;return (x+n)%n+n*((y+n)%n+n*((z+n)%n));}
  /** Restore reproducible pigment clouds and smooth vortical initial velocity. */
  reset(seed=9472):void {
    if(!Number.isFinite(seed)) throw new RangeError('Finite seed required');
    this.time=this.before=this.after=this.sweeps=0; this.divergence.fill(0); this.density.fill(0); this.velocity.fill(0); this.pressure.fill(0);
    const random=seededRandom(seed), phase=random()*Math.PI*2,n=this.size;
    for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++) {
      const i=this.index(x,y,z)*3, k=2*Math.PI/n;
      this.velocity[i]=0.065*Math.sin(y*k+phase)*Math.cos(z*k);
      this.velocity[i+1]=0.045*Math.sin(z*k+phase)*Math.cos(x*k);
      this.velocity[i+2]=0.065*Math.sin(x*k+phase)*Math.cos(y*k);
    }
    for(let c=0;c<3;c++) for(let j=0;j<6;j++) this.inject(0.30+c*0.19+(random()-.5)*.1,.60+(random()-.5)*.18,.5+(random()-.5)*.18,c as 0|1|2,0.65);
  }
  setPigmentMode(mode:'legacy'|'conservative'):void{
    this.pigmentMode=mode;
    this.pigmentTransport=mode==='conservative'?(this.pigmentTransport??new PigmentTransport(this.size)):undefined;
  }
  /** Apply finite physical coefficients; vorticity controls artistic solenoidal forcing. */
  configure(params:Partial<InkParameters>):void {
    for(const [key,value] of Object.entries(params)) {
      if(!(key in this.parameters)||!Number.isFinite(value)||value<0||value>2) throw new RangeError('Coefficients must lie in [0,2]');
    }
    Object.assign(this.parameters,params);
  }
  /** Deposit a Gaussian pigment source and optional velocity impulse in unit-cube coordinates. */
  inject(x:number,y:number,z:number,pigment:0|1|2,amount:number,force:readonly number[]=[0,-.025,0]):void {
    if(![x,y,z,amount,...force].every(Number.isFinite)||![0,1,2].includes(pigment)||amount<0||force.length!==3) throw new RangeError('Invalid injection');
    const n=this.size;
    for(let k=0;k<n;k++)for(let j=0;j<n;j++)for(let i=0;i<n;i++) {
      const r=(i/n-x)**2+(j/n-y)**2+(k/n-z)**2, w=Math.exp(-r/0.003); if(w<.0001) continue;
      const q=this.index(i,j,k);this.density[q*4+pigment]!+=w*amount;
      for(let c=0;c<3;c++) this.velocity[q*3+c]!+=w*force[c]!;
    }
    this.updateAlpha();
  }
  /** Deposit a prescribed integrated pigment mass in unit-cube units, on a
   * periodic Gaussian kernel. Radius is the Gaussian standard deviation.
   * This is a scalar source, not a solved physical nozzle boundary. */
  injectMass(x:number,y:number,z:number,pigment:0|1|2,mass:number,radius:number):void {
    if(![x,y,z,mass,radius].every(Number.isFinite)||mass<0||radius<1/this.size/2||radius>.25||![0,1,2].includes(pigment))throw new RangeError('Invalid mass source');
    const n=this.size;
    const wrap=(v:number)=>v-Math.round(v);
    let total=0;
    for(let k=0;k<n;k++)for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const r=(wrap(i/n-x)**2+wrap(j/n-y)**2+wrap(k/n-z)**2)/(2*radius*radius);
      const w=r<12.5?Math.exp(-r):0;
      this.scratch[4*this.index(i,j,k)]=w;total+=w;
    }
    const scale=mass*n**3/total;
    for(let i=0;i<n**3;i++)this.density[i*4+pigment]+=this.scratch[4*i]*scale;
    this.updateAlpha();
  }
  private updateAlpha():void {for(let i=0;i<this.size**3;i++)this.density[i*4+3]=this.density[i*4]!+this.density[i*4+1]!+this.density[i*4+2]!;}
  private divergenceRms():number {
    let total=0;const n=this.size;
    for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++) {
      const i=this.index(x,y,z),u=this.velocity;
      const d=n*(u[i*3]!-u[this.index(x-1,y,z)*3]!+u[i*3+1]!-u[this.index(x,y-1,z)*3+1]!+u[i*3+2]!-u[this.index(x,y,z-1)*3+2]!);
      this.divergence[i]=d;total+=d*d;
    }return Math.sqrt(total/n**3);
  }
  /** Matched backward divergence / forward gradient periodic pressure projection. */
  project(iterations=32):void {
    const n=this.size;
    this.before=this.divergenceRms();
    this.sweeps=this.pressureSolver.solve(this.divergence,this.pressure,iterations);
    for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++) {
      const i=this.index(x,y,z),p=this.pressure;
      this.velocity[i*3]!-=n*(p[this.index(x+1,y,z)]!-p[i]!);
      this.velocity[i*3+1]!-=n*(p[this.index(x,y+1,z)]!-p[i]!);
      this.velocity[i*3+2]!-=n*(p[this.index(x,y,z+1)]!-p[i]!);
    }this.after=this.divergenceRms();
  }
  private transport(data:Float32Array,channels:number,dt:number,diffusion:number):void {
    const n=this.size, a=Math.min(1/6,diffusion*dt*n*n);
    for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++) {
      const i=this.index(x,y,z),u=this.velocity,px=x-dt*n*u[i*3]!,py=y-dt*n*u[i*3+1]!,pz=z-dt*n*u[i*3+2]!;
      for(let c=0;c<channels;c++) {
        const center=sample(data,n,channels,px,py,pz,c);
        const sum=sample(data,n,channels,px+1,py,pz,c)+sample(data,n,channels,px-1,py,pz,c)+sample(data,n,channels,px,py+1,pz,c)+sample(data,n,channels,px,py-1,pz,c)+sample(data,n,channels,px,py,pz+1,c)+sample(data,n,channels,px,py,pz-1,c);
        this.scratch[i*channels+c]=(1-6*a)*center+a*sum;
      }
    }data.set(this.scratch.subarray(0,data.length));
  }
  /** Advance by a bounded timestep, using stable diffusion weights and projected velocity. */
  step(dt:number):void {
    if(!Number.isFinite(dt)||dt<=0||dt>1/15)throw new RangeError('dt must be in (0,1/15]');
    const n=this.size,p=this.parameters;this.time+=dt;
    this.transport(this.velocity,3,dt,p.viscosity);
    for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++) {
      const i=this.index(x,y,z),k=2*Math.PI/n;
      this.velocity[i*3]!+=dt*p.vorticity*.08*Math.sin(y*k+this.time)*Math.cos(z*k);
      this.velocity[i*3+1]!-=dt*p.buoyancy*this.density[i*4+3]!*.08;
      this.velocity[i*3+2]!+=dt*p.vorticity*.08*Math.cos(x*k-this.time)*Math.sin(y*k);
    }
    this.project();if(this.pigmentTransport)this.pigmentTransport.advance(this.density,this.velocity,dt,p.diffusion);else this.transport(this.density,4,dt,p.diffusion);this.updateAlpha();
  }
  /** Actual scalar diagnostics; memory excludes renderer allocations. */
  inspect() {let mass=0,maxVelocity=0;for(let i=0;i<this.size**3;i++){mass+=this.density[i*4+3]!;maxVelocity=Math.max(maxVelocity,Math.hypot(this.velocity[i*3]!,this.velocity[i*3+1]!,this.velocity[i*3+2]!));}return {time:this.time,densityMass:mass/this.size**3,maxVelocity,divergenceBefore:this.before,divergenceAfter:this.after,pressureIterations:this.sweeps,pigmentMode:this.pigmentMode,memoryBytes:(this.pigmentTransport?.memoryBytes??0)+this.density.byteLength+this.velocity.byteLength+this.pressure.byteLength+this.divergence.byteLength+this.pressureSolver.memoryBytes+this.scratch.byteLength};}
}

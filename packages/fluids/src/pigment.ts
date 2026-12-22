/** Periodic finite-volume passive-scalar transport on the pressure solver's
 * face-velocity grid: v[3*i+a] is flux velocity at i's positive axis face.
 * Limited linear reconstruction + SSPRK2. RGB totals are conserved; alpha
 * is derived by the caller. No density renormalization or positivity clamp.
 */
function mc(l:number,r:number):number {
  if(l*r<=0)return 0;
  return Math.sign(l)*Math.min(2*Math.abs(l),2*Math.abs(r),.5*Math.abs(l+r));
}
export class PigmentTransport {
  private readonly plus:Int32Array;
  private readonly minus:Int32Array;
  private readonly stage:Float64Array;
  private readonly next:Float64Array;
  readonly cells:number;
  constructor(readonly n:number){
    if(!Number.isInteger(n)||n<8||n>48)throw new RangeError('Grid size must be 8–48');
    const N=this.cells=n**3;
    this.plus=new Int32Array(3*N);this.minus=new Int32Array(3*N);
    this.stage=new Float64Array(4*N);this.next=new Float64Array(4*N);
    for(let i=0;i<N;i++){
      const x=i%n,y=Math.floor(i/n)%n,z=Math.floor(i/(n*n));
      for(let a=0;a<3;a++){
        const p=[x,y,z][a],stride=n**a;
        this.plus[3*i+a]=i+(p===n-1?1-n:1)*stride;
        this.minus[3*i+a]=i+(p===0?n-1:-1)*stride;
      }
    }
  }
  get memoryBytes(){return this.plus.byteLength+this.minus.byteLength+this.stage.byteLength+this.next.byteLength;}
  private euler(src:Float32Array|Float64Array,out:Float64Array,u:Float32Array,h:number,diff:number){
    out.set(src);
    const n=this.n,adv=h*n,mu=h*diff*n*n;
    for(let i=0;i<this.cells;i++)for(let a=0;a<3;a++){
      const f=3*i+a,j=this.plus[f],v=u[f],im=this.minus[f],jp=this.plus[3*j+a];
      for(let c=0;c<3;c++){
        const l=src[4*i+c],r=src[4*j+c];
        const state=v>=0?l+.5*mc(l-src[4*im+c],r-l):r-.5*mc(r-l,src[4*jp+c]-r);
        const flux=adv*v*state+mu*(l-r);
        out[4*i+c]-=flux;out[4*j+c]+=flux;
      }
    }
  }
  advance(dye:Float32Array,u:Float32Array,dt:number,diff:number){
    if(dye.length!==4*this.cells||u.length!==3*this.cells||!Number.isFinite(dt)||dt<=0||!Number.isFinite(diff)||diff<0)throw new RangeError('Invalid scalar transport');
    if(!u.every(Number.isFinite))throw new RangeError('Nonfinite face velocity');
    let maxOut=0;
    for(let i=0;i<this.cells;i++){
      let out=0;
      for(let a=0;a<3;a++)out+=Math.max(0,u[3*i+a])+Math.max(0,-u[3*this.minus[3*i+a]+a]);
      maxOut=Math.max(maxOut,out);
    }
    // Every nonnegative face reconstruction is <= 2 * donor. This
    // bounds each Euler-stage loss by 2*n*h*out + 6*D*n²*h <= .9.
    const count=Math.max(1,Math.ceil(dt*(2*this.n*maxOut+6*diff*this.n*this.n)/.9));
    if(count>1024)throw new RangeError('Scalar CFL exceeds substep budget');
    const h=dt/count;
    for(let s=0;s<count;s++){
      this.euler(dye,this.stage,u,h,diff);
      this.euler(this.stage,this.next,u,h,diff);
      for(let i=0;i<this.cells;i++)for(let c=0;c<3;c++){
        const k=i*4+c;dye[k]=.5*(dye[k]+this.next[k]);
      }
    }
    return count;
  }
}

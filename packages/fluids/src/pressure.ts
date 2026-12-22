/** Matrix-free CG for the negative 7-point periodic Laplacian, without n².
 * The caller projects the RHS onto the mean-zero subspace, where A is SPD.
 * No dense matrix, no per-iteration allocations; even and odd grids agree.
 */
export class PeriodicPressure {
  private r:Float64Array;
  private d:Float64Array;
  private q:Float64Array;
  private p:Float64Array;
  private plus:Int32Array;
  private minus:Int32Array;
  constructor(private readonly n:number) {
    this.r=new Float64Array(n**3); this.d=new Float64Array(n**3);
    this.q=new Float64Array(n**3); this.p=new Float64Array(n**3);
    this.plus=Int32Array.from({length:n},(_,i)=>((i+1)%n)-i);
    this.minus=Int32Array.from({length:n},(_,i)=>((i+n-1)%n)-i);
  }

  get memoryBytes():number {
    return this.r.byteLength+this.d.byteLength+this.q.byteLength+this.p.byteLength+this.plus.byteLength+this.minus.byteLength;
  }

  solve(div:Float32Array, output:Float32Array, cap:number):number {
    const {n,r,d,q,p,plus,minus}=this, n2=n*n, count=n**3;
    if(!Number.isInteger(cap)||cap<0||cap>512)throw new RangeError('Pressure cap must be an integer in [0,512]');
    let mean=0;
    for(let i=0;i<count;i++)mean+=div[i];
    mean/=count;
    let rr=0;
    for(let i=0;i<count;i++){
      r[i]=d[i]=(mean-div[i])/n2; p[i]=0;
      rr+=r[i]*r[i];
    }
    const stop=Math.max(rr*1e-12,1e-34);
    let iter=0;
    while(iter<cap&&rr>stop) {
      let dq=0;
      for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const i=x+n*y+n2*z;
        const v=6*d[i]-d[i+minus[x]]-d[i+plus[x]]
            -d[i+n*minus[y]]-d[i+n*plus[y]]
            -d[i+n2*minus[z]]-d[i+n2*plus[z]];
        q[i]=v; dq+=d[i]*v;
      }
      if(!(dq>0)||!Number.isFinite(dq))break;
      const a=rr/dq;
      let next=0;
      for(let i=0;i<count;i++){
        p[i]+=a*d[i];r[i]-=a*q[i];next+=r[i]*r[i];
      }
      iter++;
      if(!(next>stop))break;
      const b=next/rr;
      for(let i=0;i<count;i++)d[i]=r[i]+b*d[i];
      rr=next;
    }
    output.set(p);
    return iter;
  }
}

/** Orthographic Beer–Lambert projection of the actual 3D concentration grid.
 * No GPU, no additional simulation or prerecorded imagery. No directional
 * shadows/scattering: this diagnostic view is not the 3D volume renderer. */
export function projectPigment(density: Float32Array, n: number, rgba: Uint8ClampedArray): void {
  if (density.length !== 4*n**3 || rgba.length !== 4*n*n) throw new RangeError('Invalid projection buffers');
  const toLinear=(v:number)=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
  const ds=1/n, bg=[8,13,21].map(v=>toLinear(v/255));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    let t=1, r=0,g=0,b=0;
    for(let z=n-1;z>=0;z--){
      const i=4*(x+n*(y+n*z));
      const a=Math.max(0,density[i]!),c=Math.max(0,density[i+1]!),d=Math.max(0,density[i+2]!);
      const total=a+c+d;
      if(total===0)continue;
      const opacity=-Math.expm1(-10*total*ds),w=t*opacity/total;
      r+=w*(.85*a+.82*c+.025*d);g+=w*(.045*a+.91*c+.55*d);b+=w*(.23*a+.94*c+.72*d);
      t*=1-opacity;if(t<.005)break;
    }
    const o=4*(x+n*(n-1-y));
    const srgb=(v:number)=>255*Math.min(1,Math.max(0,v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055));
    rgba[o]=srgb(r+t*bg[0]!);rgba[o+1]=srgb(g+t*bg[1]!);rgba[o+2]=srgb(b+t*bg[2]!);rgba[o+3]=255;
  }
}

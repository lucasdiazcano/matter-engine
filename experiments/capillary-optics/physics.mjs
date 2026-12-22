const dirs=Array.from({length:4096},(_,i)=>{const y=1-2*(i+.5)/4096,r=Math.sqrt(1-y*y),a=i*2.399963229728653;return [r*Math.cos(a),y,r*Math.sin(a)]});
export function capillary(t){
 // Rayleigh-Lamb ratio sqrt(l(l-1)(l+2)/8), l=2/3; time is slowed
 // and amplitude exaggerated for visual clarity, not exact fluid dynamics.
 const m=[.195*Math.cos(t*2.3),.16*Math.sin(t*2.3),.10*Math.sin(t*2.3+.3),.125*Math.sin(t*2.3*Math.sqrt(30/8)+.9)]; const h=[.095*Math.cos(t*2.3*Math.sqrt(30/8)+.3),.072*Math.cos(t*2.3*Math.sqrt(72/8)+1.1)];
 let sum=0;
 for(const [x,y,z] of dirs){
 const r=1+m[0]*(x*x-y*y)+m[1]*2*x*y+m[2]*(3*z*z-1)/2+m[3]*x*(x*x-3*z*z)+h[0]*y*(y*y-3*z*z)+h[1]*(x*x*x*x-6*x*x*y*y+y*y*y*y);
 sum+=r*r*r;
 }
 return {m,h,r:Math.cbrt(dirs.length/sum)};
}

export const referenceDirections=dirs;

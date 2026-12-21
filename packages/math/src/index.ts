/** Deterministic non-cryptographic PRNG for procedural initial conditions. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => { state = (Math.imul(1664525, state) + 1013904223) >>> 0; return state / 4294967296; };
}
/** Trilinear sample in a periodic unit cube, with interleaved channels. */
export function sample(data: Float32Array, n: number, channels: number, x: number, y: number, z: number, c: number): number {
  const a = Math.floor(x), b = Math.floor(y), d = Math.floor(z);
  const fx=x-a, fy=y-b, fz=z-d;
  let value=0;
  for(let dz=0;dz<2;dz++) for(let dy=0;dy<2;dy++) for(let dx=0;dx<2;dx++) {
    const ix=((a+dx)%n+n)%n, iy=((b+dy)%n+n)%n, iz=((d+dz)%n+n)%n;
    value += data[(ix+n*(iy+n*iz))*channels+c]!*(dx?fx:1-fx)*(dy?fy:1-fy)*(dz?fz:1-fz);
  }
  return value;
}

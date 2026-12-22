// Reuse the actual private Matter Engine solver, not a reimplementation.
import {build} from 'esbuild';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../../',import.meta.url)),out=fileURLToPath(new URL('./',import.meta.url));
const work=await mkdtemp(join(tmpdir(),'matter-resolved-'));
try {
 const result=await build({entryPoints:[join(base,'packages/fluids/src/index.ts')],bundle:true,platform:'node',format:'esm',write:false});
 const entry=join(work,'solver.mjs');await writeFile(entry,result.outputFiles[0].contents);
 const {InkSimulation}=await import(pathToFileURL(entry).href);
 const n=24,dt=1/30,steps=72,sim=new InkSimulation({size:n,pigmentMode:'conservative'}),raw=await readFile(join(out,'coarse-density.f32'));
 if(raw.byteLength!==n**3*4*4)throw Error('Unexpected density file');
 sim.density.set(new Float32Array(raw.buffer,raw.byteOffset,raw.byteLength/4));
 sim.configure({viscosity:.00007,diffusion:.00001,buoyancy:.025,vorticity:0});
 const w=2*Math.PI;
 // A pair of face-sampled Taylor-Green vortices and solenoidal ABC
 // contribution. No per-frame prescribed force apart from buoyancy.
 for(let k=0;k<n;k++)for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const q=3*(i+n*(j+n*k));
  const x=w*(i/n-.23),y=w*(j/n-.31),z=w*(k/n-.19),h=w/(2*n);
  sim.velocity[q]=.18*Math.sin(x+h)*Math.cos(y)*Math.cos(z)+.09*Math.sin(z)+.06*Math.cos(y);
  sim.velocity[q+1]=-.18*Math.cos(x)*Math.sin(y+h)*Math.cos(z)+.085*Math.sin(x)+.07*Math.cos(z);
  sim.velocity[q+2]=.075*Math.sin(y)+.07*Math.cos(x);
 }
 if(process.argv.includes('--localized')){
  // Periodic backward discrete curl. The commute of the same backward
  // differences makes discrete divergence identically zero up to rounding.
  const A=new Float64Array(n**3*3),idx=(x,y,z)=>((x+n)%n)+n*(((y+n)%n)+n*((z+n)%n));
  const gauss=(x,y,z,cx,cy,cz,sx,sy,sz)=>Math.exp(-(((x-cx)/sx)**2+((y-cy)/sy)**2+((z-cz)/sz)**2));
  for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let i=3*idx(x,y,z),a=x/n,b=y/n,c=z/n;
   A[i]=.018*gauss(a,b,c,.52,.39,.50,.25,.20,.20);
   A[i+1]=-.016*gauss(a,b,c,.56,.57,.52,.20,.25,.20);
   A[i+2]=.024*gauss(a,b,c,.40,.53,.52,.21,.21,.26)-.022*gauss(a,b,c,.63,.47,.48,.19,.20,.28);
  }
  for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let i=3*idx(x,y,z),xm=3*idx(x-1,y,z),ym=3*idx(x,y-1,z),zm=3*idx(x,y,z-1);
   sim.velocity[i]=n*(A[i+2]-A[ym+2]-A[i+1]+A[zm+1]);
   sim.velocity[i+1]=n*(A[i]-A[zm]-A[i+2]+A[xm+2]);
   sim.velocity[i+2]=n*(A[i+1]-A[xm+1]-A[i]+A[ym]);
  }
 }
 sim.project();
 const u=new Float32Array((steps+1)*n**3*3),m=[];
 function snap(k){u.set(sim.velocity,k*n**3*3);m.push(sim.inspect());}
 snap(0);
 const start=performance.now();for(let k=1;k<=steps;k++){sim.step(dt);snap(k)}
 await writeFile(join(out,'velocity.f32'),Buffer.from(u.buffer));await writeFile(join(out,'velocity.json'),JSON.stringify({n,dt,steps,ms:performance.now()-start,diagnostics:m},null,2));
 console.log({initial:m[0],final:m.at(-1),ms:performance.now()-start});
}finally{await rm(work,{force:true,recursive:true});}

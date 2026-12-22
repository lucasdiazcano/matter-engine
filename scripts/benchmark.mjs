import {build} from 'esbuild';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {fileURLToPath} from 'node:url';

const dir=await mkdtemp(join(tmpdir(),'matter-bench-'));
try{
 const entry=fileURLToPath(new URL('../packages/fluids/src/index.ts',import.meta.url));
 const result=await build({entryPoints:[entry],bundle:true,platform:'node',format:'esm',write:false});
 const module=join(dir,'bench.mjs');
 await writeFile(module,result.outputFiles[0].contents);
 const {InkSimulation}=await import(pathToFileURL(module).href);
 const rows=[];
 for(const n of [23,24])for(const mode of ['alternating','sine','ink24']){
  const sim=new InkSimulation({size:n});
  const timings=[];
  for(let sample=0;sample<7;sample++){
    sim.reset();
    if(mode!=='ink24'){
      sim.velocity.fill(0);
      for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        sim.velocity[3*(x+n*(y+n*z))]=.01*(mode==='alternating'?(-1)**(x+y+z):Math.sin(2*Math.PI*x/n));
      }
    }
    const start=performance.now();
    if(mode==='ink24')for(let k=0;k<24;k++)sim.step(1/30);
    else sim.project(32);
    if(sample>=2)timings.push(performance.now()-start);
  }
  rows.push({size:n,mode,medianMs:timings.sort((a,b)=>a-b)[2],...sim.inspect()});
 }
 console.log(JSON.stringify({node:process.version,rows},null,2));
}finally{await rm(dir,{force:true,recursive:true});}

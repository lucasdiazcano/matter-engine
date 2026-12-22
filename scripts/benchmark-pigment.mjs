import {build} from 'esbuild';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const dir=await mkdtemp(join(tmpdir(),'matter-pigment-'));
try{
 const root=fileURLToPath(new URL('../',import.meta.url));
 const result=await build({stdin:{contents:"export {InkSimulation} from './packages/fluids/src/index'; export {resetStudy,feedStudy} from './apps/laboratory/studies';",resolveDir:root,loader:'ts'},bundle:true,platform:'node',format:'esm',write:false});
 const module=join(dir,'bench.mjs');
 await writeFile(module,result.outputFiles[0].contents);
 const {InkSimulation,resetStudy,feedStudy}=await import(pathToFileURL(module).href);
 const results=[];
 for(const n of [20,28])for(const mode of ['legacy','conservative']){
  const sim=new InkSimulation({size:n,pigmentMode:mode});
  const stats=()=>{const mass=[0,0,0],peak=[0,0,0];for(let i=0;i<n**3;i++)for(let c=0;c<3;c++){const v=sim.density[4*i+c];mass[c]+=v;peak[c]=Math.max(peak[c],v)}return {mass,peak,...sim.inspect()}};
  for(let trial=0;trial<3;trial++){
   resetStudy(sim,'streams');
   const before=stats(),t=performance.now();
   for(let k=0;k<72;k++)sim.step(1/30);
   const end=stats();
   results.push({n,mode,trial,timeMs:performance.now()-t,massDrift:end.mass.map((m,c)=>m/before.mass[c]-1),peakRatio:end.peak.map((m,c)=>m/before.peak[c]),mem:end.memoryBytes,div:end.divergenceAfter});
  }
  resetStudy(sim,'jets');
  for(let k=0;k<72;k++){feedStudy(sim,k/30,1/30);sim.step(1/30);}
  results.push({mode,n,study:'jets',expectedMass:.016,...sim.inspect()});
 }
 console.log(JSON.stringify({node:process.version,results},null,2));
}finally{await rm(dir,{force:true,recursive:true});}

import fs from 'node:fs';
import {simulate,DT,N,dispersion,trace,decayPerCell} from './model.mjs';
let results={};
for(const kind of ['uniform','alternating']){
 const s=simulate(kind,{end:120,stride:50}),fine=simulate(kind,{end:120,dt:.01,stride:100});
 const long=simulate(kind,{end:900,stride:10});
 results[kind]={short:s,comparison:{times:fine.times,snapshots:fine.snapshots,maxResidual:fine.maxResidual,maxE:fine.maxE},
 steady:{times:long.times.filter(t=>t>=840),snapshots:long.snapshots.slice(-long.times.filter(t=>t>=840).length),maxResidual:long.maxResidual,maxE:long.maxE}};
}
fs.writeFileSync(process.argv[2],JSON.stringify(results));

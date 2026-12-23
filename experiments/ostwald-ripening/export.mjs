import {witness} from './witness.mjs';import fs from 'node:fs';import {initial,solve} from './model.mjs';
let s=witness();fs.writeFileSync('../evidence/model.json',JSON.stringify(s));
let tests=[];for(let seed=0;seed<12;seed++){let q=initial(seed,22);tests.push({seed,q,coarse:solve(q,{duration:6,dt:.02,sample:.05}),fine:solve(q,{duration:6,dt:.005,sample:.05})})}fs.writeFileSync('../evidence/ensemble.json',JSON.stringify(tests));

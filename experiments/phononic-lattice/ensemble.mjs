import fs from 'node:fs';import {dispersion,trace,decayPerCell} from './model.mjs';
let seed=98312;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/2**32}
const cases=[];for(let i=0;i<256;i++){let q=Math.PI*rand(),m1=.25+7.75*rand(),m2=.25+7.75*rand(),k=.2+4.8*rand();cases.push({q,m1,m2,k,omega:dispersion(q,m1,m2,k)})}
fs.writeFileSync(process.argv[2],JSON.stringify(cases));

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EndpointCache,serialQueue} from './endpoint-cache.js';

function fixture(){
 let uploads=[],fetches=[],releases=[],bad=-1,fail=-1,wait=null;
 const cache=new EndpointCache({
   fetchEndpoint:async(e,signal)=>{
     fetches.push(e.key);
     if(wait)await wait(signal);
     return {field:new ArrayBuffer(e.index===bad?1:e.n**3*8),recovery:new ArrayBuffer(e.n**3*2)};
   },
   upload:(slot,e,data)=>{uploads.push([slot,e.index]);if(e.index===fail)throw Error('upload');return {slot,index:e.index};},
   release:slot=>releases.push(slot),
 });
 return {cache,uploads,fetches,releases,setBad:x=>bad=x,setFail:x=>fail=x,setWait:x=>wait=x};
}
test('forward, stationary, reverse reuse exact shared endpoint and GPU resource',async()=>{
 const f=fixture(),a=await f.cache.prepare('x',4,0),b=await f.cache.prepare('x',4,1);
 assert.equal(a.misses,2);assert.equal(b.misses,1);
 assert.equal(b.slots[0],a.slots[1]);assert.equal(b.slots[0].resource,a.slots[1].resource);
 const c=await f.cache.prepare('x',4,1);assert.equal(c.bytes,0);
 const d=await f.cache.prepare('x',4,0);assert.equal(d.misses,1);assert.equal(d.slots[1],b.slots[0]);
 assert.equal(f.fetches.length,4);assert.equal(f.uploads.length,4);
 assert.deepEqual(d.slots.map(s=>s.index),[0,1]);
});
test('cold jump, loop, dataset and dimensions never alias',async()=>{
 const f=fixture();
 for(const [name,n,pair] of [['x',4,0],['x',4,10],['x',4,0],['y',4,0],['y',5,0]]){
   const r=await f.cache.prepare(name,n,pair);
   assert.equal(r.misses,2);assert.equal(r.bytes,2*n**3*10);
   assert.deepEqual(r.slots.map(s=>[s.name,s.n,s.index]),[[name,n,pair],[name,n,pair+1]]);
 }
 assert.equal(f.cache.slots.length,2);
});
test('invalid inputs and truncated response do not change previous valid textures',async()=>{
 const f=fixture(),a=await f.cache.prepare('x',4,0);
 f.setBad(2);await assert.rejects(f.cache.prepare('x',4,1),/bad endpoint/);
 assert.deepEqual(f.cache.slots,a.slots);assert.equal(f.uploads.length,2);
 await assert.rejects(f.cache.prepare('x',4,-1),/invalid/);
});
test('failed upload deletes both resources and permits full safe retry',async()=>{
 const f=fixture();await f.cache.prepare('x',4,0);f.setFail(2);
 await assert.rejects(f.cache.prepare('x',4,1),/upload/);
 assert.deepEqual(f.cache.slots,[null,null]);assert.deepEqual(f.releases,[0,1]);
 f.setFail(-1);assert.equal((await f.cache.prepare('x',4,1)).misses,2);
});
test('dispose aborts pending fetch, prevents upload and releases resources once',async()=>{
 const f=fixture();await f.cache.prepare('x',4,0);
 f.setWait(signal=>new Promise((resolve,reject)=>signal.addEventListener('abort',()=>reject(Error('aborted')))));
 const pending=f.cache.prepare('x',4,1);f.cache.dispose();f.cache.dispose();
 await assert.rejects(pending,/aborted/);await assert.rejects(f.cache.prepare('x',4,0),/closed/);
 assert.deepEqual(f.releases,[0,1]);assert.equal(f.uploads.length,2);
});
test('serial queue protects full transaction and recovers from rejected request',async()=>{
 const q=serialQueue(),trace=[],go=q(async(i)=>{trace.push('start'+i);await Promise.resolve();trace.push('end'+i);if(i===1)throw Error('fail');return i});
 const results=await Promise.allSettled([go(1),go(2)]);
 assert.deepEqual(trace,['start1','end1','start2','end2']);
 assert.equal(results[0].status,'rejected');assert.equal(results[1].value,2);
});

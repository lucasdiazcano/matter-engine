// Exactly two resident endpoint slots, keyed by dataset, grid size and index.
// Calls must be serialized across prepare, bind and the consuming draw.
// Resources are allocated lazily; failed replacement invalidates both slots.
export class EndpointCache {
  constructor({fetchEndpoint, upload, release}) {
    this.fetchEndpoint=fetchEndpoint;
    this.upload=upload;
    this.release=release;
    this.slots=[null,null];
    this.controller=new AbortController();
    this.closed=false;
  }
  async prepare(name,n,pair) {
    if(this.closed) throw Error('endpoint cache closed');
    if(!Number.isSafeInteger(n)||n<2||!Number.isSafeInteger(pair)||pair<0)
      throw Error('invalid endpoint address');
    const wanted=[pair,pair+1].map(index=>({name,n,index,key:JSON.stringify([name,n,index])}));
    const order=wanted.map(e=>this.slots.findIndex(s=>s?.key===e.key));
    const missing=wanted.map((e,i)=>({e,i})).filter(({i})=>order[i]<0);
    // Fetch and validate before replacing any currently usable texture.
    const downloaded=await Promise.all(missing.map(async ({e,i})=>{
      const data=await this.fetchEndpoint(e,this.controller.signal);
      if(data.field.byteLength!==n**3*8||data.recovery.byteLength!==n**3*2)
        throw Error('bad endpoint size');
      return {e,i,data};
    }));
    if(this.closed) throw Error('endpoint cache closed');
    const keep=new Set(order.filter(i=>i>=0));
    let uploadedBytes=0,upload_ms=0;
    try {
      for(const {e,i,data} of downloaded) {
        const slot=[0,1].find(j=>!keep.has(j));
        const old=this.slots[slot];
        const start=performance.now();
        // upload owns the fixed GPU slot. No draw may observe partial updates.
        const resource=this.upload(slot,e,data,old?.resource);
        upload_ms+=performance.now()-start;
        this.slots[slot]={...e,...data,resource};
        keep.add(slot);order[i]=slot;uploadedBytes+=data.field.byteLength+data.recovery.byteLength;
      }
    } catch(error) {
      this.reset();
      throw error;
    }
    return {slots:order.map(i=>this.slots[i]),hits:2-missing.length,
      misses:missing.length,bytes:uploadedBytes,uploadedBytes,upload_ms};
  }
  reset(){
    this.slots=[null,null];
    // release all fixed resources, including a partially updated slot.
    for(let i=0;i<2;i++)this.release(i);
  }
  dispose(){
    if(this.closed)return;
    this.closed=true;this.controller.abort();this.reset();
  }
}
// Serialize the entire draw transaction, not just the fetch. A rejected
// transaction cannot poison subsequent queued work.
export function serialQueue(){
  let tail=Promise.resolve();
  return fn=>(...args)=>{
    const result=tail.then(()=>fn(...args));
    tail=result.catch(()=>{});
    return result;
  };
}

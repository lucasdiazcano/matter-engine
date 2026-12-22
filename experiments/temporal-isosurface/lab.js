import {EndpointCache,serialQueue} from './endpoint-cache.js';
import {tetVertex,edgeVertex,surfaceFragment,rayVertex,rayFrag} from './shaders.js';
const canvas=document.querySelector('#view');
const gl=canvas.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,alpha:false});
if(!gl)throw Error('WebGL2 unavailable');
const ext=gl.getExtension('OES_texture_float_linear');
const C=[.033,.048,.082,1];
const V=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
function camera(w,h,view=0){
 const eye=view===1?[3.7,1.75,3.5]:view===2?[-3.4,1.6,3.8]:view===3?[.45,3.95,3.5]:view===4?[1.2,-3.8,3.4]:[-3.8,1.1,3.7];
 const f=norm(eye.map(x=>-x)),r=norm(cross(f,[0,1,0])),u=cross(r,f);
 const z=f.map(x=>-x),tan=w>h?.25:.42,aspect=w/h;
 const viewMat=[r[0],u[0],z[0],0,r[1],u[1],z[1],0,r[2],u[2],z[2],0,-dot(r,eye),-dot(u,eye),-dot(z,eye),1];
 const near=.1,far=20,fr=1/tan;
 const proj=[fr/aspect,0,0,0,0,fr,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0];
 const mat=Array(16).fill(0);for(let c=0;c<4;c++)for(let i=0;i<4;i++)for(let j=0;j<4;j++)mat[c*4+i]+=proj[j*4+i]*viewMat[c*4+j];
 return {eye,f,r,u,tan,aspect,mat:new Float32Array(mat)};
}
function program(vs,fs,tf=false){
 const compile=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh};
 const v=compile(gl.VERTEX_SHADER,vs),f=compile(gl.FRAGMENT_SHADER,fs),p=gl.createProgram();gl.attachShader(p,v);gl.attachShader(p,f);if(tf)gl.transformFeedbackVaryings(p,['vWitness'],gl.INTERLEAVED_ATTRIBS);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.deleteShader(v);gl.deleteShader(f);return p;
}
const programs={tet:program(tetVertex,surfaceFragment,true),edge:program(edgeVertex,surfaceFragment,true),ray:program(rayVertex,rayFrag)};programs.flying=programs.edge;programs.flyingHD=programs.edge;
let pairBuffer=gl.createBuffer(),edgeBuffer=gl.createBuffer(),indexBuffer=gl.createBuffer(),vaoTet=gl.createVertexArray(),vaoEdge=gl.createVertexArray(),vaoRay=gl.createVertexArray(),state=null,edge=null,loadedKey='';
gl.bindVertexArray(vaoTet);gl.bindBuffer(gl.ARRAY_BUFFER,pairBuffer);gl.enableVertexAttribArray(0);gl.vertexAttribIPointer(0,1,gl.UNSIGNED_INT,4,0);gl.vertexAttribDivisor(0,1);
gl.bindVertexArray(vaoEdge);gl.bindBuffer(gl.ARRAY_BUFFER,edgeBuffer);gl.enableVertexAttribArray(0);gl.vertexAttribIPointer(0,1,gl.UNSIGNED_INT,4,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);
gl.bindVertexArray(null);
const metadata=new Map();
const root='/data';
const arr=async(path,signal)=>{const r=await fetch(path,{signal});if(!r.ok)throw Error(path);return r.arrayBuffer();};
const meta=async(name)=>{if(!metadata.has(name)){const r=await fetch(root+'/'+name+'/meta.json');if(!r.ok)throw Error(name);metadata.set(name,await r.json());}return metadata.get(name);};
const pad=n=>String(n).padStart(3,'0');
const textures=[null,null];
let tetKey='',disposed=false;
function bindTexture(unit,texture){
 gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_3D,texture);
}
function uploadTexture(texture,n,internal,format,data){
 bindTexture(0,texture);
 gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,ext?gl.LINEAR:gl.NEAREST);
 gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MAG_FILTER,ext?gl.LINEAR:gl.NEAREST);
 gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_WRAP_R,gl.CLAMP_TO_EDGE);
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
 gl.texImage3D(gl.TEXTURE_3D,0,internal,n,n,n,0,format,gl.HALF_FLOAT,new Uint16Array(data));
}
const endpoints=new EndpointCache({
 fetchEndpoint:async({name,index},signal)=>{
   const [field,recovery]=await Promise.all([
    arr(`${root}/${name}/state-${pad(index)}.f16`,signal),
    arr(`${root}/${name}/recovery-${pad(index)}.f16`,signal)]);
   return {field,recovery};
 },
 upload:(slot,{n},data)=>{
   const r=textures[slot]??(textures[slot]={field:gl.createTexture(),recovery:gl.createTexture()});
   uploadTexture(r.field,n,gl.RGBA16F,gl.RGBA,data.field);
   uploadTexture(r.recovery,n,gl.R16F,gl.RED,data.recovery);
   const err=gl.getError();if(err!==gl.NO_ERROR)throw Error('endpoint upload '+err);
   return r;
 },
 release:slot=>{
   const r=textures[slot];if(r){gl.deleteTexture(r.field);gl.deleteTexture(r.recovery);textures[slot]=null;}
 }
});
function dispose(){
 if(disposed)return;disposed=true;endpoints.dispose();
 for(const buffer of [pairBuffer,edgeBuffer,indexBuffer])gl.deleteBuffer(buffer);
 for(const vao of [vaoTet,vaoEdge,vaoRay])gl.deleteVertexArray(vao);
 for(const p of new Set(Object.values(programs)))gl.deleteProgram(p);
 state=null;edge=null;loadedKey='';tetKey='';
}
canvas.addEventListener('webglcontextlost',dispose,{once:true});
window.addEventListener('pagehide',dispose,{once:true});
async function load(name,pair,needTets=true){
 if(disposed)throw Error('lab disposed');
 const key=name+':'+pair+':'+(needTets?'tet':'field');
 if(key===loadedKey)return {...state,bytes:0,uploadedBytes:0,hits:2,misses:0,upload:0,upload_ms:0};
 const m=await meta(name),n=m.n;
 if(!Number.isSafeInteger(pair)||pair<0||pair>=m.pairs.length)throw Error('pair out of bounds');
 const needPair=needTets&&tetKey!==name+':'+pair;
 const c=needPair?await arr(`${root}/${name}/pair-${pad(pair)}.u32`,endpoints.controller.signal):null;
 if(c&&c.byteLength!==m.pairs[pair].bytes)throw Error('bad topology');
 // No texture bindings from the previous state are valid after a replacement
 // begins; on any failure force a fresh transaction on the next request.
 loadedKey='';
 const next=await endpoints.prepare(name,n,pair);
 if(disposed)throw Error('lab disposed');
 for(const [j,slot] of next.slots.entries()){
   bindTexture(j,slot.resource.field);bindTexture(j+2,slot.resource.recovery);
 }
 const uploadStart=performance.now();
 if(c){gl.bindBuffer(gl.ARRAY_BUFFER,pairBuffer);gl.bufferData(gl.ARRAY_BUFFER,new Uint32Array(c),gl.STATIC_DRAW);tetKey=name+':'+pair;}
 gl.finish();
 const upload=next.upload_ms+performance.now()-uploadStart;
 const err=gl.getError();if(err!==gl.NO_ERROR){endpoints.reset();tetKey='';throw Error('upload GL error '+err);}
 state={name,pair,n,count:m.pairs[pair].candidates,upload,upload_ms:next.upload_ms,
   bytes:next.bytes+(c?.byteLength??0),uploadedBytes:next.uploadedBytes,hits:next.hits,misses:next.misses};
 loadedKey=key;return state;
}
async function loadEdges(name,pair,alpha,sample,mode='edge'){
 const key=mode+':'+name+':'+pair+':'+alpha+':'+sample;if(edge?.key===key)return edge;
 if(disposed)throw Error('lab disposed');
 const [e,i]=await Promise.all([arr(`${root}/${name}/${mode==='flyingHD'?'hedge':mode==='flying'?'fedge':'edge'}-${pad(sample)}.u32`),arr(`${root}/${name}/${mode==='flyingHD'?'hindex':mode==='flying'?'findex':'index'}-${pad(sample)}.u32`)]);
 if(disposed)throw Error('lab disposed');
 const t=performance.now();gl.bindVertexArray(vaoEdge);gl.bindBuffer(gl.ARRAY_BUFFER,edgeBuffer);gl.bufferData(gl.ARRAY_BUFFER,new Uint32Array(e),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(i),gl.STATIC_DRAW);gl.bindVertexArray(null);gl.finish();
 edge={key,count:i.byteLength/4,vertices:e.byteLength/4,bytes:e.byteLength+i.byteLength,upload:performance.now()-t};return edge;
}
function uniforms(p,c,a,windowing,steps,normalMode=1,style=0){
 const loc=n=>gl.getUniformLocation(p,n);
 gl.uniform1i(loc('uA'),0);gl.uniform1i(loc('uB'),1);gl.uniform1i(loc('uRecoveryA'),2);gl.uniform1i(loc('uRecoveryB'),3);gl.uniform1i(loc('uRecoveryN'),state.n);gl.uniform1f(loc('uRecoveryAlpha'),a);
 gl.uniform1i(loc('uN'),state.n);gl.uniform1f(loc('uAlpha'),a);gl.uniform1f(loc('uIso'),.5);
 gl.uniform3fv(loc('uCamera'),c.eye);gl.uniformMatrix4fv(loc('uVP'),false,c.mat);
 gl.uniform3fv(loc('uRight'),c.r);gl.uniform3fv(loc('uUp'),c.u);gl.uniform3fv(loc('uForward'),c.f);
 gl.uniform1f(loc('uAspect'),c.aspect);gl.uniform1f(loc('uTanFov'),c.tan);
 gl.uniform1i(loc('uWindow'),windowing?1:0);gl.uniform1i(loc('uNormalMode'),normalMode);gl.uniform1i(loc('uStyle'),style);gl.uniform1i(loc('uSteps'),steps);
}
function draw(mode,c,a,windowing,steps,normalMode=1,style=0){
 const p=programs[mode];gl.useProgram(p);uniforms(p,c,a,windowing,steps,normalMode,style);
 gl.clearColor(...C);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
 if(mode==='tet'){gl.bindVertexArray(vaoTet);gl.drawArraysInstanced(gl.TRIANGLES,0,6,state.count);}
 else if(mode==='edge'||mode==='flying'||mode==='flyingHD'){gl.bindVertexArray(vaoEdge);gl.drawElements(gl.TRIANGLES,edge.count,gl.UNSIGNED_INT,0);}
 else{gl.bindVertexArray(vaoRay);gl.disable(gl.DEPTH_TEST);gl.drawArrays(gl.TRIANGLES,0,3);}
}
async function render(opt){
 const {name='barkley48',pair=0,alpha=.5,mode='tet',w=480,h=270,steps=96,windowing=true,sample=0,view=0,repeat=1,normalMode=1,style=0}=opt;
 await load(name,pair,mode==='tet');if(mode==='edge'||mode==='flying'||mode==='flyingHD')await loadEdges(name,pair,alpha,sample,mode);
 if(mode==='ray'&&!ext)throw Error('float linear filter unavailable');
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 gl.viewport(0,0,w,h);const c=camera(w,h,view);
 const pixels=new Uint8Array(w*h*4);
 draw(mode,c,alpha,windowing,steps,normalMode,style);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels); // actual warm completion
 const timings=[];
 for(let i=0;i<repeat;i++){const start=performance.now();draw(mode,c,alpha,windowing,steps,normalMode,style);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);timings.push(performance.now()-start);}
 const start=performance.now();gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);const read=performance.now()-start;
 const err=gl.getError();if(err!==gl.NO_ERROR)throw Error('draw GL error '+err);
 return {mode,name,pair,alpha,w,h,steps,normalMode,style,timings,read,drawCalls:1,triangles:mode==='tet'?state.count*2:(mode==='edge'||mode==='flying'||mode==='flyingHD')?edge.count/3:1,candidates:state.count,edge:(mode==='edge'||mode==='flying'||mode==='flyingHD')?edge:undefined,field:state,renderer:gl.getParameter(gl.RENDERER),floatLinear:!!ext,png:canvas.toDataURL('image/png')};
}
async function witness(name,pair,alpha){
 await load(name,pair);const p=programs.tet;gl.useProgram(p);uniforms(p,camera(256,256),alpha,false,96);
 const count=state.count*6,buffer=gl.createBuffer(),tf=gl.createTransformFeedback();gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,tf);
 gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,buffer);gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,count*16,gl.STREAM_READ);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,buffer);
 gl.bindVertexArray(vaoTet);gl.enable(gl.RASTERIZER_DISCARD);
 gl.beginTransformFeedback(gl.TRIANGLES);gl.drawArraysInstanced(gl.TRIANGLES,0,6,state.count);gl.endTransformFeedback();gl.disable(gl.RASTERIZER_DISCARD);
 gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,buffer);const data=new Float32Array(count*4);gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER,0,data);
 gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null);gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);gl.deleteTransformFeedback(tf);gl.deleteBuffer(buffer);
 const error=gl.getError();if(error!==gl.NO_ERROR)throw Error('transform feedback '+error);
 // exact float bytes, browser output for independent CPU oracle
 const bytes=new Uint8Array(data.buffer);let str='';for(let i=0;i<bytes.length;i+=32768)str+=String.fromCharCode(...bytes.subarray(i,i+32768));
 return {count,candidates:state.count,base64:btoa(str)};
}
async function witnessEdges(name,pair,alpha,sample,mode='edge'){
 await load(name,pair,false);await loadEdges(name,pair,alpha,sample,mode);
 const p=programs.edge;gl.useProgram(p);uniforms(p,camera(256,256),alpha,false,96);
 const count=edge.vertices,buffer=gl.createBuffer(),tf=gl.createTransformFeedback();
 if(!count)return {count:0,base64:''};
 gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,tf);gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,buffer);
 gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,count*16,gl.STREAM_READ);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,buffer);
 gl.bindVertexArray(vaoEdge);gl.enable(gl.RASTERIZER_DISCARD);gl.beginTransformFeedback(gl.POINTS);
 gl.drawArrays(gl.POINTS,0,count);gl.endTransformFeedback();gl.disable(gl.RASTERIZER_DISCARD);
 gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,buffer);const data=new Float32Array(count*4);gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER,0,data);
 gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null);gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);gl.deleteTransformFeedback(tf);gl.deleteBuffer(buffer);
 const error=gl.getError();if(error!==gl.NO_ERROR)throw Error('indexed transform feedback '+error);
 const bytes=new Uint8Array(data.buffer);let str='';for(let i=0;i<bytes.length;i+=32768)str+=String.fromCharCode(...bytes.subarray(i,i+32768));
 return {count,base64:btoa(str)};
}
async function streamFrame(opt){
 const {name='barkley96',pair=0,alpha=.5,mode='flyingHD',sample=0,w=960,h=540,steps=48}=opt;
 const start=performance.now();const previous=loadedKey;const delta=await load(name,pair,mode==='tet');
 const changed=previous!==loadedKey;
 if(mode!=='ray'&&mode!=='tet')await loadEdges(name,pair,alpha,sample,mode);
 const ready=performance.now();
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);
 const c=camera(w,h);draw(mode,c,alpha,true,steps,1,0);
 const pixels=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
 const end=performance.now(),err=gl.getError();if(err!==gl.NO_ERROR)throw Error('stream GL '+err);
 return {mode,pair,alpha,sample,changed,load_ms:ready-start,draw_sync_ms:end-ready,total_ms:end-start,field_bytes:delta.bytes,field_upload_bytes:delta.uploadedBytes,field_upload_ms:delta.upload_ms,endpoint_hits:delta.hits,topology_bytes:mode==='flyingHD'?edge.bytes:0};
}
async function playbackFrame(opt){
 const {name='barkley96',pair=0,alpha=.5,sample=0,w=960,h=540,style=1}=opt;
 const start=performance.now();
 await load(name,pair,false);await loadEdges(name,pair,alpha,sample,'flyingHD');
 const ready=performance.now();
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 gl.viewport(0,0,w,h);
 const frame=await new Promise(resolve=>requestAnimationFrame(timestamp=>{
   draw('flyingHD',camera(w,h),alpha,true,48,1,style);resolve(timestamp);
 }));
 const err=gl.getError();if(err!==gl.NO_ERROR)throw Error('playback GL '+err);
 return {frame,ready_ms:ready-start,submission_ms:performance.now()-start};
}
const enqueue=serialQueue();
window.lab={render:enqueue(render),witness:enqueue(witness),witnessEdges:enqueue(witnessEdges),streamFrame:enqueue(streamFrame),load:enqueue(load),dispose,playbackFrame:enqueue(playbackFrame),glInfo:()=>({version:gl.getParameter(gl.VERSION),renderer:gl.getParameter(gl.RENDERER),unmaskedRenderer:(()=>{const e=gl.getExtension('WEBGL_debug_renderer_info');return e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):null})(),floatLinear:!!ext})};

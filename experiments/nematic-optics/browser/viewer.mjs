import * as THREE from 'three';
const data=await fetch('data.json').then(r=>r.json());
const PI=Math.PI;
const renderer=(id)=>{
 const canvas=document.getElementById(id),r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 r.setPixelRatio(devicePixelRatio);r.setClearColor(0x101b27);r.toneMapping=THREE.NoToneMapping;r.outputColorSpace=THREE.SRGBColorSpace;
 return r;
};
function fit(r,camera,w,h){
 const b=r.domElement.getBoundingClientRect();r.setSize(b.width,b.height,false);
 const aspect=b.width/b.height,viewHeight=Math.max(h,w/aspect);
 camera.left=-viewHeight*aspect/2;camera.right=viewHeight*aspect/2;camera.top=viewHeight/2;camera.bottom=-viewHeight/2;camera.updateProjectionMatrix();
}
const opt=renderer('optics'),os=new THREE.Scene(),oc=new THREE.OrthographicCamera(-6,6,3,-3,.01,50);
oc.position.z=12;
const box=new THREE.BoxGeometry(1,1,1);
const frameMat=new THREE.MeshStandardMaterial({color:0x536472,metalness:.5,roughness:.27});
const rimMat=new THREE.MeshStandardMaterial({color:0xa2afb6,metalness:.45,roughness:.3});
const light=new THREE.DirectionalLight(0xc9e8ff,2);light.position.set(2,3,8);os.add(light,new THREE.HemisphereLight(0xd9e7ef,0x333944,1.5));
function cuboid(scene,mat,x,y,z,sx,sy,sz){
 const o=new THREE.Mesh(box,mat);o.position.set(x,y,z);o.scale.set(sx,sy,sz);scene.add(o);return o;
}
const panes=new THREE.InstancedMesh(new THREE.PlaneGeometry(.85,1.78),new THREE.MeshBasicMaterial({color:0xffffff}),22);
const racks=new THREE.InstancedMesh(box,frameMat,2),rims=new THREE.InstancedMesh(box,rimMat,22);
const transform=new THREE.Matrix4(),col=new THREE.Color(),centers=[[],[]];
const writeBox=(obj,i,x,y,z,sx,sy,sz)=>{transform.makeScale(sx,sy,sz);transform.setPosition(x,y,z);obj.setMatrixAt(i,transform);};
for(let row=0;row<2;row++){
 const y=row===0?1.24:-1.24;
 writeBox(racks,row,0,y,-.45,11.5,2.18,.5);
 for(let j=0;j<11;j++){
  const x=(j-5)*1.02,i=row*11+j;
  writeBox(rims,i,x,y,-.06,.96,1.95,.22);
  transform.makeTranslation(x,y,.07);panes.setMatrixAt(i,transform);
  panes.setColorAt(i,col.setRGB(...data.frozen[j].rgb));centers[row].push(new THREE.Vector3(x,y,.07));
 }
}
os.add(racks,rims,panes);
const dir=renderer('director'),ds=new THREE.Scene(),dc=new THREE.OrthographicCamera(-4,4,3,-3,.01,50);
dc.position.set(6,-7,4.1);dc.up.set(0,0,1);dc.lookAt(0,0,0);
ds.add(new THREE.HemisphereLight(0xa1e6ff,0x5c493e,2.2));
for(const [c,p,I] of [[0xffebd5,[3,-4,6],3],[0x9bddff,[-4,2,5],2.3]]){
 const l=new THREE.DirectionalLight(c,I);l.position.set(...p);ds.add(l);
}
const glyphMaterial=new THREE.MeshStandardMaterial({color:0x9bdfea,metalness:.4,roughness:.24});
const glyph=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.033,.235,3,8),glyphMaterial,9*8*3);
glyph.instanceMatrix.setUsage(THREE.DynamicDrawUsage);ds.add(glyph);
const wall=new THREE.MeshStandardMaterial({color:0x8999ac,metalness:.6,roughness:.32});
const anchors=new THREE.MeshStandardMaterial({color:0xead5b1,metalness:.6,roughness:.28});
const rails=new THREE.InstancedMesh(box,wall,8),grooves=new THREE.InstancedMesh(box,anchors,16);
let railIndex=0,grooveIndex=0;
for(const z of [-1.45,1.45]){
 for(const y of [-1.2,1.2])writeBox(rails,railIndex++,0,y,z,4.0,.095,.07);
 for(const x of [-2,2])writeBox(rails,railIndex++,x,0,z,.095,2.4,.07);
 for(let j=0;j<8;j++)writeBox(grooves,grooveIndex++,0,(j-3.5)*.28,z,3.7,.016,.026);
}
ds.add(rails,grooves);
const fieldArrow=new THREE.ArrowHelper(new THREE.Vector3(0,0,1),new THREE.Vector3(2.35,-.75,-1.5),3,0xecc88f,.24,.12);ds.add(fieldArrow);
const matrix=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),pos=new THREE.Vector3(),scale=new THREE.Vector3(1,1,1);
const toSrgb=x=>x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055;
let current=0,playing=false,raf=0;
function render(i){
 current=i;document.getElementById('sweep').value=i;const d=data.clips[i],cell=d.cells[5];
 fit(opt,oc,11.75,4.75);fit(dir,dc,5.3,4.45);
 for(let j=0;j<11;j++)panes.setColorAt(11+j,col.setRGB(...d.cells[j].rgb));
 panes.instanceColor.needsUpdate=true;
 opt.render(os,oc);
 let pixelError=0;
 const gl=opt.getContext(),buf=new Uint8Array(4),vv=new THREE.Vector3();
 for(let row=0;row<2;row++)for(let j=0;j<11;j++){
  vv.copy(centers[row][j]).project(oc);
  gl.readPixels(Math.floor((vv.x+1)*gl.drawingBufferWidth/2),Math.floor((vv.y+1)*gl.drawingBufferHeight/2),1,1,gl.RGBA,gl.UNSIGNED_BYTE,buf);
  const rgb=row===0?data.frozen[j].rgb:d.cells[j].rgb;
  for(let k=0;k<3;k++)pixelError=Math.max(pixelError,Math.abs(buf[k]-Math.round(255*toSrgb(rgb[k]))));
 }
 let id=0;
 for(let k=0;k<9;k++){
  const theta=cell.theta[k*2];
  q.setFromUnitVectors(up,new THREE.Vector3(Math.cos(theta),0,Math.sin(theta)));
  for(let x=0;x<8;x++)for(let y=0;y<3;y++){
   pos.set((x-3.5)*.47,(y-1)*.72,-1.35+2.70*k/8);
   matrix.compose(pos,q,scale);glyph.setMatrixAt(id++,matrix);
  }
 }
 glyph.instanceMatrix.needsUpdate=true;
 dir.render(ds,dc);
 // Check actual stored instance transform orientation, not just source array.
 let orientationError=0;const stored=new THREE.Matrix4(),v=new THREE.Vector3();
 for(let k=0;k<9;k++){
  glyph.getMatrixAt(k*24,stored);v.set(0,1,0).transformDirection(stored);
  orientationError=Math.max(orientationError,Math.abs(v.x-Math.cos(cell.theta[k*2])),Math.abs(v.z-Math.sin(cell.theta[k*2])));
 }
 document.getElementById('field').textContent='Field: '+d.field.toFixed(3)+' × threshold*';
 document.getElementById('phase').textContent=cell.b>1?'*3.6 μm cell: tilted':'*3.6 μm cell: planar';
 document.getElementById('angle').textContent='Center tilt: '+(cell.amplitude*180/PI).toFixed(1)+'°';
 document.getElementById('lum').textContent='Middle cell: '+(100*cell.Y).toFixed(1)+'% relative luminance';
 document.getElementById('light').style.width=(100*cell.Y)+'%';
 return {pixelError,orientationError,gl:gl.getError()|dir.getContext().getError(),calls:[opt.info.render.calls,dir.info.render.calls],field:d.field};
}
function play(){if(playing)return;playing=true;let last=performance.now();function tick(now){if(!playing)return;if(now-last>1000/24){render((current+1)%192);last=now;}raf=requestAnimationFrame(tick);}raf=requestAnimationFrame(tick);}
function pause(){playing=false;cancelAnimationFrame(raf);}
// Explicit same-geometry baseline for instanced batching. Never used during playback.
function compareBatches(){
 function compare(renderer,scene,camera,batch){
  const gl=renderer.getContext(),read=()=>{const a=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,a);return a;};
  renderer.render(scene,camera);const A=read(),callsA=renderer.info.render.calls,clones=[];
  for(const m of batch){
   m.visible=false;
   for(let j=0;j<m.count;j++){
    const mat=m.material.clone(),obj=new THREE.Mesh(m.geometry,mat);m.getMatrixAt(j,obj.matrix);
    obj.matrixAutoUpdate=false;
    if(m.instanceColor){const color=new THREE.Color();m.getColorAt(j,color);mat.color.multiply(color);}
    clones.push(obj);scene.add(obj);
   }
  }
  renderer.render(scene,camera);const B=read(),callsB=renderer.info.render.calls;
  let sum=0,max=0,changed=0;
  for(let i=0;i<A.length;i++){const d=Math.abs(A[i]-B[i]);sum+=d*d;max=Math.max(max,d);if(d)changed++;}
  for(const obj of clones){scene.remove(obj);obj.material.dispose();}
  for(const m of batch)m.visible=true;
  renderer.render(scene,camera);
  return {instancedCalls:callsA,explicitCalls:callsB,rgbRms:Math.sqrt(sum/A.length),maxByteError:max,changedComponents:changed,components:A.length,gl:gl.getError()};
 }
 return {optics:compare(opt,os,oc,[racks,rims,panes]),director:compare(dir,ds,dc,[rails,grooves])};
}
window.witness={render,play,pause,compareBatches,get playing(){return playing},get current(){return current}};
render(0);
window.addEventListener('resize',()=>render(current));
if(!location.search.includes('capture')){
 document.getElementById('controls').hidden=false;
 const toggle=document.getElementById('toggle'),slider=document.getElementById('sweep');
 toggle.addEventListener('click',()=>{if(playing){pause();toggle.textContent='Play';}else{play();toggle.textContent='Pause';}});
 slider.addEventListener('input',()=>{pause();toggle.textContent='Play';render(Number(slider.value));});
 render(0);play();
}

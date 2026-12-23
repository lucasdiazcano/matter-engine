import * as THREE from 'three';
import {simulate,interpolate,boundary,DURATION} from './model.mjs';
const canvas=document.querySelector('#canvas'),stage=document.querySelector('#stage');
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(devicePixelRatio);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene(), camera=new THREE.OrthographicCamera(-16,16,8,-8,.1,150);
scene.add(new THREE.HemisphereLight(0xd1ebff,0x393027,2.1));
for(const [p,c,i] of [[[5,7,9],0xc0e8ff,4],[[-7,-2,6],0xffc77b,3],[[0,1,-8],0x78b5ff,2]]){let l=new THREE.DirectionalLight(c,i);l.position.set(...p);scene.add(l)}
const count=28, obj=new THREE.Object3D(), v=new THREE.Vector3(), color=new THREE.Color();
const sphere=new THREE.SphereGeometry(1,24,16), rail=new THREE.BoxGeometry(1,1,1);
const mat=(c,m=.72,r=.26)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r});
const points=[];for(let i=0;i<=132;i++){const t=i/132;points.push(new THREE.Vector3(.12+.76*t,.105*Math.cos(t*12*Math.PI),.105*Math.sin(t*12*Math.PI)))}
const helix=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),132,.028,6,false);
const springMat=mat(0x8cabbc,.8,.37), heavyMat=mat(0xac6f37,.6,.26),lightMat=mat(0x6691ab,.7,.27);
function make(kind){
 const root=new THREE.Group();scene.add(root);
 let masses=new THREE.InstancedMesh(sphere,mat(0xffffff,.65,.28),count), springs=new THREE.InstancedMesh(helix,springMat,count);
 masses.instanceMatrix.setUsage(THREE.DynamicDrawUsage);springs.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
 masses.frustumCulled=springs.frustumCulled=false;root.add(masses,springs);
 let base=new THREE.Mesh(rail,mat(0x263743,.4,.46));base.scale.set(count+1,.08,.52);base.position.set(-.5,-.52,0);root.add(base);
 let drive=new THREE.Mesh(new THREE.BoxGeometry(.36,.8,.62),mat(0xefb55b,.65,.28));root.add(drive);
 let lineGeo=new THREE.BufferGeometry();lineGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(count*3),3));let trace=new THREE.Line(lineGeo,new THREE.LineBasicMaterial({color:kind==='uniform'?0x75e6ff:0xfac483}));trace.frustumCulled=false;root.add(trace);
 const sim=simulate(kind,{stride:5});
 return {root,masses,springs,drive,trace,sim,kind};
}
const chains=[make('uniform'),make('alternating')];
let now=0,running=true,last=performance.now(),portrait,width=0,height=0,stats={};
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight;if(w===width&&h===height)return;
 width=w;height=h;portrait=h>w;renderer.setSize(w,h,false);
 const worldW=portrait?13:Math.max(33,14*w/h),worldH=worldW*h/w;
 camera.left=-worldW/2;camera.right=worldW/2;camera.top=worldH/2;camera.bottom=-worldH/2;
 if(portrait){camera.position.set(0,0,42);camera.lookAt(0,0,0);chains.forEach((c,i)=>{c.root.position.set(i?3:-3,-.9,0);c.root.rotation.set(0,0,-Math.PI/2);c.root.scale.setScalar(Math.min(1,worldH/34))})}
 else {camera.position.set(0,6,42);camera.lookAt(0,0,0);chains.forEach((c,i)=>{c.root.position.set(0,i?-3.5:3.5,0);c.root.rotation.set(0,0,0);c.root.scale.setScalar(1)})}
 camera.updateProjectionMatrix();
}
function matrix(mesh,i,x,y,z,sx,sy,sz){obj.position.set(x,y,z);obj.rotation.set(0,0,0);obj.scale.set(sx,sy,sz);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix)}
function draw(t){
 resize();now=Math.max(0,Math.min(DURATION,t));
 for(const c of chains){
  let u=interpolate(c.sim,now),x0=boundary(now)[0],last=-count/2-1+x0;c.drive.position.set(last,0,0);
  for(let i=0;i<count;i++){
   let x=i-count/2+u[i],r=c.kind==='uniform'?.32:i%2===0?.25:.38;
   matrix(c.masses,i,x,0,0,r,r,r);
   color.set(c.kind==='uniform'?0x89bad5:i%2?0xe2aa60:0x75b5cf);c.masses.setColorAt(i,color);
   matrix(c.springs,i,last,0,0,x-last,1,1);
   c.trace.geometry.attributes.position.setXYZ(i,i-count/2,-1.36+3*u[i],.4);last=x;
  }
  for(const mesh of [c.masses,c.springs]){mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true}
   c.trace.geometry.attributes.position.needsUpdate=true;
 }
 renderer.render(scene,camera);stats={calls:renderer.info.render.calls,triangles:renderer.info.render.triangles};
 document.querySelector('#timer').textContent='t = '+now.toFixed(1)+' s';
 document.querySelector('#seek').value=now;
 return {now,stats,gl:renderer.getContext().getError()};
}
function frame(ts){if(running){let dt=Math.min(.1,(ts-last)/1000);draw((now+dt*10)%DURATION)}last=ts;requestAnimationFrame(frame)}
function pause(){running=!running;document.querySelector('#pause').textContent=running?'Pause':'Play'}
document.querySelector('#pause').onclick=pause;
document.querySelector('#seek').oninput=e=>{running=false;document.querySelector('#pause').textContent='Play';draw(+e.target.value)};
document.querySelector('#reset').onclick=()=>{running=false;document.querySelector('#pause').textContent='Play';draw(0)};
window.lab={set(t){running=false;document.querySelector('#pause').textContent='Play';return draw(t)},state(){return {now,running,stats,gl:renderer.getContext().getError(),size:[width,height]}},positions(t){const m=new THREE.Matrix4();return chains.map(c=>({expected:interpolate(c.sim,t).slice(0,count),actual:Array.from({length:count},(_,i)=>{c.masses.getMatrixAt(i,m);return m.elements[12]-(i-count/2)})}))}};
draw(0);requestAnimationFrame(frame);

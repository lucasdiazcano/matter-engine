import * as THREE from 'three';
import {vertex,fragment} from './optics.mjs';
import {witness,DURATION} from './witness.mjs';
import {at,stats} from './model.mjs';
const canvas=document.querySelector('#canvas'),stage=document.querySelector('#stage');
const R=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(devicePixelRatio);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-18,18,10,-10,.1,180);
const {q,sim,pos}=witness(),base=stats(q),obj=new THREE.Object3D();
const root=new THREE.Group();scene.add(root);
const geo=new THREE.SphereGeometry(1,40,28),mat=new THREE.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,toneMapped:true});
const mesh=new THREE.InstancedMesh(geo,mat,q.length);mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);root.add(mesh);
const cold=new THREE.Color('#4ebde8'),warm=new THREE.Color('#e6a85b'),mid=new THREE.Color('#b0b6bf'),color=new THREE.Color();
let visibleIds=[];let now=0,running=true,last=performance.now(),width=0,height=0,st={};
function resize(){
 let w=stage.clientWidth,h=stage.clientHeight;if(w===width&&h===height)return;width=w;height=h;R.setSize(w,h,false);let portrait=h>w;
 let ww=portrait?Math.max(22,37*w/h):Math.max(35,23*w/h),hh=ww*h/w;
 camera.left=-ww/2;camera.right=ww/2;camera.top=hh/2;camera.bottom=-hh/2;camera.position.set(0,0,52);camera.lookAt(0,0,0);camera.updateProjectionMatrix();
 root.rotation.z=portrait?Math.PI/2:0;root.position.set(0,hh*.035,0)
}
function draw(t){
 resize();now=Math.max(0,Math.min(DURATION,t));const v=at(sim,now),s=stats(v);
 visibleIds=[];for(let i=0;i<q.length;i++){const r=Math.cbrt(v[i]);if(r===0)continue;const j=visibleIds.length;visibleIds.push(i);obj.position.set(...pos[i]);obj.scale.setScalar(r);obj.updateMatrix();mesh.setMatrixAt(j,obj.matrix);
 const rate=r/s.mean-1,weight=Math.min(1,Math.abs(rate)*5);color.copy(mid).lerp(rate<0?cold:warm,weight);mesh.setColorAt(j,color)}
 mesh.count=visibleIds.length;mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;R.render(scene,camera);
 st={calls:R.info.render.calls,triangles:R.info.render.triangles};document.querySelector('#count').textContent=s.count;document.querySelector('#volume').textContent=(100*s.volume/base.volume).toFixed(2)+'%';document.querySelector('#area').textContent=(100*s.area/base.area).toFixed(1)+'%';document.querySelector('#time').textContent='τ = '+now.toFixed(2);document.querySelector('#seek').value=now;
 return {now,stats:st,gl:R.getContext().getError()};
}
function play(ts){if(running){let dt=Math.min(.1,(ts-last)/1000);draw((now+dt*1.8)%DURATION)}last=ts;requestAnimationFrame(play)}
document.querySelector('#pause').onclick=()=>{running=!running;document.querySelector('#pause').textContent=running?'Pause':'Play'};
document.querySelector('#seek').oninput=e=>{running=false;document.querySelector('#pause').textContent='Play';draw(+e.target.value)};
document.querySelector('#reset').onclick=()=>{running=false;document.querySelector('#pause').textContent='Play';draw(0)};
window.lab={set(t){running=false;document.querySelector('#pause').textContent='Play';return draw(t)},state(){return {now,running,stats:st,gl:R.getContext().getError(),size:[width,height]}},positions(t){const m=new THREE.Matrix4();return {centers:visibleIds.map((i,j)=>{mesh.getMatrixAt(j,m);return {i,xyz:[m.elements[12],m.elements[13],m.elements[14]]}}),expected:at(sim,t).map(Math.cbrt),actual:Array.from({length:q.length},(_,i)=>{const j=visibleIds.indexOf(i);if(j<0)return 0;mesh.getMatrixAt(j,m);return m.elements[0]})}}};
draw(0);requestAnimationFrame(play);

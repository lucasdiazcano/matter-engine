import * as THREE from 'three';
import {RoomEnvironment} from './node_modules/three/examples/jsm/environments/RoomEnvironment.js';
const data=await (await fetch('./trajectories.json')).json();
const colA=new THREE.Color(0xb56b2d),colB=new THREE.Color(0x6487a5);
const X=3.2,Y=.29,Z=.69,N=513,S=32;
const Xpos=i=>-4+8*i/(N-1);
const worldX=x=>x*.8;
function interp(row,x){
 const p=(x+4)*row.length/8-.5,i=Math.floor(p),t=p-i;
 return row[Math.max(0,Math.min(row.length-1,i))]*(1-t)+row[Math.max(0,Math.min(row.length-1,i+1))]*t;
}
function ring(j){
 const a=j*2*Math.PI/S;
 // superellipse cross-section: rounded rectangular corners, continuous normals
 const pow=v=>Math.sign(v)*Math.sqrt(Math.abs(v));
 return [Y*pow(Math.cos(a)),Z*pow(Math.sin(a))];
}
function specimen(canvas,c){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 renderer.setPixelRatio(devicePixelRatio);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b131f);
 const pmrem=new THREE.PMREMGenerator(renderer);const room=new RoomEnvironment();const env=pmrem.fromScene(room,.04).texture;scene.environment=env;room.dispose();pmrem.dispose();
 const hemi=new THREE.HemisphereLight(0xb4d9ff,0x332c28,1.4);scene.add(hemi);
 const key=new THREE.DirectionalLight(0xffe9d1,2.8);key.position.set(-3,7,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-5;key.shadow.camera.right=5;key.shadow.camera.top=4;key.shadow.camera.bottom=-4;key.shadow.bias=-.0002;key.shadow.normalBias=.015;scene.add(key);
 const rim=new THREE.DirectionalLight(0x91ceff,1.8);rim.position.set(4,4,-5);scene.add(rim);
 const mat=(color,m=.2,r=.4)=>new THREE.MeshStandardMaterial({color,metalness:m,roughness:r});
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(80,80),mat(0x060b13,0,.80));ground.rotation.x=-Math.PI/2;ground.position.y=-.69;ground.material.envMapIntensity=.12;ground.receiveShadow=true;scene.add(ground);
 const base=new THREE.Mesh(new THREE.BoxGeometry(6.75,.24,1.86),mat(0x152332,.38,.48));base.material.envMapIntensity=.45;base.position.y=-.45;base.receiveShadow=true;base.castShadow=true;scene.add(base);
 const pin=new THREE.Mesh(new THREE.BoxGeometry(.018,.016,.22),mat(0xb5c9d9,.2,.4));pin.position.set(0,-.318,.83);pin.scale.x=1.6;pin.scale.z=1.15;scene.add(pin);
 const coords=new Float32Array(N*S*3),colors=new Float32Array(N*S*3),conc=new Float32Array(N*S),ind=[];
 for(let i=0;i<N;i++){let x=worldX(Xpos(i));let edge=1-.1*Math.max(0,1-(X-Math.abs(x))/.055);
  for(let j=0;j<S;j++){let [y,z]=ring(j),k=(i*S+j)*3;coords[k]=x;coords[k+1]=y*edge;coords[k+2]=z*edge;}
 }
 for(let i=0;i<N-1;i++)for(let j=0;j<S;j++){let a=i*S+j,b=i*S+(j+1)%S;ind.push(a,b,b+S,a,b+S,a+S);}
 // end caps fan on rim polygon
 for(let j=1;j<S-1;j++){ind.push(0,j+1,j);let k=(N-1)*S;ind.push(k,k+j,k+j+1);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(coords,3));geo.setAttribute('color',new THREE.BufferAttribute(colors,3).setUsage(THREE.DynamicDrawUsage));geo.setAttribute('composition',new THREE.BufferAttribute(conc,1));geo.setIndex(ind);geo.computeVertexNormals();
 const material=new THREE.MeshStandardMaterial({vertexColors:true,metalness:.81,roughness:.34,envMapIntensity:1.1});
 // Stationary polished-brush texture in object coordinates; not a grain simulation.
 material.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vLocal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLocal=position;');
  s.fragmentShader='varying vec3 vLocal;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.014*sin(155.0*vLocal.z+2.0*sin(4.0*vLocal.x))+.012*sin(21.0*vLocal.x+9.0*vLocal.y),.16,.65);');
 };
 const specimen=new THREE.Mesh(geo,material);specimen.castShadow=true;specimen.receiveShadow=true;scene.add(specimen);
 // Embedded marker represented by a small raised silver wire ring. Actual x from solver.
 const loopPts=Array.from({length:S+1},(_,j)=>{let [y,z]=ring(j%S);return new THREE.Vector3(0,1.012*y,1.012*z);});
 const marker=new THREE.Group();let wire=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loopPts.slice(0,-1),true),96,.021,12,true),mat(0xf1f7ff,.25,.18));marker.add(wire);
 for(let j=0;j<5;j++){let s=new THREE.Mesh(new THREE.SphereGeometry(.029,16,12),mat(0xf4f9ff,.28,.21));s.position.set(0,.295,-.51+j*.255);marker.add(s);}
 scene.add(marker);
 // Reference line outside sample on plinth, fixed at initial join; no phantom inside material.
 const camera=new THREE.OrthographicCamera(-4,4,3,-3,.04,80);
 const temp=new THREE.Color(),colorCheck=new THREE.Color();
 let lastW=0,lastH=0;
 function draw(index){
  const row=c.c[index],mk=c.markers[index];
  let error=0;
  for(let i=0;i<N;i++){let x=Xpos(i),f=interp(row,x);temp.copy(colB).lerp(colA,f);
   for(let j=0;j<S;j++){let k=i*S+j;conc[k]=f;temp.toArray(colors,k*3);}
   colorCheck.fromArray(colors,i*S*3);error=Math.max(error,Math.abs(conc[i*S]-f),Math.abs(colorCheck.r-temp.r),Math.abs(colorCheck.g-temp.g),Math.abs(colorCheck.b-temp.b));
  }
  geo.attributes.color.needsUpdate=true;geo.attributes.composition.needsUpdate=true;
  marker.position.x=worldX(mk);
  let w=canvas.clientWidth,h=canvas.clientHeight;if(w!==lastW||h!==lastH){renderer.setSize(w,h,false);lastW=w;lastH=h;}
  let aspect=w/h,span=7.65,vert=Math.max(2.15,span/aspect);
  camera.left=-vert*aspect/2;camera.right=vert*aspect/2;camera.top=vert/2;camera.bottom=-vert/2;
  camera.position.set(2.2,5.8,10.5);camera.lookAt(0,-.10,0);camera.updateProjectionMatrix();renderer.render(scene,camera);
  let gl=renderer.getContext();const pixel=new Uint8Array(4);gl.readPixels(canvas.width>>1,canvas.height>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
  return {error,markerError:Math.abs(marker.position.x/worldX(1)-mk),calls:renderer.info.render.calls,gl:gl.getError()};
 }
 return {draw};
}
const cases=[data.cases[1],data.cases[2]],views=[specimen(document.querySelector('#view1'),cases[0]),specimen(document.querySelector('#view2'),cases[1])];
function graph(idx,k){
 const row=cases[k].c[idx],marker=cases[k].markers[idx],x=v=>22+340*(v+4)/8,y=v=>74-61*v;
 let p=row.filter((_,i)=>i%4===0).map((v,i)=>(i?'L':'M')+x(data.cases[k+1].x[i*4]).toFixed(2)+','+y(v).toFixed(2)).join(' ');
 const eq=data.cases[0].c[idx].filter((_,i)=>i%4===0).map((v,i)=>(i?'L':'M')+x(data.cases[0].x[i*4]).toFixed(2)+','+y(v).toFixed(2)).join(' ');
 document.querySelector('#g'+(k+1)).innerHTML='<path d="M22 13V74H362 M192 13V74" stroke="#6c8195" stroke-width=".8" fill="none" stroke-dasharray="3 3"/><path d="'+eq+'" fill="none" stroke="#78919f" stroke-width="1.15" stroke-dasharray="4 3"/><path d="'+p+'" fill="none" stroke="#d9a35b" stroke-width="2.1"/><path d="M'+x(marker)+' 9V74" stroke="#f0f8ff" stroke-width="1.8"/><text x="6" y="17">1</text><text x="6" y="76">0</text><text x="22" y="87">A-rich</text><text x="333" y="87">B-rich</text>';
 document.querySelector('#m'+(k+1)).textContent=(marker>0?'+':'')+marker.toFixed(3);
}
function render(i){const idx=Math.max(0,Math.min(192,i));const metrics=views.map(v=>v.draw(idx));for(let k=0;k<2;k++)graph(idx,k);document.querySelector('#time').textContent='t = '+data.times[idx].toFixed(2)+' (model units)';return metrics;}
let paused=new URLSearchParams(location.search).has('capture'),index=0,last=performance.now();
if(paused)document.querySelector('#play').style.visibility='hidden';
document.querySelector('#play').onclick=()=>{paused=!paused;document.querySelector('#play').textContent=paused?'Play':'Pause';last=performance.now();};
function tick(now){if(!paused){index=(index+(now-last)*.024)%193;render(Math.floor(index));}last=now;requestAnimationFrame(tick);}
window.witness={render};render(0);requestAnimationFrame(tick);

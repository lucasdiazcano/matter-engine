import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const data=await (await fetch('frames.json')).json();
const ui=document.getElementById('ui');
let capture=new URLSearchParams(location.search).has('capture');document.body.classList.toggle('capture',capture);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:capture});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.setClearColor(0x06101d);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;document.body.prepend(renderer.domElement);
const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(33,innerWidth/innerHeight,.01,100);
const pmrem=new THREE.PMREMGenerator(renderer), room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,.05).texture;room.dispose();pmrem.dispose();
const key=new THREE.DirectionalLight(0xfff3db,2.1);key.position.set(-1,3,4);scene.add(key);
const rim=new THREE.DirectionalLight(0x8dd7ff,2.5);rim.position.set(2,-1,-3);scene.add(rim);
const sphere=new THREE.SphereGeometry(.020,16,12);
const materials=[new THREE.MeshPhysicalMaterial({color:0x21acc7,metalness:.12,roughness:.21,clearcoat:1,clearcoatRoughness:.08}),new THREE.MeshPhysicalMaterial({color:0xd98b37,metalness:.32,roughness:.22,clearcoat:1,clearcoatRoughness:.1})];
const populations=materials.map((m)=>{const obj=new THREE.InstancedMesh(sphere,m,120);obj.frustumCulled=false;scene.add(obj);return obj});
const guides=new THREE.Group();scene.add(guides);
// Very faint transparent cuts of the pressure field; no physical membrane.
for(let j=0;j<=6;j++){
 const x=-1.125+j*.375,positive=j%2===1;
 const color=positive?0x6bd7e8:0xe7aa60;
 const plane=new THREE.Mesh(new THREE.PlaneGeometry(.72,1.02),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.058,side:THREE.DoubleSide,depthWrite:false}));
 plane.rotation.y=Math.PI/2;plane.position.x=x;plane.renderOrder=2;guides.add(plane);
 const pts=[new THREE.Vector3(x,-.52,-.36),new THREE.Vector3(x,-.52,.36),new THREE.Vector3(x,.52,.36),new THREE.Vector3(x,.52,-.36),new THREE.Vector3(x,-.52,-.36)];
 const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color,transparent:true,opacity:.34}));guides.add(l);
}
// Outer observational bounds only, no walls.
const box=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.28,1.06,.76)),new THREE.LineBasicMaterial({color:0x6e98b7,transparent:true,opacity:.19}));scene.add(box);
const matrix=new THREE.Matrix4();
const trailIds=[9,18,43,67,84,106];
const trails=materials.map((_,a)=>{let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(trailIds.length*6),3));const line=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:a===0?0x63d9e9:0xe9b16b,transparent:true,opacity:.55,depthWrite:false}));line.frustumCulled=false;scene.add(line);return line;});
function view(){
 const vertical=innerHeight>innerWidth;
 camera.aspect=innerWidth/innerHeight;camera.near=.01;camera.far=100;
 if(vertical){camera.position.set(2.0,2.1,7.25);camera.up.set(1,0,0);camera.lookAt(0,0,0);camera.fov=33;}
 else {camera.position.set(1.45,.88,5.12);camera.up.set(0,1,0);camera.lookAt(0,0,0);camera.fov=28;}
 camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);
}
let frame=0;function draw(i){
 frame=Math.max(0,Math.min(data.frames.length-1,Math.round(i)));
 const f=data.frames[frame];
 for(let a=0;a<2;a++){
  let near=0;
  f[a].forEach((p,j)=>{matrix.makeTranslation(...p);populations[a].setMatrixAt(j,matrix);
   const offset=a===0?.5:0;const q=(p[0]+1.125)/.75-offset;
   if(Math.abs(q-Math.round(q))*.75<.012)near++;
  });
  populations[a].instanceMatrix.needsUpdate=true;
  const points=trails[a].geometry.attributes.position;
  const prior=data.frames[Math.max(0,frame-8)][a];
  trailIds.forEach((j,k)=>{points.setXYZ(k*2,...prior[j]);points.setXYZ(k*2+1,...f[a][j]);});points.needsUpdate=true;
  const pct=Math.round(100*near/f[a].length);document.getElementById('p'+a).textContent=pct+'%';document.getElementById('b'+a).style.width=pct+'%';
 }
 document.getElementById('time').textContent=data.times[frame].toFixed(1)+' s';document.getElementById('seek').value=frame;
 renderer.render(scene,camera);
 return {frame,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,gl:renderer.getContext().getError()};
}
window.renderFrame=draw;view();window.addEventListener('resize',()=>{view();draw(frame)});
let running=!capture;
document.getElementById('play').onclick=e=>{running=!running;e.target.textContent=running?'Pause':'Play'};
document.getElementById('seek').oninput=e=>{running=false;document.getElementById('play').textContent='Play';draw(+e.target.value)};
let prev=performance.now();function tick(t){if(running&&t-prev>1000/24){draw((frame+1)%120);prev=t}requestAnimationFrame(tick)}draw(0);if(!capture)requestAnimationFrame(tick);window.ready=true;

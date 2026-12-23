import * as THREE from './node_modules/three/build/three.module.js';
import {mergeGeometries} from './node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
const data=await (await fetch('./data.json')).json();
const {x_mm:x,radius_mm:rad,control_radius_mm:cr,times,front_mm:fr,control_front_mm:cf,saturation:fa,control_saturation:fb}=data;
const n=24, sections=x.length-1, lastFrame=times.length-1;
const sample=(r,s)=>{let j=Math.min(sections-1,Math.floor(s/6*sections));let u=(s-x[j])/(x[j+1]-x[j]);return r[j]*(1-u)+r[j+1]*u};
function geometry(r,length,wall=false){
  // Uniform axial samples for the non-receding liquid surface. Lower half wall
  // opened as cutaway; no wall thickness/meniscus curvature claims.
  const M=wall?96:96, A=wall?12:n;
  const p=[],indices=[];
  for(let i=0;i<=M;i++){
    let s=length*i/M, radius=sample(r,s)*(wall?1.12:1);
    for(let j=0;j<=A;j++){
      let a=wall?Math.PI+j*Math.PI/A:j*2*Math.PI/A;
      p.push(s-3,Math.sin(a)*radius,Math.cos(a)*radius);
    }
  }
  for(let i=0;i<M;i++)for(let j=0;j<A;j++){
    let k=i*(A+1)+j,l=k+A+1;indices.push(k,l,k+1,k+1,l,l+1);
  }
  if(!wall){let c=p.length/3;p.push(length-3,0,0);let k=M*(A+1);for(let j=0;j<A;j++)indices.push(c,k+j,k+j+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(indices);g.computeVertexNormals();return g;
}
function create(target,control){
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});renderer.localClippingEnabled=true;
  renderer.setClearColor(0x09131e,0); renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
  target.appendChild(renderer.domElement);
  const scene=new THREE.Scene(), g=new THREE.Group();scene.add(g);
  const camera=new THREE.OrthographicCamera(-4,4,2,-2,.1,40);camera.position.set(1.8,3.7,13);camera.lookAt(0,0,0);
  scene.add(new THREE.HemisphereLight(0xbfdfff,0x21303a,.85));
  for (const [p,col,int] of [[[1,6,6],0xffead5,2.4],[[-5,2,0],0x8fcafa,1.6],[[0,-1,-5],0xffd29e,1.7]]){
    const l=new THREE.DirectionalLight(col,int);l.position.set(...p);scene.add(l);
  }
  const wall=new THREE.MeshStandardMaterial({color:0x283c48,metalness:.35,roughness:.62,side:THREE.DoubleSide});
  const edges=new THREE.MeshStandardMaterial({color:0x64808f,metalness:.35,roughness:.35});
  const water=new THREE.MeshPhysicalMaterial({color:0x13758a,metalness:.11,roughness:.19,clearcoat:1,clearcoatRoughness:.09,side:THREE.DoubleSide});
  const tip=new THREE.MeshStandardMaterial({color:0xc3f9ff,metalness:.16,roughness:.25,emissive:0x23656d,emissiveIntensity:.15,side:THREE.DoubleSide});
  let items=[],walls=[],lips=[],plates=[];
  const caps=new THREE.InstancedMesh(new THREE.CircleGeometry(1,32),tip,12);caps.frustumCulled=false;g.add(caps);const dummy=new THREE.Object3D();dummy.rotation.y=Math.PI/2;
  for(let i=0;i<12;i++){
    const r=control?x.map(()=>cr[i]):rad[i];
    const holder=new THREE.Group();
    // An exploded cutaway display: 12 optically separated channels.
    holder.position.set(0,(i-5.5)*.36,(i%2)*.10-.05);
    g.add(holder);
    walls.push(geometry(r,6,true).translate(holder.position.x,holder.position.y,holder.position.z));
    // lip along horizontal cut edge outlines the tapered geometry.
    for(let sign of [-1,1]){
      let pts=x.map((v,j)=>new THREE.Vector3(v-3,0,sign*r[j]*1.12));
      const line=new THREE.CatmullRomCurve3(pts);
      lips.push(new THREE.TubeGeometry(line,64,.009,5,false).translate(holder.position.x,holder.position.y,holder.position.z));
    }
    const plane=new THREE.Plane(new THREE.Vector3(-1,0,0),-3);const wm=water.clone();wm.clippingPlanes=[plane];const wet=new THREE.Mesh(geometry(r,6),wm);holder.add(wet);
    const disc=new THREE.Object3D();disc.rotation.y=Math.PI/2;holder.add(disc);
    items.push({r,wet,disc,plane,holder});
  }
  // End plates separated from the cutaway; physically illustrative only.
  for(let q of [-1,1]){
    plates.push(new THREE.BoxGeometry(.12,4.31,.35).translate(q*3.11,0,0));
  }
  for(const [parts,material] of [[walls,wall],[lips,edges],[plates,new THREE.MeshStandardMaterial({color:0x182d40,roughness:.35,metalness:.5})]]){
    const joined=mergeGeometries(parts,false);if(!joined)throw new Error('static merge failed');g.add(new THREE.Mesh(joined,material));parts.forEach(p=>p.dispose());
  }
  function resize(){
    const w=target.clientWidth,h=target.clientHeight;renderer.setSize(w,h,false);
    const aspect=w/h;let hh=Math.max(2.22,3.58/aspect);camera.left=-hh*aspect;camera.right=hh*aspect;camera.top=hh;camera.bottom=-hh;camera.updateProjectionMatrix();
  }
  function draw(front){
    for(let i=0;i<12;i++){const a=items[i],length=front[i];a.wet.visible=a.disc.visible=length>1e-7;a.plane.constant=length-3;a.disc.position.set(length-3,0,0);a.disc.scale.setScalar(sample(a.r,length)*1.015);dummy.position.set(length>1e-7?length-3:-1000,a.holder.position.y,a.holder.position.z);dummy.scale.setScalar(length>1e-7?sample(a.r,length)*1.015:1e-6);dummy.updateMatrix();caps.setMatrixAt(i,dummy.matrix);}
    caps.instanceMatrix.needsUpdate=true;renderer.render(scene,camera);
  }
  resize();function probes(){let box=renderer.domElement.getBoundingClientRect();let project=v=>{v.project(camera);return [(v.x+1)*box.width/2+box.x,(1-v.y)*box.height/2+box.y]};return items.map(a=>{let x=a.disc.position.x;return {front:x+3,plane:a.plane.constant+3,start:project(a.holder.localToWorld(new THREE.Vector3(-3,0,0))),end:project(a.holder.localToWorld(new THREE.Vector3(3,0,0))),head:project(a.disc.getWorldPosition(new THREE.Vector3()))}})}return {draw,resize,renderer,probes};
}
const A=create(document.getElementById('stageA'),false),B=create(document.getElementById('stageB'),true);
let ix=0, running=!new URLSearchParams(location.search).has('capture'), anchor=performance.now(), anchorFrame=0;
if(!running)document.body.classList.add('capture');
function setFrame(i){
  ix=Math.max(0,Math.min(lastFrame,Math.round(i)));A.draw(fr[ix]);B.draw(cf[ix]);
  document.getElementById('clock').textContent=times[ix].toFixed(2)+' s';
  document.getElementById('a').textContent=(fa[ix]*100).toFixed(1)+'%';document.getElementById('b').textContent=(fb[ix]*100).toFixed(1)+'%';
  document.getElementById('barA').style.width=(fa[ix]*100)+'%';document.getElementById('barB').style.width=(fb[ix]*100)+'%';
  document.getElementById('seek').max=lastFrame;document.getElementById('seek').value=ix;
}
window.benchFrame=i=>{let t=performance.now();setFrame(i);A.renderer.getContext().finish();B.renderer.getContext().finish();for(const r of [A.renderer,B.renderer]){const gl=r.getContext();gl.readPixels(gl.drawingBufferWidth>>1,gl.drawingBufferHeight>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));}return performance.now()-t};window.setFrame=setFrame;window.probes=()=>[A.probes(),B.probes()];window.inspectLab=()=>({i:ix,front:fr[ix],control:cf[ix],saturation:fa[ix],calls:[A.renderer.info.render.calls,B.renderer.info.render.calls],errors:[A.renderer.getContext().getError(),B.renderer.getContext().getError()]});
window.addEventListener('resize',()=>{A.resize();B.resize();setFrame(ix)});
document.getElementById('seek').addEventListener('input',e=>{running=false;document.getElementById('pause').textContent='Play';setFrame(+e.target.value)});
document.getElementById('pause').addEventListener('click',e=>{running=!running;if(running){anchor=performance.now();anchorFrame=ix;}e.target.textContent=running?'Pause':'Play'});
setFrame(0);function tick(t){if(running){const next=Math.floor(anchorFrame+(t-anchor)*lastFrame/(times[lastFrame]*1000))%times.length;if(next!==ix)setFrame(next);}requestAnimationFrame(tick)}requestAnimationFrame(tick);

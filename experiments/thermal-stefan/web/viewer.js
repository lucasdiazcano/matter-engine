import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
const qs=new URLSearchParams(location.search),capture=qs.has('capture');if(capture)document.body.classList.add('capture');
const canvas=document.querySelector('#view'),stage=document.querySelector('#stage'),status=document.querySelector('#status');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:capture,alpha:false,powerPreference:'low-power'});
renderer.setPixelRatio(1);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#080d17');
const room=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(renderer);let env=pmrem.fromScene(room,.035);scene.environment=env.texture;scene.environmentIntensity=.75;room.dispose();pmrem.dispose();
const camera=new THREE.PerspectiveCamera(33,1,.1,30);let az=1.05,elev=.38;
const light=new THREE.DirectionalLight('#e0f0ff',1.8);light.position.set(-3.3,5,4);light.castShadow=true;light.shadow.mapSize.set(1024,1024);Object.assign(light.shadow.camera,{left:-2.2,right:2.2,top:2.2,bottom:-2.2,near:.1,far:14});light.shadow.bias=-.00015;light.shadow.normalBias=.014;scene.add(light);
const fill=new THREE.DirectionalLight('#74cefd',1.05);fill.position.set(4,1,-2);scene.add(fill);
const warm=new THREE.DirectionalLight('#ffce8b',1.6);warm.position.set(1,3,-5);scene.add(warm);
scene.add(new THREE.HemisphereLight('#9ab8dc','#253047',.48));
const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.24,color:'#02050b'}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.1;floor.receiveShadow=true;scene.add(floor);
const ring=new THREE.Mesh(new THREE.TorusGeometry(.91,.005,6,128),new THREE.MeshBasicMaterial({color:'#476274',transparent:true,opacity:.40}));ring.rotation.x=Math.PI/2;ring.position.y=-1.075;scene.add(ring);
const material=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.31,metalness:0,ior:1.31,transmission:.43,thickness:.55,attenuationDistance:2.0,attenuationColor:new THREE.Color('#a5d6f1'),clearcoat:.40,clearcoatRoughness:.23,side:THREE.DoubleSide,envMapIntensity:.86});
let mesh=new THREE.Mesh(new THREE.BufferGeometry(),material);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
const c1=new THREE.Color('#a9d7f0'),c2=new THREE.Color('#c8eeff'),m1=c1,m2=c2;
const cage=new THREE.Mesh(new THREE.BoxGeometry(2,2,2),new THREE.MeshPhysicalMaterial({color:'#60b8dd',roughness:.12,metalness:0,opacity:.10,transparent:true,depthWrite:false,side:THREE.DoubleSide,clearcoat:1}));scene.add(cage);
const edges=new THREE.LineSegments(new THREE.EdgesGeometry(cage.geometry),new THREE.LineBasicMaterial({color:'#6d9ab9',transparent:true,opacity:.48}));scene.add(edges);
const metadata=await fetch('../output/results.json').then(r=>r.json());
let kind='uniform',frame=0,ticket=0,playing=false,last=0,raf=0,drag=null;
const dataCache=new Map();
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();render();}
function render(){camera.position.set(5.8*Math.cos(elev)*Math.sin(az),5.8*Math.sin(elev)+.02,5.8*Math.cos(elev)*Math.cos(az));camera.lookAt(0,-.09,0);renderer.render(scene,camera);}
async function data(name,i){const key=name+'/'+String(i).padStart(3,'0');if(dataCache.has(key))return dataCache.get(key);const promise=fetch('../output/mesh/'+key+'.bin').then(r=>{if(!r.ok)throw new Error('Missing mesh');return r.arrayBuffer()});dataCache.set(key,promise);if(dataCache.size>8)dataCache.delete(dataCache.keys().next().value);return promise;}
async function setFrame(name,i){if(!['uniform','asymmetric'].includes(name)||!Number.isInteger(i)||i<0||i>71)throw new Error('bad frame');const my=++ticket,b=await data(name,i);if(my!==ticket)return false;const view=new DataView(b),n=view.getUint32(0,true),m=view.getUint32(4,true);if(8+n*28+m*4!==b.byteLength||m%3)throw new Error('malformed mesh');
 const a=new Float32Array(b,8,7*n),p=new Float32Array(3*n),no=new Float32Array(3*n),col=new Float32Array(3*n);let ca=name==='uniform'?c1:m1,cb=name==='uniform'?c2:m2;
 for(let j=0;j<n;j++){for(let k=0;k<3;k++){p[3*j+k]=a[7*j+k];no[3*j+k]=a[7*j+k+3];}let w=a[7*j+6]*.64;col[3*j]=ca.r+(cb.r-ca.r)*w;col[3*j+1]=ca.g+(cb.g-ca.g)*w;col[3*j+2]=ca.b+(cb.b-ca.b)*w;}
 const indices=new Uint32Array(b,8+28*n,m);for(const idx of indices)if(idx>=n)throw new Error('bad index');
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(no,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(new THREE.BufferAttribute(indices,1));g.computeBoundingSphere();mesh.geometry.dispose();mesh.geometry=g;mesh.visible=n>0;cage.material.opacity=.04+.12*metadata[name].stats[i].melt;
 kind=name;frame=i;document.querySelector('#case').value=kind;document.querySelector('#frame').value=frame;document.querySelector('#section').src='../output/mesh/'+kind+'/'+String(i).padStart(3,'0')+'.png';
 const s=metadata[kind].stats[i];status.textContent='t = '+s.t.toFixed(3)+' · melted '+(100*s.melt).toFixed(1)+'% · energy '+s.energy.toFixed(4);render();return {n,triangles:m/3,draws:renderer.info.render.calls,glError:renderer.getContext().getError()};
}
function stop(){playing=false;ticket++;cancelAnimationFrame(raf);document.querySelector('#play').textContent='Play';}
async function tick(now){if(!playing)return;if(now-last>100){last=now;await setFrame(kind,(frame+1)%72);}if(playing)raf=requestAnimationFrame(tick);}
document.querySelector('#play').onclick=()=>{if(playing){stop();return;}playing=true;last=performance.now();document.querySelector('#play').textContent='Pause';raf=requestAnimationFrame(tick);};
document.querySelector('#case').onchange=e=>{stop();setFrame(e.target.value,frame)};
document.querySelector('#frame').oninput=e=>{stop();setFrame(kind,+e.target.value)};
document.querySelector('#reset').onclick=()=>{az=1.05;elev=.38;render()};
canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);canvas.addEventListener('pointermove',e=>{if(!drag)return;az+=(e.clientX-drag[0])*.006;elev=Math.max(-.15,Math.min(.8,elev+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];render()});
new ResizeObserver(resize).observe(stage);resize();
window.lab={setFrame,render,setView:(a,b)=>{az=a;elev=b;render()},inspect:()=>({kind,frame,az,elev,playing,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,glError:renderer.getContext().getError()}),stop};
await setFrame(kind,0);window.ready=true;

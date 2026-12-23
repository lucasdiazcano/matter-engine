import * as THREE from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const canvas=document.querySelector('canvas'),r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
r.setSize(innerWidth,innerHeight,false);r.setPixelRatio(devicePixelRatio);r.toneMapping=THREE.ACESFilmicToneMapping;r.setClearColor(0x101b27);
const s=new THREE.Scene(),gltf=await new GLTFLoader().loadAsync('Nematic-optical-lab.glb');s.add(gltf.scene);
s.add(new THREE.HemisphereLight(0xb5dfff,0x2e3541,2));
for(const [p,c,i] of [[[0,8,5],0xffe5ca,2],[[5,4,-5],0x99c9ff,2]]){const l=new THREE.DirectionalLight(c,i);l.position.set(...p);s.add(l);}
const bounds=new THREE.Box3().setFromObject(gltf.scene),center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());
const camera=new THREE.PerspectiveCamera(35,innerWidth/innerHeight,.01,100);
let objects=0,field=null;
gltf.scene.traverse(o=>{if(o.isMesh){objects++;const a=o.geometry.attributes._director_tilt;if(a)field=a;}});
if(!field)throw Error('custom tilt attribute missing');
window.asset={render(angle){
 const distance=1.30*size.length();
 camera.position.copy(center).add(new THREE.Vector3(Math.sin(angle)*distance,.8*distance,Math.cos(angle)*distance));
 camera.lookAt(center);r.render(s,camera);
 return {objects,tiltCount:field.count,tiltMin:Math.min(...field.array),tiltMax:Math.max(...field.array),calls:r.info.render.calls,gl:r.getContext().getError(),bounds:size.toArray()};
}};
asset.render(.5);

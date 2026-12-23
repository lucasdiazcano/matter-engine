import * as THREE from './node_modules/three/build/three.module.js';
const manifest=await (await fetch('./data/manifest.json')).json(), canvas=document.querySelector('canvas');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,100);
const U={aspect:{value:1},zoom:{value:7.7}};
const mats=[new THREE.MeshPhysicalMaterial({color:0x6acbe9,roughness:.34,metalness:.20,clearcoat:.42,clearcoatRoughness:.22,side:THREE.DoubleSide}),new THREE.MeshPhysicalMaterial({color:0xdcb16d,roughness:.37,metalness:.18,clearcoat:.32,side:THREE.DoubleSide})];
const surfaces=mats.map(mat=>{const mesh=new THREE.Mesh(new THREE.BufferGeometry(),mat);scene.add(mesh);return mesh});
scene.add(new THREE.HemisphereLight(0xd4e9ff,0x172a49,1.8));
function light(c,intensity,pos){const l=new THREE.DirectionalLight(c,intensity);l.position.set(...pos);scene.add(l)}
light(0xfff1d3,3.3,[-5,-7,10]);light(0x86c9ff,1.8,[7,2,4]);light(0xb6eaff,2.2,[-3,8,-1]);
const pdir=new THREE.Vector3(-.40,1,.24).normalize(),pright=new THREE.Vector3().crossVectors(pdir,new THREE.Vector3(0,0,1)).normalize(),pup=new THREE.Vector3().crossVectors(pright,pdir).normalize();
const target=new THREE.Vector3();function proj(p){const v=new THREE.Vector3(...p).sub(target);return [innerWidth*.5+v.dot(pright)/U.zoom.value/ U.aspect.value*innerWidth*.5,innerHeight*.5-v.dot(pup)/U.zoom.value*innerHeight*.5]}
const start=[-2.6,0,-2], cg=manifest.mean_group_velocity,cp=manifest.mean_phase_velocity;
let index=0,paused=new URLSearchParams(location.search).has('capture'),pending=false,loadId=0;
if(paused)document.documentElement.classList.add('capture');
function labels(){
  const svg=document.querySelector('svg');svg.setAttribute('viewBox',`0 0 ${innerWidth} ${innerHeight}`);
  const t=42*index/120, a=proj(start), b=proj(start.map((v,i)=>v+42*cg[i])), c=proj(start.map((v,i)=>v+42*cp[i]));
  const rec=manifest.records;let j=Math.min(3,Math.floor(t/10.5)), f=(t-rec[j].t)/10.5;const current=proj(rec[j].centroid.map((v,d)=>v+(rec[j+1].centroid[d]-v)*f));
  const mobile=innerWidth<innerHeight;
  const endPhase=mobile?[c[0]-8,c[1]+22]:[c[0]+12,c[1]+7];
  svg.innerHTML=`<defs><marker id="g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#bce8fa"/></marker><marker id="p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#e8c48b"/></marker></defs>
    <path d="M${a.join(' ')}L${b.join(' ')}" fill="none" stroke="#bce8fa" stroke-width="1.4" stroke-dasharray="5 6" marker-end="url(#g)" opacity=".85"/><path d="M${a.join(' ')}L${c.join(' ')}" fill="none" stroke="#e8c48b" stroke-width="1.4" stroke-dasharray="5 6" marker-end="url(#p)" opacity=".85"/>
    <circle cx="${current[0]}" cy="${current[1]}" r="5" fill="none" stroke="#f1f7fe" stroke-width="1.5"/>
    <text x="${b[0]+10}" y="${b[1]-10}" fill="#bce8fa">Energy center</text><text x="${endPhase[0]}" y="${endPhase[1]}" text-anchor="${mobile?'end':'start'}" fill="#e8c48b">Crests</text>`;
}

function resize(){renderer.setSize(innerWidth,innerHeight);U.aspect.value=innerWidth/innerHeight;U.zoom.value=innerWidth<innerHeight?11.4:6.7;target.set(0,0,innerWidth<innerHeight?0:-.65);camera.left=-U.zoom.value*U.aspect.value;camera.right=-camera.left;camera.top=U.zoom.value;camera.bottom=-camera.top;camera.up.set(0,0,1);camera.position.copy(pdir).multiplyScalar(-22).add(target);camera.lookAt(target);camera.updateProjectionMatrix();labels();renderer.render(scene,camera)}
addEventListener('resize',resize);
async function frame(i,baseline=false){const id=++loadId;i=Math.min(120,Math.max(0,Math.round(i)));const raw=await(await fetch(`data/${String(i).padStart(3,'0')}.mesh`)).arrayBuffer();if(id!==loadId)return;
 const dv=new DataView(raw);let o=0;for(const mesh of surfaces){const n=dv.getUint32(o,true),m=dv.getUint32(o+4,true);o+=8;const pos=new Float32Array(raw,o,n*3);o+=n*12;const nor=new Float32Array(raw,o,n*3);o+=n*12;const idx=new Uint32Array(raw,o,m);o+=m*4;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setIndex(new THREE.BufferAttribute(idx,1));mesh.geometry.dispose();mesh.geometry=g;mesh.material.color.set(baseline?0x6acbe9:(mesh===surfaces[0]?0x6acbe9:0xdcb16d));}
  index=i;document.querySelector('#seek').value=i;document.querySelector('#timer').textContent=`${(42*i/120).toFixed(1)} s · model time`;labels();renderer.render(scene,camera);return renderer.info.render;
}
window.renderFrame=frame;window.stats=()=>({index,paused,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,gl:renderer.getContext().getError()});
document.querySelector('#toggle').onclick=()=>{paused=!paused;document.querySelector('#toggle').textContent=paused?'Play':'Pause'};
document.querySelector('#seek').oninput=(e)=>{paused=true;document.querySelector('#toggle').textContent='Play';frame(+e.target.value)};
resize();await frame(0);window.ready=true;
setInterval(async()=>{if(!paused&&!pending){pending=true;await frame((index+1)%121);pending=false}},1000/24);

import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const data=await (await fetch('./data.json')).json(), rig=document.getElementById('rig');
const capture=new URLSearchParams(location.search).has('capture');
if(capture)document.body.classList.add('capture');
const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(devicePixelRatio);renderer.setClearColor(0,0);
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17;
rig.prepend(renderer.domElement);
const scene=new THREE.Scene(), camera=new THREE.OrthographicCamera();
const pmrem=new THREE.PMREMGenerator(renderer), env=new RoomEnvironment();
scene.environment=pmrem.fromScene(env,.04).texture;env.dispose();pmrem.dispose();
const light=new THREE.DirectionalLight(0xe4f3ff,3.0);light.position.set(-3,5,7);scene.add(light);
const rim=new THREE.DirectionalLight(0xffce9c,2);rim.position.set(4,4,-5);scene.add(rim);
scene.add(new THREE.HemisphereLight(0xd9edff,0x20232d,1.4));
const metal=new THREE.MeshStandardMaterial({color:0x59697d,metalness:.78,roughness:.26});
const dark=new THREE.MeshStandardMaterial({color:0x1a2b3b,metalness:.8,roughness:.48});
const marks=new THREE.MeshStandardMaterial({color:0xf3ede0,metalness:.28,roughness:.24});
const colors=[0x327ba6,0xbd7c3c,0x9659b3], css=['#8bdaff','#f0c28b','#dda7fc'];
const rows=[];
const L=3.6, x0=-2.6;
function mesh(geo,mat,parent,x,y,z){const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);parent.add(o);return o}
const profile=[];
for(let j=0;j<=96;j++){
 const x=j/96, edge=Math.max(0,1-Math.min(x,1-x)*5);
 const r=.20+.11*edge*edge*(3-2*edge);profile.push(new THREE.Vector2(r,(x-.5)*L));
}
profile.unshift(new THREE.Vector2(0,-L/2));profile.push(new THREE.Vector2(0,L/2));
const couponGeo=new THREE.LatheGeometry(profile,64);couponGeo.rotateZ(-Math.PI/2);
const ringGeo=new THREE.TorusGeometry(.208,.013,8,48);ringGeo.rotateY(Math.PI/2);
for(let j=0;j<3;j++){
 const y=(1-j)*1.6;const row=new THREE.Group();row.position.y=y;scene.add(row);
 const sample=new THREE.Group();row.add(sample);
 const poly=new THREE.MeshPhysicalMaterial({color:colors[j],metalness:.08,roughness:.23,clearcoat:.92,clearcoatRoughness:.14,
    iridescence:.18,iridescenceIOR:1.4,iridescenceThicknessRange:[100,260]});
 mesh(couponGeo,poly,sample,0,0,0);
 const rings=new THREE.InstancedMesh(ringGeo,marks,9);sample.add(rings);
 for(let k=1;k<10;k++){const edge=Math.max(0,1-Math.min(k/10,1-k/10)*5),scale=1+(.11/.20)*edge*edge*(3-2*edge);
  rings.setMatrixAt(k-1,new THREE.Matrix4().compose(new THREE.Vector3((k/10-.5)*L,0,0),new THREE.Quaternion(),new THREE.Vector3(1,scale,scale)));
 }rings.instanceMatrix.needsUpdate=true;

 const fixed=new THREE.Group(), moving=new THREE.Group();row.add(fixed,moving);
 fixed.position.x=x0;moving.position.x=x0+L;
 for(const g of [fixed,moving]){
  mesh(new RoundedBoxGeometry(.30,.76,.75,3,.055),metal,g,0,0,0);
  mesh(new RoundedBoxGeometry(.15,.48,.80,2,.035),dark,g,0,0,0);
  for(const z of [-.29,.29]){mesh(new THREE.CylinderGeometry(.06,.06,.04,16),marks,g,0,.40,z)}
 }
 mesh(new THREE.BoxGeometry(5.9,.11,.5),dark,row,0,-.64,-.23);
 const reference=mesh(new THREE.BoxGeometry(.022,.23,.25),marks,row,x0+L,-.60,.08);
 rows.push({sample,moving,reference});
}
function resize(){const w=rig.clientWidth,h=rig.clientHeight;renderer.setSize(w,h,false);
 const a=w/h;const hh=Math.max(2.53,3.38/a);camera.left=-hh*a;camera.right=hh*a;camera.top=hh;camera.bottom=-hh;
 camera.position.set(0.4,2.5,13);camera.lookAt(0,0,0);camera.updateProjectionMatrix();camera.updateMatrixWorld();
 document.querySelectorAll(".mat").forEach((label,j)=>{const pp=new THREE.Vector3(0,(1-j)*1.6+.51,0).project(camera);label.style.top=((1-pp.y)*.5*h-5)+"px"});}
window.addEventListener('resize',resize);resize();
const g=document.getElementById('graph'), x=t=>42+t/8*348,y=e=>244-e/.115*211;
let grid='';
for(let p=0;p<=10;p+=2){grid+=`<line x1="42" x2="390" y1="${y(p/100)}" y2="${y(p/100)}" stroke="#41586a" stroke-opacity=".55"/><text x="33" y="${y(p/100)+5}" fill="#afc5d3" font-size="14" text-anchor="end">${p}%</text>`;}
for(let t=0;t<=8;t+=2)grid+=`<text x="${x(t)}" y="267" font-size="14" text-anchor="middle" fill="#afc5d3">${t}s</text>`;
const ns='http://www.w3.org/2000/svg';g.innerHTML=grid+'<rect x="'+x(.8)+'" y="20" width="'+(x(3.6)-x(.8))+'" height="224" fill="#bb9b6a" opacity=".07"/><line id="cursor" y1="20" y2="244" stroke="#dcecf1" stroke-dasharray="4 5" opacity=".8"/>';
const curves=css.map((c,j)=>{let p=document.createElementNS(ns,'path');p.setAttribute('stroke',c);p.setAttribute('fill','none');p.setAttribute('stroke-width','3');g.appendChild(p);return p});
const dots=css.map(c=>{let p=document.createElementNS(ns,'circle');p.setAttribute('fill',c);p.setAttribute('r','4.5');g.appendChild(p);return p});
let frame=0,playing=!capture,last=performance.now(),elapsed=0;
window.drawFrame=i=>{
 i=Math.max(0,Math.min(data.frames.length-1,i|0));frame=i;const r=data.frames[i];const t=r.t;
 rows.forEach(({sample,moving},j)=>{
  const lambda=1+3*r.e[j],trans=1/Math.sqrt(lambda);
  sample.scale.set(lambda,trans,trans);sample.position.x=x0+L*lambda/2;moving.position.x=x0+L*lambda;
  document.getElementById('e'+j).textContent=(100*r.e[j]).toFixed(2)+'%';
  curves[j].setAttribute('d',data.frames.slice(0,i+1).map((r,k)=>(k?'L':'M')+x(r.t).toFixed(2)+','+y(r.e[j]).toFixed(2)).join(' '));
  dots[j].setAttribute('cx',x(t));dots[j].setAttribute('cy',y(r.e[j]));
 });
 document.getElementById('cursor').setAttribute('x1',x(t));document.getElementById('cursor').setAttribute('x2',x(t));
 document.getElementById('phase').textContent=t<.8?'LOADING':t<3.6?'HOLDING LOAD':t<4.4?'UNLOADING':'RECOVERY';
 document.getElementById('stress').style.width=(100*r.s/.026)+'%';document.getElementById('load').textContent=(100*r.s/.026).toFixed(0)+'%';
 renderer.render(scene,camera);
 return {frame:i,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,gl:renderer.getContext().getError(),
   samples:rows.map(({sample,moving})=>({x:sample.position.x,scale:sample.scale.toArray(),grip:moving.position.x}))};
};
window.info=()=>({frame,playing,overflow:document.documentElement.scrollWidth>innerWidth});
document.getElementById('play').onclick=()=>{playing=!playing;document.getElementById('play').textContent=playing?'Pause':'Play';last=performance.now()};
function loop(now){if(playing){elapsed+=(now-last)/1000;window.drawFrame(Math.floor(elapsed*24)%192)}last=now;requestAnimationFrame(loop)}
window.drawFrame(0); if(!capture)requestAnimationFrame(loop);
window.ready=true;

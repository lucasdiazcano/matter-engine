import * as THREE from 'three';
const data=await (await fetch('./frames.json')).json();
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x080e18);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(devicePixelRatio);renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
document.body.prepend(renderer.domElement);
const camera=new THREE.OrthographicCamera();
scene.add(new THREE.HemisphereLight(0xbddcef,0x473323,2.15));
function light(color,intensity,x,y,z){const l=new THREE.DirectionalLight(color,intensity);l.position.set(x,y,z);scene.add(l)}
light(0xffe4c7,3.2,-4,7,6);light(0x72bfff,2.8,5,4,-4);
const steel=new THREE.MeshStandardMaterial({color:0x465365,metalness:.73,roughness:.28});
const brass=new THREE.MeshStandardMaterial({color:0xcba16b,metalness:.45,roughness:.29});
const edge=new THREE.MeshStandardMaterial({color:0x8cc9d2,metalness:.35,roughness:.3});
function cyl(rad,h,mat){return new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,h,72),mat)}
const floor=new THREE.Mesh(new THREE.PlaneGeometry(300,300),new THREE.MeshStandardMaterial({color:0x0a121e,roughness:.77}));floor.rotation.x=-Math.PI/2;floor.position.y=-.3;scene.add(floor);scene.fog=new THREE.FogExp2(0x080e18,.034);
const groups=[];
const low=new THREE.Color('#aa8a68'),high=new THREE.Color('#60c9e8');
const dummy=new THREE.Object3D(), color=new THREE.Color();
let seed=74;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
for(let j=0;j<2;j++){
 const root=new THREE.Group();scene.add(root);root.position.x=(j-.5)*2.8;
 const base=cyl(.94,.22,steel);base.position.y=-.11;root.add(base);
 const top=cyl(.94,.14,brass);root.add(top);
 const drainTop=cyl(.98,.035,edge);root.add(drainTop);
 if(j){const d=cyl(.95,.04,edge);d.position.y=.02;root.add(d)}
 // Transparent cage is omitted to expose pressure-coded section. Thin external rails fix reference height.
 for(const a of [-1.8,-.33]){const rail=cyl(.025,3.39,steel);rail.position.set(.99*Math.cos(a),1.59,.99*Math.sin(a));root.add(rail)}
 const geom=new THREE.CylinderGeometry(.82,.82,1,64,1,false);
 const slabs=new THREE.InstancedMesh(geom,new THREE.MeshStandardMaterial({metalness:.05,roughness:.88}),16);root.add(slabs);
 const grains=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.66,metalness:.08}),16*86);root.add(grains);
 const specs=[];
 for(let i=0;i<16;i++)for(let k=0;k<86;k++){
   const theta=2*Math.PI*(k/86+.010*(rand()-.5));
   specs.push([i,theta,.807+rand()*.012,.024+rand()*.022,rand(),rand()]);
 }
 // separate measuring reservoir: escaped pore-water volume is proportional to settlement
 const gauge=new THREE.Group();gauge.position.set(.99,0,.2);root.add(gauge);
 const tank=cyl(.105,1.25,new THREE.MeshStandardMaterial({color:0x617c89,transparent:true,opacity:.18,roughness:.2,depthWrite:false}));tank.position.y=.68;gauge.add(tank);
 const fluid=cyl(.087,1,new THREE.MeshStandardMaterial({color:0x65cafa,emissive:0x207e9e,emissiveIntensity:.32,roughness:.24}));gauge.add(fluid);
 for(let i=0;i<=5;i++){const ring=cyl(.112,.008,steel);ring.position.y=.055+i*.25;gauge.add(ring)}
 groups.push({root,top,drainTop,slabs,grains,specs,fluid});
}
function plot(t,q){return [22+213*t/.95,124-100*q]}
for(let j=0;j<2;j++){let p=data.map((r,i)=>{let xy=plot(r.t,r.columns[j].drain.reduce((a,b)=>a+b,0));return (i?"L":"M")+xy.join(" ")}).join(" ");document.querySelector("#line"+j).setAttribute("d",p)}
function setFrame(i){
 i=Math.max(0,Math.min(191,Math.round(i)));const row=data[i];
 for(let j=0;j<2;j++){const g=groups[j],v=row.columns[j],zp=v.z.map((z,k)=>3.2*(k/16-3*(k/16-z)));
   g.top.position.y=zp[16]+.075;g.drainTop.position.y=zp[16]+.011;
   for(let k=0;k<16;k++){let h=zp[k+1]-zp[k];dummy.position.set(0,(zp[k]+zp[k+1])/2,0);dummy.rotation.set(0,0,0);dummy.scale.set(1,h*.9995,1);dummy.updateMatrix();g.slabs.setMatrixAt(k,dummy.matrix);color.copy(low).lerp(high,v.p[k]);g.slabs.setColorAt(k,color)}
   for(let k=0;k<g.specs.length;k++){const [l,a,r,s,y,shade]=g.specs[k];const h=zp[l+1]-zp[l];dummy.position.set(r*Math.cos(a),zp[l]+h*(.28+y*.44),r*Math.sin(a));dummy.rotation.set(a*.9,shade*3,a);dummy.scale.set(s*1.1,s*.65*(h/.2),s);dummy.updateMatrix();g.grains.setMatrixAt(k,dummy.matrix);color.copy(low).lerp(high,v.p[l]).multiplyScalar(.68+shade*.26);g.grains.setColorAt(k,color)}
   g.slabs.instanceMatrix.needsUpdate=true;g.slabs.instanceColor.needsUpdate=true;g.grains.instanceMatrix.needsUpdate=true;g.grains.instanceColor.needsUpdate=true;
   const q=v.drain[0]+v.drain[1];g.fluid.scale.y=Math.max(.0001,1.18*q);g.fluid.position.y=.055+g.fluid.scale.y/2;
   document.getElementById(j?'b':'a').textContent=q>.999?' >99.9%':(100*q).toFixed(1)+'%';const xy=plot(row.t,q);document.querySelector('#dot'+j).setAttribute('cx',xy[0]);document.querySelector('#dot'+j).setAttribute('cy',xy[1]);
 }
 document.querySelector('#clock').textContent='T = '+row.t.toFixed(3);document.querySelector('#water').textContent=row.t<.025?'Both samples initially carry the load in pore water.':row.t<.22?'Water leaves the drained boundaries; the skeleton takes the load.':row.t<.65?'Two drainage paths shorten the pressure diffusion distance.':'Same final settlement. Two drains reach 90% in one quarter of the time.';
 document.querySelector('#slider').value=i;
 // subtle orbit changes during the experiment; same camera for both samples.
 camera.position.set(0.8+.23*Math.sin(i/191*Math.PI),3.0,11);camera.lookAt(0,1.48,0);renderer.render(scene,camera);
 window.current=i;
}
function resize(){const a=innerWidth/innerHeight;let h=a<1?10.2:6.5;camera.left=-h*a/2;camera.right=h*a/2;camera.top=h/2;camera.bottom=-h/2;camera.near=.1;camera.far=500;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);setFrame(window.current||0)}
window.addEventListener('resize',resize);let playing=true;let anchor=performance.now();let offset=0;
document.querySelector('#pause').onclick=()=>{playing=!playing;document.querySelector('#pause').textContent=playing?'Pause':'Play';offset=window.current;anchor=performance.now()};
document.querySelector('#slider').oninput=e=>{playing=false;document.querySelector('#pause').textContent='Play';setFrame(+e.target.value)};
window.setFrame=setFrame;
window.sceneStatus=()=>({frame:window.current,drawCalls:renderer.info.render.calls,glError:renderer.getContext().getError(), heights:groups.map(g=>g.top.position.y-.075), fluid:groups.map(g=>g.fluid.scale.y)});
if(location.search.includes('capture')){document.body.classList.add('capture');playing=false}
resize();window.ready=true;
function tick(now){requestAnimationFrame(tick);if(playing){setFrame((offset+Math.floor((now-anchor)*.024))%192)}}requestAnimationFrame(tick);
// Actual Three.js instance data, not just model variables.
window.auditPose=()=>groups.map(g=>{
  const m=new THREE.Matrix4(), c=new THREE.Color(), values=[];
  for(let i=0;i<16;i++){g.slabs.getMatrixAt(i,m);g.slabs.getColorAt(i,c);values.push({cy:m.elements[13],height:m.elements[5],rgb:[c.r,c.g,c.b]})}
  return values;
});

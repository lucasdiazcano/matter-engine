import * as THREE from './node_modules/three/build/three.module.js';
const data=await (await fetch('./data.json')).json();
const $=id=>document.getElementById(id);
const capture=location.search.includes('capture');if(capture)document.body.classList.add('capture');
const N=data.y.t_s.length;
const Z=new THREE.Vector3(0,0,1),Y=new THREE.Vector3(0,1,0);
const v=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const shellMat=new THREE.MeshStandardMaterial({color:0x354c59,metalness:.30,roughness:.33,side:THREE.DoubleSide});
const rimMat=new THREE.MeshStandardMaterial({color:0x7c9eaf,metalness:.5,roughness:.27});
const fluidMat=new THREE.MeshPhysicalMaterial({color:0x0d9eb4,metalness:.16,roughness:.20,clearcoat:1,clearcoatRoughness:.08});
const meniscusMat=new THREE.MeshStandardMaterial({color:0xc0f9ff,roughness:.17,metalness:.12,emissive:0x245463,emissiveIntensity:.4});
const crossMat=new THREE.MeshStandardMaterial({color:0xe5bd83,roughness:.28,emissive:0xe1ab54,emissiveIntensity:.35});
const fixedMat=new THREE.MeshStandardMaterial({color:0x203f50,metalness:.45,roughness:.45});
const dashMat=new THREE.LineDashedMaterial({color:0x476575,dashSize:.14,gapSize:.12});
const unitCylinder=new THREE.CylinderGeometry(1,1,1,36,1,false);
const sphere=new THREE.SphereGeometry(1,20,12);
function oriented(mesh,a,b,r,length=a.distanceTo(b)){
 const d=b.clone().sub(a).normalize();mesh.position.copy(a).addScaledVector(d,length*.5);
 mesh.quaternion.setFromUnitVectors(Y,d);mesh.scale.set(r,length,r);
 return mesh;
}
function build(stage){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0x0b1520,0);
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
 stage.appendChild(renderer.domElement);
 const scene=new THREE.Scene();const camera=new THREE.OrthographicCamera(-5,5,3,-3,.1,80);
 const group=new THREE.Group();scene.add(group);
 scene.add(new THREE.HemisphereLight(0xd5eeff,0x28303a,1.05));
 for(const [pos,col,power] of [[[-4,5,8],0xffead1,3.0],[[5,-2,4],0x98d8ff,2.0],[[0,7,-3],0xffc68b,1.2]]){
  const light=new THREE.DirectionalLight(col,power);light.position.set(...pos);scene.add(light);
 }
 const app={stage,renderer,scene,camera,group,fronts:[],flow:[],bounds:new THREE.Box3()};
 function resize(){
  const w=stage.clientWidth,h=stage.clientHeight;if(w<1||h<1)return;
  renderer.setSize(w,h,false);
  const aspect=w/h,span=Math.max(6.25,9.55/aspect);camera.left=-span*aspect/2;camera.right=span*aspect/2;camera.top=span/2;camera.bottom=-span/2;camera.updateProjectionMatrix();
 }
 new ResizeObserver(()=>{resize();draw(app)}).observe(stage);
 app.resize=resize;return app;
}
const apps=[build($('stage0')),build($('stage1'))];
function draw(app){app.renderer.render(app.scene,app.camera)}
function clear(app){for(const c of [...app.group.children]){app.group.remove(c);c.traverse(o=>{if(o.geometry&&o.geometry!==unitCylinder&&o.geometry!==sphere)o.geometry.dispose()})}app.fronts=[];app.flow=[];}
function tube(app,a,b,r,wet,bridge=false){
 const len=a.distanceTo(b),d=b.clone().sub(a).normalize();
 // Open cutaway shell around lower half of a circular tube. Its interior
 // radius is r, shell drawn at r*1.08. Fronts have true lengths/radii.
 const side=new THREE.Vector3().crossVectors(Z,d).normalize();
 const positions=[],idx=[];const S=22;
 for(let i=0;i<2;i++){const base=i?b:a;
  for(let j=0;j<=S;j++){
   const angle=Math.PI*j/S;const pt=base.clone().addScaledVector(side,r*1.08*Math.cos(angle)).addScaledVector(Z,-r*1.08*Math.sin(angle));positions.push(...pt.toArray());
  }
 }
 for(let j=0;j<S;j++){let k=S+1+j;idx.push(j,k,j+1,j+1,k,k+1)}
 const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geom.setIndex(idx);geom.computeVertexNormals();
 app.group.add(new THREE.Mesh(geom,shellMat));
 for(const s of [-1,1]){
  const aa=a.clone().addScaledVector(side,s*r*1.08),bb=b.clone().addScaledVector(side,s*r*1.08);
  const m=new THREE.Mesh(unitCylinder,rimMat);oriented(m,aa,bb,Math.max(.009,r*.08));app.group.add(m);
 }
 for(const p of [a,b]){
  const m=new THREE.Mesh(new THREE.TorusGeometry(r*1.09,Math.max(.009,r*.07),6,36),rimMat);
  m.position.copy(p);m.quaternion.setFromUnitVectors(Z,d);app.group.add(m);
 }
 const liq=new THREE.Mesh(unitCylinder,fluidMat);oriented(liq,a,b,r,wet?len:1e-6);app.group.add(liq);
 if(!wet){
  const tip=new THREE.Mesh(unitCylinder,meniscusMat);oriented(tip,a,b,r,.018);app.group.add(tip);
  app.fronts.push({a,b,r,len,d,liq,tip});
 }else if(bridge){
  // Mean-velocity flow indicator, periodic renewal at the tube ends.
  // Not discrete liquid particles or a second phase.
  const arrows=[];
  for(let k=0;k<4;k++){const m=new THREE.Mesh(sphere,crossMat);m.scale.setScalar(.044);app.group.add(m);arrows.push(m)}
  app.flow.push({a,b,d,len,r,arrows});
 }
}
function junction(app,p,r){
 const m=new THREE.Mesh(sphere,fixedMat);m.position.copy(p);m.scale.setScalar(r);app.group.add(m);
}
function configure(app,mode,index){
 clear(app);
 const isY=mode==='y',g=app.group;
 if(isY){
  if(index===0){
   // Independent tubes have separate inlet reservoirs at their wetted roots.
   for(let i=0;i<2;i++){const a=v(1.8,i?1.45:-1.45),b=a.clone().add(v(6,0));junction(app,a,.19);tube(app,a,b,data.graph.y.fronts[i].radius_mm,false)}
  }else{
   const a=v(0,0),j=v(2,0);tube(app,a,j,data.graph.y.edges[0].radius_mm,true);junction(app,a,.27);junction(app,j,.16);
   for(let i=0;i<2;i++){const b=j.clone().add(v(Math.sqrt(27),i?3:-3));tube(app,j,b,data.graph.y.fronts[i].radius_mm,false)}
  }
 }else{
  const p0=v(0,0),p1=v(Math.sqrt(5),-2),p2=v(Math.sqrt(5),2);
  const pts=[p0,p1,p2];const graph=index===0?data.graph.closed:data.graph.opened;
  for(let i=0;i<graph.edges.length;i++){const e=graph.edges[i];tube(app,pts[e.a],pts[e.b],e.radius_mm,true,i===2)}
  for(let i=0;i<2;i++){const a=pts[i+1],b=a.clone().add(v(6,0));tube(app,a,b,graph.fronts[i].radius_mm,false)}
  junction(app,p0,.28);junction(app,p1,.16);junction(app,p2,.16);
  if(index===0){
   // Marker of absent link (not a hidden/closed wet volume).
   const points=[p1.clone().addScaledVector(Z,-.15),p2.clone().addScaledVector(Z,-.15)];
   const geom=new THREE.BufferGeometry().setFromPoints(points);
   const line=new THREE.Line(geom,dashMat);line.computeLineDistances();g.add(line);
  }
 }
 // Model is explicitly cutaway, not photorealistic refraction.
 g.position.set(-4.2,0,0);
 app.camera.position.set(0,-3.4,13);app.camera.lookAt(0,0,0);app.resize();
}
let mode='loop',frame=0,playing=!capture,start=performance.now();
const bridgeDistance=[0];for(let i=1;i<N;i++){const f=data.loop.opened.edge_flow_ul_s;const dt=data.loop.t_s[i]-data.loop.t_s[i-1];bridgeDistance.push(bridgeDistance[i-1]+dt*(f[i][2]+f[i-1][2])/(2*Math.PI*data.graph.opened.edges[2].radius_mm**2))}
function setMode(m){
 mode=m;frame=0;
 apps.forEach((a,i)=>configure(a,m,i));
 $('title').textContent=m==='y'?'Two pores compete for the same supply':'A connection reverses the leading pore';
 $('subtitle').textContent=m==='y'?'Independent capillaries versus a shared hydraulic resistance.':'Same front lengths and radii. A liquid-filled cross-link redistributes pressure.';
 const labels=m==='y'?['Independent pores','Shared inlet (Y split)']:['No connection','Connected loop'];
 for(let i=0;i<2;i++){$('heading'+i).textContent=labels[i];$('label'+i).textContent=m==='y'?'100 / 120 μm radius':'79 / 139 μm radius'}
 $('lbl0').textContent='Added fluid';$('lbl1').textContent=m==='loop'?'Small → large flow':'Added fluid';
 setFrame(0);
}
function setFront(f,x){
 f.liq.scale.y=x;f.liq.position.copy(f.a).addScaledVector(f.d,x/2);
 f.tip.position.copy(f.a).addScaledVector(f.d,x-.009);
}
function setFrame(i){
 frame=Math.max(0,Math.min(N-1,i|0));$('seek').value=frame;
 let t,values,extra;
 if(mode==='y'){t=data.y.t_s[frame];const ind=data.y.independent_x_mm[frame];values=[ind,data.y.connected.x_mm[frame]];
  const added=ind.reduce((sum,x,j)=>sum+Math.PI*data.graph.y.fronts[j].radius_mm**2*(x-1.5),0);
  extra=[added,data.y.connected.added_volume_ul[frame]];
 }else{t=data.loop.t_s[frame];values=[data.loop.closed.x_mm[frame],data.loop.opened.x_mm[frame]];
  extra=[data.loop.closed.added_volume_ul[frame],data.loop.opened.edge_flow_ul_s[frame][2]];
 }
 apps.forEach((app,k)=>{
  app.fronts.forEach((f,j)=>setFront(f,values[k][j]));
  for(const flow of app.flow)for(let j=0;j<flow.arrows.length;j++){
   let u=(bridgeDistance[frame]+j*flow.len/flow.arrows.length)%flow.len;
   flow.arrows[j].position.copy(flow.a).addScaledVector(flow.d,u).addScaledVector(Z,flow.r+.025);
  }
  $('s'+k+'a').textContent=values[k][0].toFixed(2)+' mm';
  $('s'+k+'b').textContent=values[k][1].toFixed(2)+' mm';
  $('s'+k+'c').textContent=extra[k].toFixed(3)+(mode==='loop'&&k===1?' μL/s':' μL');draw(app);
 });
 $('clock').textContent=t.toFixed(2)+' s / '+(mode==='loop'?data.loop.t_s.at(-1):data.y.t_s.at(-1)).toFixed(2)+' s';
 $('takeaway').textContent=frame>5?(mode==='y'?'Shared resistance favors the smaller pore in this model.':'Opening the link changes which front reaches the outlet first.'):'Both fronts initially wet to 1.5 mm.';
}
window.setMode=setMode;window.setFrame=setFrame;
window.inspectLab=()=>({mode,frame,playing,calls:apps.map(a=>a.renderer.info.render.calls),errors:apps.map(a=>a.renderer.getContext().getError()),fronts:apps.map(a=>a.fronts.map(f=>({length:f.liq.scale.y,center:f.tip.position.toArray(),radius:f.r}))),overflow:document.documentElement.scrollWidth>innerWidth});
window.measureProjection=()=>apps.map(a=>a.fronts.map(f=>{const p=f.tip.position.clone();a.group.localToWorld(p);p.project(a.camera);return {x:(p.x+1)*a.stage.clientWidth/2,y:(1-p.y)*a.stage.clientHeight/2}}));
$('seek').oninput=e=>{playing=false;$('play').textContent='Play';setFrame(+e.target.value)};
$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'Pause':'Play';start=performance.now()-frame*1000/24};
$('mode').onclick=()=>{setMode(mode==='loop'?'y':'loop');start=performance.now()};
setMode('loop');
function tick(now){if(playing&&!capture)setFrame(Math.floor((now-start)*24/1000)%N);requestAnimationFrame(tick)}
if(!capture)requestAnimationFrame(tick);

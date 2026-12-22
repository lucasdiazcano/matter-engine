import * as THREE from 'three';
const params=new URLSearchParams(location.search);
const canvas=document.querySelector('canvas'),status=document.querySelector('#status'),error=document.querySelector('#error');
if(params.has('capture'))document.body.classList.add('capture');
let renderer,scene,camera,grains,meta,data={},last=-1,savedSize=640;
const path=params.get('data')||'generated-cal';
const state={variant:'friction',frame:0,playing:params.has('live'),yaw:0,zoom:'matched'};
const obj=new THREE.Object3D(),basis=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-Math.PI/2);
const inv=basis.clone().invert(),rot=new THREE.Quaternion(),nextRotation=new THREE.Quaternion(),target=new THREE.Vector3();
function sample(a,r){const x=Math.sin((a+1)*127.1+r*311.7)*43758.5453123;return x-Math.floor(x)}
function setCamera(index,variant,zoom){
  // Both candidates share framing from the union of their measured radii.
  // A separate close-up option retains a fixed macro frame.
  const n=meta.variants[variant].frames-1,t=index/n;
  let maxR=0;
  for(const k of ['smooth','friction']){
    const r=meta.variants[k].max_radius_by_frame,lo=Math.floor(index),hi=Math.min(n,lo+1),frac=index-lo;
    maxR=Math.max(maxR,r[lo]*(1-frac)+r[hi]*frac);
  }
  const half=zoom==='macro'?1.0:Math.max(.53,Math.min(4.5,maxR*1.08+.10));
  const height=.26*(1-t)+.07*t;
  target.set(0,height,0);
  const direction=new THREE.Vector3(Math.sin(.45+state.yaw),.84,Math.cos(.45+state.yaw)).normalize();
  camera.position.copy(target).addScaledVector(direction,half/Math.tan(camera.fov*Math.PI/360)*1.08);
  camera.lookAt(target);camera.updateMatrixWorld();
}
function renderAt(variant,index,{size=640,zoom='matched',sync=true}={}){
  if(!data[variant])throw Error('variant unavailable');
  const frame=Math.max(0,Math.min(meta.variants[variant].frames-1,index));
  if(savedSize!==size){renderer.setSize(size,size,false);savedSize=size}
  const buf=data[variant],n=meta.n;
  const a=Math.floor(frame),b=Math.min(a+1,meta.variants[variant].frames-1),f=frame-a;
  let t=performance.now();
  for(let i=0;i<n;i++){
    const j=n+(a*n+i)*7,k=n+(b*n+i)*7;
    const m=(j,k)=>buf[j]*(1-f)+buf[k]*f;
    obj.position.set(m(j,k),m(j+2,k+2),-m(j+1,k+1));
    rot.set(buf[j+4],buf[j+5],buf[j+6],buf[j+3]);
    if(f!==0){nextRotation.set(buf[k+4],buf[k+5],buf[k+6],buf[k+3]);rot.slerp(nextRotation,f)}
    obj.quaternion.copy(basis).multiply(rot).multiply(inv);
    obj.scale.setScalar(buf[i]);
    obj.updateMatrix();grains.setMatrixAt(i,obj.matrix);
  }
  grains.instanceMatrix.needsUpdate=true;
  const matrixMs=performance.now()-t;
  setCamera(frame,variant,zoom);
  renderer.render(scene,camera);if(sync)renderer.getContext().finish();
  return {variant,frame,instances:n,triangles:renderer.info.render.triangles,calls:renderer.info.render.calls,matrixMs,drawMs:performance.now()-t,glError:sync?renderer.getContext().getError():null};
}
async function boot(){
  meta=await fetch(path+'/meta.json').then(r=>{if(!r.ok)throw Error('Run simulate.py and pack.py first');return r.json()});
  for(const k of Object.keys(meta.variants)){
    data[k]=new Float32Array(await fetch(path+'/'+k+'.bin').then(r=>{if(!r.ok)throw Error('missing trajectory');return r.arrayBuffer()}));
    if(data[k].length!==meta.n+meta.variants[k].frames*meta.n*7)throw Error('trajectory size mismatch');
  }
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true});
  renderer.setSize(640,640,false);renderer.setPixelRatio(1);
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  scene=new THREE.Scene();scene.background=new THREE.Color(0x090e17);
  camera=new THREE.PerspectiveCamera(33,1,.03,80);
  const studio=new THREE.Scene();studio.background=new THREE.Color('#202b3a');
  const panels=[];
  for(const [x,y,z,c,sx,sy] of [[-3,4,4,'#f3d1a0',5,3],[4,3,-2,'#8cc9ff',3,5],[1,5,-4,'#e7f1ff',5,2]]){
    const pane=new THREE.Mesh(new THREE.PlaneGeometry(sx,sy),new THREE.MeshBasicMaterial({color:c}));
    pane.position.set(x,y,z);pane.lookAt(0,0,0);studio.add(pane);panels.push(pane)
  }
  const pmrem=new THREE.PMREMGenerator(renderer);const env=pmrem.fromScene(studio,.03,.1,20,{size:128});scene.environment=env.texture;scene.environmentIntensity=.75;
  panels.forEach(p=>{p.geometry.dispose();p.material.dispose()});pmrem.dispose();
  scene.add(new THREE.HemisphereLight('#d6e4fa','#57505b',.85));
  const key=new THREE.DirectionalLight('#ffe1b0',3.6);key.position.set(-3.5,5.2,3.2);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
  Object.assign(key.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.1,far:18});
  key.shadow.normalBias=.012;key.shadow.bias=-.00005;key.shadow.radius=2;scene.add(key);
  const rim=new THREE.DirectionalLight('#8bc5fe',2.6);rim.position.set(4,2.9,-3.7);scene.add(rim);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({color:0x1c222c,metalness:.10,roughness:.78}));
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  // Faceted quartz/pebble appearance; contact volume remains a sphere.
  const geometry=new THREE.IcosahedronGeometry(1,3),attribute=geometry.getAttribute('position');
  for(let i=0;i<attribute.count;i++){
    const x=attribute.getX(i),y=attribute.getY(i),z=attribute.getZ(i);
    const scale=1+.026*Math.sin(7*x+4*y-5*z)*Math.cos(8*y+3*z)+.019*Math.sin(10*z-3*x);
    attribute.setXYZ(i,x*scale,y*scale,z*scale)
  }
  attribute.needsUpdate=true;geometry.computeVertexNormals();
  const material=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.32,metalness:.15,clearcoat:.5,clearcoatRoughness:.25,flatShading:true});
  grains=new THREE.InstancedMesh(geometry,material,meta.n);
  grains.castShadow=true;grains.receiveShadow=true;grains.frustumCulled=false;
  const initial=data.friction;
  for(let i=0;i<meta.n;i++){
    const z=initial[meta.n+i*7+2],r=sample(i,2),q=sample(i,5);
    const col=new THREE.Color(z>.44?0xc98b52:z>.25?0x91aabb:0x315c82);
    if(r>.92)col.set(0xe4dbc9);
    col.multiplyScalar(.68+.48*q);
    grains.setColorAt(i,col);
  }
  grains.instanceColor.needsUpdate=true;scene.add(grains);
  Object.assign(window,{renderAt,matterMeta:meta,matterState:state});
  function show(){
    renderAt(state.variant,state.frame,{zoom:state.zoom,sync:false});
    status.textContent=(state.variant==='friction'?'Frictional contacts · μ 0.65':'Low friction · μ 0.05')+'\n'+(state.frame/meta.fps).toFixed(2)+' s · '+meta.n+' 3D grains\n1/2 select, Space pause, R restart, M macro';
  }
  document.addEventListener('keydown',e=>{
    if(e.code==='Space'){e.preventDefault();state.playing=!state.playing;last=-1}
    if(e.key==='1'){state.variant='smooth';state.frame=0;last=-1}
    if(e.key==='2'){state.variant='friction';state.frame=0;last=-1}
    if(e.key.toLowerCase()==='r'){state.frame=0;last=-1}
    if(e.key.toLowerCase()==='m')state.zoom=state.zoom==='macro'?'matched':'macro';
    show();
  });
  canvas.addEventListener('pointermove',e=>{if(e.buttons){state.yaw+=(e.movementX||0)*.004;show()}});
  show();
  if(params.has('live')){
    function tick(now){
      if(state.playing){
        if(last>=0)state.frame=Math.min(meta.variants[state.variant].frames-1,state.frame+Math.min(.1,Math.max(0,(now-last)/1000))*meta.fps);
        last=now;show();
      }else last=-1;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
}
boot().catch(e=>{error.textContent=String(e);console.error(e)});

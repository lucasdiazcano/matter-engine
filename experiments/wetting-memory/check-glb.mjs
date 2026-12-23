import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs';
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:1000,height:650}});
await page.goto('http://127.0.0.1:8766/experiments/wetting-memory/lab.html?capture');await page.waitForFunction(()=>window.ready===true);
// Import ES modules by URL; GLTFLoader refers to bare "three" via import map.
const result=await page.evaluate(async()=>{
 const T=await import('/browser/node_modules/three/build/three.module.js'),{GLTFLoader}=await import('/browser/node_modules/three/examples/jsm/loaders/GLTFLoader.js');
 const d=await (await fetch('/experiments/wetting-memory/data.json')).json(),{scene,animations}=await new GLTFLoader().loadAsync('/deliver/Wetting-memory.glb');
 if(animations.length!==1)throw Error('animation count');
 const mixer=new T.AnimationMixer(scene);const action=mixer.clipAction(animations[0]);action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;action.play();
 const v=new T.Vector3();let max=0,volumeErr=0,normErr=0,count=0,morphs=[],meshes=[];
 for(let j=0;j<2;j++){const o=scene.getObjectByName(j?'Pinned_hysteresis':'Ideal_mobile');if(!o?.isMesh)throw Error('missing cap');meshes.push(o);morphs.push(o.morphTargetInfluences.length)}
 for(let i=0;i<193;i++){
  const F=d.frames[i];mixer.setTime(F.t);scene.updateMatrixWorld(true);
  for(let j=0;j<2;j++){
   const o=meshes[j],r=F.rows[j],N=40,M=96,verts=o.geometry.attributes.position.count;
   if(verts!==3938)throw Error('unexpected geometry '+verts);
   const xyz=new Float64Array(verts*3);
   for(let k=0;k<verts;k++){
    o.getVertexPosition(k,v);xyz.set([v.x*1000,v.y*1000,v.z*1000],k*3);
    let p,nn;
    if(k===0){p=[0,r.h,0];nn=[0,1,0]}else if(k===verts-1){p=[0,0,0];nn=[0,-1,0]}else{
     const b=k-1,jj=Math.floor(b/M)+1,az=(b%M)*2*Math.PI/M,ph=jj*r.theta*Math.PI/180/N;
     const base=jj>=N;
     p=base?[r.a*Math.cos(az),0,-r.a*Math.sin(az)]:[r.R*Math.sin(ph)*Math.cos(az),r.h-r.R+r.R*Math.cos(ph),-r.R*Math.sin(ph)*Math.sin(az)];
     nn=jj>N?[0,-1,0]:[Math.sin(ph)*Math.cos(az),Math.cos(ph),-Math.sin(ph)*Math.sin(az)];
    }
    max=Math.max(max,Math.hypot(xyz[k*3]-p[0],xyz[k*3+1]-p[1],xyz[k*3+2]-p[2]));
    const bn=o.geometry.attributes.normal;let q=[bn.getX(k),bn.getY(k),bn.getZ(k)];
    for(let m=0;m<o.morphTargetInfluences.length;m++){const w=o.morphTargetInfluences[m];if(w){const a=o.geometry.morphAttributes.normal[m];q[0]+=w*a.getX(k);q[1]+=w*a.getY(k);q[2]+=w*a.getZ(k);}}
    const dot=q.reduce((a,x,l)=>a+x*nn[l],0)/Math.hypot(...q);normErr=Math.max(normErr,Math.acos(Math.min(1,Math.max(-1,dot)))*180/Math.PI);count++;
   }
   let vol=0;const ix=o.geometry.index.array;
   for(let k=0;k<ix.length;k+=3){
    let a=ix[k]*3,b=ix[k+1]*3,c=ix[k+2]*3;
    vol+=xyz[a]*(xyz[b+1]*xyz[c+2]-xyz[b+2]*xyz[c+1])+xyz[a+1]*(xyz[b+2]*xyz[c]-xyz[b]*xyz[c+2])+xyz[a+2]*(xyz[b]*xyz[c+1]-xyz[b+1]*xyz[c]);
   }vol/=6;volumeErr=Math.max(volumeErr,Math.abs(vol/F.volume-1));
  }
 }
 if(max>.000451||volumeErr>.00205||normErr>.1)throw Error(JSON.stringify({max,volumeErr}));
 // A live rendering of the imported actual GLB at the final state; the mm
 // display scale is explicit, while asset coordinates remain metres.
 scene.scale.setScalar(1000);
 const renderer=new T.WebGLRenderer({antialias:true});renderer.setSize(1000,650);renderer.setClearColor(0x0b1624);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;document.body.replaceChildren(renderer.domElement);
 const c=new T.OrthographicCamera(-1.86,1.86,1.21,-1.21,.01,100);c.position.set(0,2.1,5);c.lookAt(0,.2,0);
 const f=new T.Mesh(new T.BoxGeometry(3.7,.045,1.9),new T.MeshStandardMaterial({color:0x293b4e,roughness:.3}));f.position.y=-.027;
 const root=new T.Scene();root.add(scene,f);
 const {RoomEnvironment}=await import('/browser/node_modules/three/examples/jsm/environments/RoomEnvironment.js');
 const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();root.environment=pmrem.fromScene(room,.025).texture;room.dispose();pmrem.dispose();
 const pattern=document.createElement('canvas');pattern.width=1024;pattern.height=512;const ctx=pattern.getContext('2d');ctx.fillStyle='#253748';ctx.fillRect(0,0,1024,512);ctx.strokeStyle='#51697a';ctx.lineWidth=2;
 for(let x=0;x<1024;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,512);ctx.stroke()}for(let y=0;y<512;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1024,y);ctx.stroke()}
 const tex=new T.CanvasTexture(pattern);tex.colorSpace=T.SRGBColorSpace;
 const panel=new T.Mesh(new T.PlaneGeometry(3.7,1.9),new T.MeshStandardMaterial({map:tex,roughness:.35}));panel.rotation.x=-Math.PI/2;panel.position.y=-.003;root.add(panel);
 for(const x of [-.88,.88]){const tor=new T.Mesh(new T.TorusGeometry(d.frames[0].rows[0].a,.006,8,128),new T.MeshStandardMaterial({color:0xeac278,metalness:.45}));tor.rotation.x=-Math.PI/2;tor.position.set(x,-.001,0);root.add(tor)}
 root.add(new T.HemisphereLight(0xe6f1ff,0x29405a,2.5));
 const k=new T.DirectionalLight(0xffffff,3.4);k.position.set(-1,4,3);root.add(k);
 renderer.render(root,c);
 return {nodes:2,morphs,tracks:animations[0].tracks.length,duration:animations[0].duration,verticesChecked:count,maxInterpolationMm:max,maxVolumeError:volumeErr,maxNormalAngleDegrees:normErr,gl:renderer.getContext().getError(),draws:renderer.info.render.calls};
});console.log(result);fs.writeFileSync('deliver/glb.json',JSON.stringify(result,null,2));await page.screenshot({path:'deliver/GLB-check.png'});await browser.close();

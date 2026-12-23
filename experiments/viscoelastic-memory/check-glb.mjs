import {chromium} from 'playwright';import spart from '@sparticuz/chromium';import fs from 'node:fs';
const browser=await chromium.launch({executablePath:await spart.executablePath(),args:[...spart.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:800,height:600}});
await page.goto('http://127.0.0.1:8766/experiments/viscoelastic-memory/lab.html?capture');await page.waitForFunction(()=>window.ready);
const result=await page.evaluate(async()=>{
 const THREE=await import('three'),{GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
 const {scene,animations}=await new GLTFLoader().loadAsync('/deliver/Mechanical-memory.glb');
 const d=await(await fetch('/experiments/viscoelastic-memory/data.json')).json();
 const mixer=new THREE.AnimationMixer(scene);
 if(animations.length!==1)throw Error('expected single scene clip '+animations.length);
 const action=mixer.clipAction(animations[0]);action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;action.play();
 let max=0,vol=0,meshes=0,triangles=0;scene.traverse(o=>{if(o.isMesh){meshes++;triangles+=o.geometry.index?o.geometry.index.count/3:o.geometry.attributes.position.count/3;}});
 for(const r of d.frames){mixer.setTime(r.t);scene.updateMatrixWorld(true);
  for(let j=0;j<3;j++){const s=scene.getObjectByName('Specimen_'+j),g=scene.getObjectByName('Moving_'+j);
   const l=1+3*r.e[j];max=Math.max(max,Math.abs(s.scale.x-l),Math.abs(s.scale.y-l**-.5),Math.abs(s.position.x-(-2.6+1.8*l)),Math.abs(g.position.x-(-2.6+3.6*l)));vol=Math.max(vol,Math.abs(s.scale.x*s.scale.y*s.scale.z-1));
  }
 }
 if(max>2e-5||vol>2e-5) throw Error(JSON.stringify({max,vol}));
 // Actually render the imported geometry at the final checked timestamp.
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(800,600);renderer.setClearColor(0x0b1420);document.body.replaceChildren(renderer.domElement);
 const c=new THREE.OrthographicCamera(-4,4,3,-3,.01,100);c.position.set(.4,2.5,13);c.lookAt(0,0,0);scene.add(new THREE.HemisphereLight(0xdceeff,0x26313e,2.3));
 const k=new THREE.DirectionalLight(0xffffff,3);k.position.set(-4,5,5);scene.add(k);renderer.render(scene,c);
 return {meshes,triangles,animations:animations.length,duration:animations[0].duration,tracks:animations[0].tracks.length,maxError:max,volumeError:vol,glError:renderer.getContext().getError(),draws:renderer.info.render.calls};
});console.log(result);fs.writeFileSync('deliver/glb.json',JSON.stringify(result,null,2));await page.screenshot({path:'deliver/GLB-check.png'});await browser.close();

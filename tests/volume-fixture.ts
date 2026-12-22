import {BoxGeometry,Mesh,MeshBasicMaterial,PerspectiveCamera,Scene,Vector4,WebGLRenderer,WebGLRenderTarget} from 'three';
import {InkVolume} from '../packages/rendering/src/index';
import {InkSimulation} from '../packages/fluids/src/index';

Object.assign(window,{volumeAudit:()=>{
 const renderer=new WebGLRenderer({antialias:false});
 const scene=new Scene(), camera=new PerspectiveCamera(40,1,.01,10);
 const target=new WebGLRenderTarget(128,128);
 const geometry=new BoxGeometry(.11,.11,.11), material=new MeshBasicMaterial({color:0x00ff00});
 const sentinel=new Mesh(geometry,material);sentinel.position.set(-.77,-.68,.0);
 scene.add(sentinel);camera.position.z=3;camera.updateProjectionMatrix();
 const sim=new InkSimulation({size:16});
 const volume=new InkVolume(renderer,sim,{steps:38,extinction:9});
 const owned=volume.object;
 const pixels=new Uint8Array(128*128*4);
 renderer.setSize(128,128,false);renderer.setRenderTarget(target);
 renderer.setViewport(0,0,128,128);renderer.autoClear=false;
 const read=()=>{
    renderer.clear();renderer.render(scene,camera);
    renderer.readRenderTargetPixels(target,0,0,128,128,pixels);
    let weight=0,cx=0;
    for(let i=0;i<128*128;i++){const r=pixels[4*i],g=pixels[4*i+1],b=pixels[4*i+2];
      const k=r+b;
      if(k>g){weight+=k;cx+=(i%128)*k;}
    }
    return {weight,centroid:cx/Math.max(weight,1)};
 };
 try{
   scene.add(owned);
   const center=read();
   owned.position.set(.42,.04,0);owned.rotation.y=.62;owned.scale.set(1.1,.82,1.05);
   const moved=read();
   const attached=owned.parent===scene;
   let disposals=0;
   volume.texture.addEventListener('dispose',()=>disposals++);
   volume.dispose();volume.dispose();
   const cleared=read(), sentinelCount=pixels.filter((v,i)=>i%4===1&&v>200).length;
   const preserved=renderer.getRenderTarget()===target && !renderer.autoClear &&
     renderer.getViewport(new Vector4()).equals(new Vector4(0,0,128,128));
   return {center,moved,attached,cleared,sentinelCount,preserved,disposals,detached:owned.parent===null};
 }finally{volume.dispose();target.dispose();geometry.dispose();material.dispose();renderer.dispose();}
}});

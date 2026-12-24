import {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ACESFilmicToneMapping, WebGLRenderer} from 'three';
import {InkSimulation} from '../../packages/fluids/src/index';
import {InkVolume} from '../../packages/rendering/src/index';
import {resetStudy, feedStudy} from './studies';
import {projectPigment} from './projection';
import './style.css';

const dt=1/30;
function Lab(){
  const canvas=useRef<HTMLCanvasElement>(null), cpuCanvas=useRef<HTMLCanvasElement>(null);
  const study=useRef<'streams'|'baseline'|'jets'>('streams');
  const mode=useRef<'legacy'|'conservative'>('conservative');
  const paused=useRef(false), reset=useRef(false), pulse=useRef(false), single=useRef(false);
  const [playing,setPlaying]=useState(true), [status,setStatus]=useState('Preparing volume…'), [cpu,setCpu]=useState(false);
  const [metrics,setMetrics]=useState({ticks:0, residual:0, mass:0});
  useEffect(()=>{
    const element=canvas.current!, fallback=cpuCanvas.current!;
    const sim=new InkSimulation({size:20,pigmentMode:mode.current});
    resetStudy(sim,study.current);
    let renderer:WebGLRenderer|undefined, volume:InkVolume|undefined, useCpu=false;
    const projection=fallback.getContext('2d');
    const raster=document.createElement('canvas');raster.width=raster.height=sim.size;
    const rasterContext=raster.getContext('2d');
    const pixels=rasterContext?.createImageData(sim.size,sim.size);
    const setFallback=()=>{
      useCpu=true;setCpu(true);dirty=true;
      setStatus(projection&&pixels?'Live · CPU orthographic projection (WebGL 2 unavailable)':'Canvas unavailable on this device.');
    };
    let frame=0,last=-1,acc=0,ticks=0,dirty=true,lost=false;
    try {
      if(new URLSearchParams(location.search).get('view')==='cpu')throw new Error('CPU projection requested');
      renderer=new WebGLRenderer({canvas:element,alpha:false,antialias:false});
      renderer.setClearColor(0x080d15);renderer.toneMapping=ACESFilmicToneMapping;
      volume=new InkVolume(renderer,sim,{steps:48,extinction:10,exposure:1.16});
      volume.camera.position.set(.48,.17,1.48);volume.camera.lookAt(0,0,0);
      setStatus('Live · CPU grid / WebGL volume');
    } catch {volume?.dispose();renderer?.dispose();volume=undefined;renderer=undefined;setFallback();}
    const resize=()=>{
      if(!useCpu&&renderer&&volume){
        renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
        renderer.setSize(element.clientWidth,element.clientHeight,false);
        volume.resize(element.clientWidth,element.clientHeight);
      }else{
        const scale=Math.min(window.devicePixelRatio||1,1.5);
        const w=Math.round(fallback.clientWidth*scale),h=Math.round(fallback.clientHeight*scale);
        if(w>0&&h>0){fallback.width=w;fallback.height=h;}
      }
      dirty=true;
    };
    const observer=new ResizeObserver(resize);observer.observe(element);observer.observe(fallback);resize();
    const contextLost=(e:Event)=>{e.preventDefault();lost=true;setFallback();};
    const contextRestored=()=>{if(renderer&&volume){lost=false;useCpu=false;setCpu(false);dirty=true;volume.upload();setStatus('Live · CPU grid / WebGL volume');}};
    element.addEventListener('webglcontextlost',contextLost);
    element.addEventListener('webglcontextrestored',contextRestored);
    const loop=(now:number)=>{
      frame=requestAnimationFrame(loop);
      if(lost&&!useCpu){last=now;return;}
      if(reset.current){sim.setPigmentMode(mode.current);resetStudy(sim,study.current);ticks=0;acc=0;reset.current=false;dirty=true;}
      if(pulse.current){sim.inject(.62,.72,.48,2,1.65,[.02,-.12,.025]);pulse.current=false;dirty=true;}
      const delta=last<0?0:Math.min(.067,(now-last)*.001);
      last=now;
      acc=paused.current?0:Math.min(2*dt,acc+delta);
      if(single.current){acc=dt;single.current=false;}
      while(acc>=dt){if(study.current==='jets')feedStudy(sim,ticks*dt,dt);sim.step(dt);ticks++;acc-=dt;dirty=true;}
      if(!dirty)return;
      if(useCpu&&projection&&rasterContext&&pixels){
        projectPigment(sim.density,sim.size,pixels.data);
        rasterContext.putImageData(pixels,0,0);
        const w=fallback.width,h=fallback.height,side=Math.min(w,h)*.86;
        projection.fillStyle='#080d15';projection.fillRect(0,0,w,h);projection.imageSmoothingEnabled=true;projection.imageSmoothingQuality='high';
        projection.drawImage(raster,(w-side)/2,(h-side)/2,side,side);
      }else if(renderer&&volume){volume.upload();renderer.clear();volume.render();}
      dirty=false;element.dataset.ticks=fallback.dataset.ticks=String(ticks);
      if(ticks%6===0||paused.current){const m=sim.inspect();setMetrics({ticks,residual:m.divergenceAfter,mass:m.densityMass});}
    };
    frame=requestAnimationFrame(loop);
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();element.removeEventListener('webglcontextlost',contextLost);
      element.removeEventListener('webglcontextrestored',contextRestored);volume?.dispose();renderer?.dispose();};
  },[]);
  return <main><header><span>MATTER ENGINE / RESEARCH LAB</span><h1>Ink in motion</h1><p>Three pigments flow through a small periodic volume. Watch the streams bend and mix.</p></header>
    <section><canvas aria-label="Live three-dimensional ink volume" hidden={cpu} ref={canvas}/><canvas aria-label="Live orthographic pigment projection" hidden={!cpu} ref={cpuCanvas}/></section>
    <nav aria-label="Simulation controls">
      <button onClick={()=>{paused.current=playing;setPlaying(!playing);}}>{playing?'Pause':'Play'}</button>
      <button onClick={()=>{paused.current=true;setPlaying(false);single.current=true;}}>Step</button>
      <button onClick={()=>pulse.current=true}>Add cyan ink</button>
      <button onClick={()=>reset.current=true}>Reset</button>
      <label>Study <select defaultValue="streams" onChange={e=>{study.current=e.target.value==='baseline'?'baseline':e.target.value==='jets'?'jets':'streams';reset.current=true;}}>
        <option value="jets">Continuous ink sources</option><option value="streams">Curled streams</option><option value="baseline">Original blobs</option>
      </select></label>
      <label>Transport <select defaultValue="conservative" onChange={e=>{mode.current=e.target.value==='legacy'?'legacy':'conservative';reset.current=true;}}><option value="conservative">Conservative</option><option value="legacy">Legacy</option></select></label>
    </nav>
    <footer><span role="status">{status}</span><span>Step {metrics.ticks} · divergence {metrics.residual.toExponential(2)} · pigment {metrics.mass.toFixed(4)}</span></footer>
  </main>;
}
createRoot(document.getElementById('root')!).render(<Lab/>);

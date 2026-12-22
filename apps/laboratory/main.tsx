import {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ACESFilmicToneMapping, WebGLRenderer} from 'three';
import {InkSimulation} from '../../packages/fluids/src/index';
import {InkVolume} from '../../packages/rendering/src/index';
import {resetStudy, feedStudy} from './studies';
import './style.css';

const dt=1/30;
function Lab(){
  const canvas=useRef<HTMLCanvasElement>(null);
  const study=useRef<'streams'|'baseline'|'jets'>('streams');
  const mode=useRef<'legacy'|'conservative'>('conservative');
  const paused=useRef(false), reset=useRef(false), pulse=useRef(false), single=useRef(false);
  const [playing,setPlaying]=useState(true), [status,setStatus]=useState('Preparing WebGL…');
  const [metrics,setMetrics]=useState({ticks:0, residual:0, mass:0});
  useEffect(()=>{
    const element=canvas.current!;
    let renderer:WebGLRenderer;
    try {renderer=new WebGLRenderer({canvas:element,alpha:false,antialias:false});}
    catch {setStatus('WebGL 2 is unavailable on this device.');return;}
    renderer.setClearColor(0x080d15);
    renderer.toneMapping=ACESFilmicToneMapping;
    const sim=new InkSimulation({size:20,pigmentMode:mode.current});
    resetStudy(sim,study.current);
    const volume=new InkVolume(renderer,sim,{steps:48,extinction:10,exposure:1.16});
    volume.camera.position.set(.48,.17,1.48); volume.camera.lookAt(0,0,0);
    let frame=0,last=-1,acc=0,ticks=0,dirty=true,lost=false;
    const resize=()=>{
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
      renderer.setSize(element.clientWidth,element.clientHeight,false);
      volume.resize(element.clientWidth,element.clientHeight);
      dirty=true;
    };
    const observer=new ResizeObserver(resize);observer.observe(element);resize();
    const contextLost=(e:Event)=>{e.preventDefault();lost=true;setStatus('Graphics context interrupted.');};
    const contextRestored=()=>{lost=false;dirty=true;volume.upload();setStatus('Live · CPU grid / WebGL volume');};
    element.addEventListener('webglcontextlost',contextLost);
    element.addEventListener('webglcontextrestored',contextRestored);
    const loop=(now:number)=>{
      frame=requestAnimationFrame(loop);
      if(lost){last=now;return;}
      if(reset.current){sim.setPigmentMode(mode.current);resetStudy(sim,study.current);ticks=0;acc=0;reset.current=false;dirty=true;}
      if(pulse.current){sim.inject(.62,.72,.48,2,1.65,[.02,-.12,.025]);pulse.current=false;dirty=true;}
      const delta=last<0?0:Math.min(.067,(now-last)*.001);
      last=now;
      acc=paused.current?0:Math.min(2*dt,acc+delta);
      if(single.current){acc=dt;single.current=false;}
      while(acc>=dt){if(study.current==='jets')feedStudy(sim,ticks*dt,dt);sim.step(dt);ticks++;acc-=dt;dirty=true;}
      if(!dirty)return;
      volume.upload();renderer.clear();volume.render();dirty=false;
      element.dataset.ticks=String(ticks);
      if(ticks%6===0||paused.current){const m=sim.inspect();setMetrics({ticks,residual:m.divergenceAfter,mass:m.densityMass});}
    };
    frame=requestAnimationFrame(loop);setStatus('Live · CPU grid / WebGL volume');
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();element.removeEventListener('webglcontextlost',contextLost);
      element.removeEventListener('webglcontextrestored',contextRestored);volume.dispose();renderer.dispose();};
  },[]);
  return <main><header><span>MATTER ENGINE / RESEARCH LAB</span><h1>Ink in motion</h1><p>Three pigments flow through a small periodic volume. Watch the streams bend and mix.</p></header>
    <section><canvas aria-label="Live three-dimensional ink volume" ref={canvas}/></section>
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

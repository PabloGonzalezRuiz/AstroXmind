import {parseTreeReadingPlan,treeReadingRange} from './tree-reading-core.mjs';
import {piperPlayer} from './piper-player.mjs';

const activeByWindow=new WeakMap();

/** Use the model plan, not the current DOM text, and synthesize DaveFX locally.
 * No content is sent by this component. */
export function installTreeTableReading(table,frame,workerUrl,playerOverride){
  const doc=table.ownerDocument,win=doc.defaultView;
  const player=playerOverride??piperPlayer(win,workerUrl);
  const controls=doc.createElement('div');controls.className='tree-reading-controls';controls.setAttribute('role','group');controls.setAttribute('aria-label','Lectura de tabla');
  controls.innerHTML='<button type="button" data-tree-read="all">Leer tabla</button><button type="button" data-tree-read="selected">Leer selección</button><button type="button" data-tree-read="from">Desde selección</button><label><input type="checkbox" data-tree-read-loop> Repetir</label><button type="button" data-tree-read="stop" disabled>Detener</button><span data-tree-read-status role="status" aria-live="polite"></span>';
  frame.prepend(controls);
  const dock=doc.createElement('div');dock.className='tree-eco-dock';dock.hidden=true;dock.setAttribute('role','group');dock.setAttribute('aria-label','Controles flotantes de Eco');
  dock.innerHTML='<strong>Eco · DaveFX</strong><button type="button" data-eco-pause>Pausar</button><button type="button" data-eco-stop>Detener lectura</button><button type="button" data-eco-prev>Anterior</button><button type="button" data-eco-next>Siguiente</button><label>Velocidad <select data-eco-rate><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label><label><input type="checkbox" data-eco-loop> Repetir</label><label><input type="checkbox" data-eco-follow checked> Seguir texto</label><label>Temporizador <select data-eco-sleep><option value="0">Desactivado</option><option value="5">5 min</option><option value="10">10 min</option><option value="15">15 min</option><option value="30">30 min</option><option value="60">60 min</option></select></label><output data-eco-countdown></output><span data-eco-status aria-live="polite"></span>';
  frame.append(dock);
  const pauseButton=dock.querySelector('[data-eco-pause]'),dockStatus=dock.querySelector('[data-eco-status]');
  const announce=message=>{status.textContent=message;dockStatus.textContent=message;};
  const paintPause=paused=>{pauseButton.textContent=paused?'Reanudar':'Pausar';pauseButton.setAttribute('aria-pressed',String(paused));};
  const stopButton=controls.querySelector('[data-tree-read="stop"]'),status=controls.querySelector('[data-tree-read-status]');
  const loop=controls.querySelector('[data-tree-read-loop]'),dockLoop=dock.querySelector('[data-eco-loop]');
  loop.addEventListener('change',()=>{dockLoop.checked=loop.checked;});dockLoop.addEventListener('change',()=>{loop.checked=dockLoop.checked;});
  let generation=0,run=null,highlighted=[],sleepInterval=0,deadline=0;
  const sleep=dock.querySelector('[data-eco-sleep]'),countdown=dock.querySelector('[data-eco-countdown]');
  const clearSleep=()=>{win.clearInterval(sleepInterval);sleepInterval=0;deadline=0;sleep.value='0';countdown.textContent='';};
  const tickSleep=()=>{if(!deadline)return;const remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));countdown.textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');if(!remaining)finish('cancelled','Eco · Temporizador finalizado.','USER_CANCELLED','expected');};
  sleep.addEventListener('change',()=>{win.clearInterval(sleepInterval);deadline=Number(sleep.value)?Date.now()+Number(sleep.value)*60000:0;if(deadline){tickSleep();sleepInterval=win.setInterval(tickSleep,1000);}else clearSleep();});
  const diagnostic=(outcome,code,kind)=>win.dispatchEvent(new win.CustomEvent('astroxmind:component-diagnostic',{detail:{phase:'lectura.audio',outcome,code,kind}}));
  const clearHighlight=()=>{highlighted.forEach(cell=>cell.removeAttribute('data-tree-reading-active'));highlighted=[];};
  function finish(outcome,message,code,kind){
    if(!run)return;
    const saved=run.state;generation++;run=null;
    if(activeByWindow.get(win)===stop){activeByWindow.delete(win);player.stop();}
    clearHighlight();table.setReadingTarget(null);table.restoreReadingState(saved);
    stopButton.disabled=true;clearSleep();dock.hidden=true;paintPause(false);announce(message);diagnostic(outcome,code,kind);
  }
  const stop=()=>finish('cancelled','Lectura detenida','USER_CANCELLED','expected');
  const reject=(code,message)=>{status.textContent=message;diagnostic('error',code,'expected');};
  const selection=()=>{
    const selected=win.getSelection();
    if(!selected||selected.isCollapsed||!selected.rangeCount)return [];
    const range=selected.getRangeAt(0);
    if(!table.contains(range.startContainer)||!table.contains(range.endContainer))return [];
    return [...table.querySelectorAll('td[data-tree-key],td[data-tree-number-for][data-tree-number-origin="original"]')].filter(cell=>range.intersectsNode(cell)).map(cell=>cell.dataset.treeKey??cell.dataset.treeNumberFor);
  };
  function start(mode){
    let plan;try{plan=parseTreeReadingPlan(table.getAttribute('data-tree-reading-plan'));}catch{return reject('TTS_TREE_PLAN_INVALID','No se puede leer esta tabla.');}
    if(mode!=='all'){
      const keys=new Set(selection()),chosen=plan.filter(segment=>keys.has(segment.key));
      if(!chosen.length)return reject('TTS_TREE_SELECTION_EMPTY','Selecciona texto de uno o varios nodos legibles.');
      plan=treeReadingRange(plan,chosen[0].key,chosen.at(-1).key,mode==='from');
    }
    if(!plan.length)return reject('TTS_TREE_SELECTION_EMPTY','No hay contenido legible.');
    let unlocked;try{unlocked=player.unlock();}catch{return reject('TTS_TREE_UNAVAILABLE','El navegador no admite el motor Piper local.');}
    activeByWindow.get(win)?.();
    const token=++generation;
    run={state:table.captureReadingState(),paused:false,index:0,playback:0,length:plan.length};activeByWindow.set(win,stop);stopButton.disabled=false;dock.hidden=false;dockLoop.checked=loop.checked;paintPause(false);diagnostic('start');
    function advance(index){
      if(!run||token!==generation)return;
      if(index===plan.length){if(controls.querySelector('[data-tree-read-loop]').checked)index=0;else return finish('ok','Lectura terminada.');}
      run.index=index;run.advance=advance;dock.querySelector('[data-eco-prev]').disabled=index===0;dock.querySelector('[data-eco-next]').disabled=index===plan.length-1;if(run.paused)return;
      const playback=++run.playback;
      const segment=plan[index];
      try{
        clearHighlight();table.setReadingTarget(segment.key);
        const target=table.revealNode(segment.key);
        if(!target)return finish('error','No se encuentra el nodo de lectura.','TTS_TREE_TARGET_MISSING','unexpected');
        highlighted=[target,...table.querySelectorAll(`td[data-tree-number-for="${segment.key}"][data-tree-number-origin="original"]`)];highlighted.forEach(cell=>cell.setAttribute('data-tree-reading-active','true'));
        if(dock.querySelector('[data-eco-follow]').checked)target.scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'});
        announce(`Preparando/leyendo ${index+1} de ${plan.length}`);
        player.play(segment.text,()=>{if(run?.playback===playback&&token===generation&&!run.paused)advance(index+1);},code=>{if(token===generation&&run?.playback===playback&&!run.paused)finish('error',code==='TTS_PIPER_LOAD_FAILED'?'No se pudo cargar el modelo DaveFX.':'No se pudo reproducir la lectura DaveFX.',code,'unexpected');});
      }catch{if(token===generation)finish('error','No se pudo reproducir la lectura.','TTS_PLAY_FAILED','unexpected');}
    }
    player.setRate?.(Number(dock.querySelector('[data-eco-rate]').value));run.advance=advance;announce('Preparando voz Piper DaveFX…');Promise.resolve(unlocked).then(()=>{if(run&&token===generation&&run.playback===0&&!run.paused)advance(0);},()=>{if(token===generation)finish('error','No se pudo activar el audio.','TTS_PLAY_FAILED','unexpected');});
  }
  for(const button of controls.querySelectorAll('button[data-tree-read]')){
    if(['selected','from'].includes(button.dataset.treeRead))button.addEventListener('pointerdown',event=>event.preventDefault());
    button.addEventListener('click',()=>button.dataset.treeRead==='stop'?stop():start(button.dataset.treeRead));
  }
  dock.querySelector('[data-eco-rate]').addEventListener('change',event=>player.setRate?.(Number(event.target.value)));
  const seek=delta=>{if(!run)return;const index=run.index+delta;if(index<0||index>=run.length)return;run.playback++;player.stop();run.advance(index);};
  dock.querySelector('[data-eco-prev]').addEventListener('click',()=>seek(-1));
  dock.querySelector('[data-eco-next]').addEventListener('click',()=>seek(1));
  dock.querySelector('[data-eco-stop]').addEventListener('click',stop);
  pauseButton.addEventListener('click',()=>{
    if(!run)return;
    const current=run;
    if(!current.paused){
      current.paused=true;current.playback++;player.stop();paintPause(true);announce('Eco · En pausa');return;
    }
    current.paused=false;paintPause(false);
    // Reanudar desde el comienzo del nodo actual, incluso si se pausó durante la síntesis.
    try{Promise.resolve(player.unlock()).then(()=>{if(run===current&&!current.paused)current.advance(current.index);},()=>{if(run===current)finish('error','No se pudo reanudar el audio.','TTS_PLAY_FAILED','unexpected');});}
    catch{finish('error','No se pudo reanudar el audio.','TTS_PLAY_FAILED','unexpected');}
  });
  return ()=>{stop();controls.remove();dock.remove();};
}

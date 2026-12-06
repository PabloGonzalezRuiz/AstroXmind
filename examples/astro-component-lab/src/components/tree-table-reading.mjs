import {parseTreeReadingPlan,treeReadingRange} from './tree-reading-core.mjs';

const activeByWindow=new WeakMap();

/** Use the model plan, not the current DOM text. Only voices advertised as
 * local by the browser are eligible; no content is sent by this component. */
export function installTreeTableReading(table,frame){
  const doc=table.ownerDocument,win=doc.defaultView;
  const controls=doc.createElement('div');controls.className='tree-reading-controls';controls.setAttribute('role','group');controls.setAttribute('aria-label','Lectura de tabla');
  controls.innerHTML='<button type="button" data-tree-read="all">Leer tabla</button><button type="button" data-tree-read="selected">Leer selección</button><button type="button" data-tree-read="from">Desde selección</button><label><input type="checkbox" data-tree-read-loop> Repetir</label><button type="button" data-tree-read="stop" disabled>Detener</button><span data-tree-read-status role="status" aria-live="polite"></span>';
  frame.prepend(controls);
  const stopButton=controls.querySelector('[data-tree-read="stop"]'),status=controls.querySelector('[data-tree-read-status]');
  let generation=0,run=null,highlighted=[];
  const diagnostic=(outcome,code,kind)=>win.dispatchEvent(new win.CustomEvent('astroxmind:component-diagnostic',{detail:{phase:'lectura.audio',outcome,code,kind}}));
  const clearHighlight=()=>{highlighted.forEach(cell=>cell.removeAttribute('data-tree-reading-active'));highlighted=[];};
  function finish(outcome,message,code,kind){
    if(!run)return;
    const saved=run.state;generation++;run=null;
    if(activeByWindow.get(win)===stop){activeByWindow.delete(win);try{win.speechSynthesis.cancel();}catch{/* no active utterance remains owned by this table */}}
    clearHighlight();table.setReadingTarget(null);table.restoreReadingState(saved);
    stopButton.disabled=true;status.textContent=message;diagnostic(outcome,code,kind);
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
    const synth=win.speechSynthesis;
    if(!synth||typeof win.SpeechSynthesisUtterance!=='function')return reject('TTS_TREE_UNAVAILABLE','El navegador no dispone de síntesis de voz.');
    let voice;try{const local=synth.getVoices().filter(v=>v.localService&&/^es(?:-|$)/i.test(v.lang));voice=local.find(v=>/^es-ES$/i.test(v.lang))??local[0];}catch{return reject('TTS_TREE_UNAVAILABLE','No se puede consultar la voz del dispositivo.');}
    if(!voice)return reject('TTS_TREE_VOICE_UNAVAILABLE','No hay una voz española local disponible. Instálala o actívala en el dispositivo.');
    activeByWindow.get(win)?.();
    const token=++generation;
    run={state:table.captureReadingState()};activeByWindow.set(win,stop);stopButton.disabled=false;diagnostic('start');
    function advance(index){
      if(!run||token!==generation)return;
      if(index===plan.length){if(controls.querySelector('[data-tree-read-loop]').checked)index=0;else return finish('ok','Lectura terminada.');}
      const segment=plan[index];
      try{
        clearHighlight();table.setReadingTarget(segment.key);
        const target=table.revealNode(segment.key);
        if(!target)return finish('error','No se encuentra el nodo de lectura.','TTS_TREE_TARGET_MISSING','unexpected');
        highlighted=[target,...table.querySelectorAll(`td[data-tree-number-for="${segment.key}"][data-tree-number-origin="original"]`)];highlighted.forEach(cell=>cell.setAttribute('data-tree-reading-active','true'));
        target.scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'});
        status.textContent=`Leyendo ${index+1} de ${plan.length}`;
        const utterance=new win.SpeechSynthesisUtterance(segment.text);utterance.lang=voice.lang;utterance.voice=voice;
        utterance.onend=()=>advance(index+1);
        utterance.onerror=()=>{if(token===generation)finish('error','No se pudo reproducir la lectura.','TTS_PLAY_FAILED','unexpected');};
        synth.speak(utterance);
      }catch{if(token===generation)finish('error','No se pudo reproducir la lectura.','TTS_PLAY_FAILED','unexpected');}
    }
    advance(0);
  }
  for(const button of controls.querySelectorAll('button[data-tree-read]')){
    if(['selected','from'].includes(button.dataset.treeRead))button.addEventListener('pointerdown',event=>event.preventDefault());
    button.addEventListener('click',()=>button.dataset.treeRead==='stop'?stop():start(button.dataset.treeRead));
  }
  return stop;
}

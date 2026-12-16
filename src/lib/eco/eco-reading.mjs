import {readingProfiles,readingFor,assignReading} from '../../../config/reading-runtime.mjs';
import {ecoTargetIdentity} from './eco-target-identity.mjs';
import {ecoTransitionMs} from './eco-rhythm.mjs';
import {piperPlayer} from './piper-player.mjs';
import {installEcoSelectionMenu} from './eco-selection-menu.mjs';

const activeByWindow=new WeakMap();
const sessionByWindow=new WeakMap();
export function stopEco(win){activeByWindow.get(win)?.();}

// Android recibe únicamente el estado de Eco. Nunca exponer títulos o selecciones.
export function mediaState(win,state){
  try{
    if(!/Android/i.test(win.navigator.userAgent)||!win.MediaMetadata)return;
    const session=win.navigator.mediaSession;
    if(!session)return;
    if(state==='playing'&&session.metadata?.title!=='Eco · AstroXmind'){
      session.metadata=new win.MediaMetadata({title:'Eco · AstroXmind'});
    }
    if(session.metadata?.title!=='Eco · AstroXmind')return;
    if(session.playbackState!==state)session.playbackState=state;
    if(state==='none')session.metadata=null;
  }catch{ /* La interfaz multimedia opcional no debe interrumpir el audio. */ }
}

/** Controlador compartido. El adaptador posee la semántica y el estado visual; Eco posee la sesión y el audio. */
export function installEcoReading(adapter,frame,workerUrl,playerOverride){
  const doc=frame.ownerDocument,win=doc.defaultView;
  const player=playerOverride??piperPlayer(win,workerUrl);
  const controls=doc.createElement('div');controls.className='tree-reading-controls';controls.setAttribute('role','group');controls.setAttribute('aria-label',adapter.label);
  controls.innerHTML='<button type="button" data-tree-read="all">Leer tabla</button><button type="button" data-tree-read="selected">Leer selección</button><button type="button" data-tree-read="from">Desde selección</button><label><input type="checkbox" data-tree-read-loop> Repetir</label><button type="button" data-tree-read="stop" disabled>Detener</button><span data-tree-read-status role="status" aria-live="polite"></span>';
  controls.querySelector('[data-tree-read="all"]').textContent=adapter.allLabel;
  if(adapter.study)controls.style.display='none';
  frame.prepend(controls);
  const dock=doc.createElement('div');dock.className='tree-eco-dock';dock.hidden=true;dock.setAttribute('role','group');dock.setAttribute('aria-label','Controles flotantes de Eco');
  dock.innerHTML='<strong class="eco-dock-brand"><span class="eco-load-spinner" aria-hidden="true"></span>Eco · DaveFX</strong><button type="button" data-eco-pause>Pausar</button><button type="button" data-eco-stop>Detener lectura</button><button type="button" data-eco-prev>Anterior</button><button type="button" data-eco-next>Siguiente</button><label>Velocidad <select data-eco-rate><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label><label><input type="checkbox" data-eco-loop> Repetir</label><label><input type="checkbox" data-eco-follow checked> Seguir texto</label><label>Temporizador <select data-eco-sleep><option value="0">Desactivado</option><option value="5">5 min</option><option value="10">10 min</option><option value="15">15 min</option><option value="30">30 min</option><option value="60">60 min</option></select></label><output data-eco-countdown></output><span data-eco-status aria-live="polite"></span>';
  frame.append(dock);
  const brand=dock.querySelector('.eco-dock-brand').lastChild;
  const studyTimer=adapter.study?.querySelector('.eco-sleep');
  const timerHome=studyTimer?.parentElement;
  const timerLabel=dock.querySelector('[data-eco-sleep]').closest('label');
  if(studyTimer)timerLabel.style.display='none';
  const profileLabel=doc.createElement('label');profileLabel.textContent='Perfil de lectura ';
  const profileSelect=doc.createElement('select');profileSelect.setAttribute('aria-label','Perfil de lectura');
  for(const [id,label] of [['','Automático'],...Object.entries(readingProfiles.profiles).map(([id,p])=>[id,p.label])]){const option=doc.createElement('option');option.value=id;option.textContent=label;profileSelect.append(option);}
  profileLabel.append(profileSelect);dock.append(profileLabel);
  const scopeSelect=doc.createElement('select');scopeSelect.setAttribute('aria-label','Ámbito del perfil');
  for(const [id,label] of [['session','Esta lectura'],['elements','Elemento'],['documents','Documento'],['representations','Tipo de representación'],['global','General']]){const option=doc.createElement('option');option.value=id;option.textContent=label;scopeSelect.append(option);}
  profileLabel.append(scopeSelect);
  const profileContext=segment=>{
   const target=segment?.table??adapter.selectionRoot;
   const page=target?.closest('[data-eco-document-id]');
   const root=page?.querySelector('.sl-markdown-content')??adapter.selectionRoot;
   const identity=root&&target?ecoTargetIdentity(root,target):null;
   return {elementId:identity?.persistent?identity.id:undefined,documentId:page?.dataset.ecoDocumentId,representation:target?.matches('astro-xmind-tree-table')?'treetable':'markdown'};
  };
  profileSelect.addEventListener('change',()=>{
   if(!run)return;
   const scope=scopeSelect.value,id=profileSelect.value||null,context=profileContext(run.segment);
   if(scope==='session'){run.sessionProfile=id;return;}
   const key=scope==='elements'?context.elementId:scope==='documents'?context.documentId:scope==='representations'?context.representation:'default';
   if(!key){announce('Este elemento no tiene identidad persistente. Usa Esta lectura.');return;}
   try{assignReading(win,scope,key,id);run.sessionProfile=null;}catch{announce('No se pudo guardar el perfil local.');}
  });
  dock.setAttribute('data-reading-ignore','');
  // El dock no debe depender del scroll ni del recorte de una representación.
  const placeDock=()=>{if(!frame.getClientRects().length)return;const host=doc.fullscreenElement?.contains(frame)?doc.fullscreenElement:frame.closest('.is-fullscreen')??frame.closest('dialog[open]')??doc.body??frame;if(dock.parentElement!==host)host.append(dock);};
  doc.addEventListener('fullscreenchange',placeDock);
  const pauseButton=dock.querySelector('[data-eco-pause]'),dockStatus=dock.querySelector('[data-eco-status]');
  const announce=message=>{status.textContent=message;dockStatus.textContent=message;};
  const paintPause=paused=>{pauseButton.textContent=paused?'Reanudar':'Pausar';pauseButton.setAttribute('aria-pressed',String(paused));};
  const stopButton=controls.querySelector('[data-tree-read="stop"]'),status=controls.querySelector('[data-tree-read-status]');
  const loop=controls.querySelector('[data-tree-read-loop]'),dockLoop=dock.querySelector('[data-eco-loop]');
  loop.addEventListener('change',()=>{dockLoop.checked=loop.checked;});dockLoop.addEventListener('change',()=>{loop.checked=dockLoop.checked;});
  let generation=0,run=null,sleepInterval=0,deadline=0;
  const sleep=dock.querySelector('[data-eco-sleep]'),countdown=dock.querySelector('[data-eco-countdown]');
  const clearSleep=()=>{win.clearInterval(sleepInterval);sleepInterval=0;deadline=0;sleep.value='0';countdown.textContent='';};
  const tickSleep=()=>{if(!deadline)return;const remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));countdown.textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');if(!remaining)finish('cancelled','Eco · Temporizador finalizado.','USER_CANCELLED','expected');};
  sleep.addEventListener('change',()=>{win.clearInterval(sleepInterval);deadline=Number(sleep.value)?Date.now()+Number(sleep.value)*60000:0;if(deadline){tickSleep();sleepInterval=win.setInterval(tickSleep,1000);}else clearSleep();});
  const diagnostic=(outcome,code,kind)=>win.dispatchEvent(new win.CustomEvent('astroxmind:component-diagnostic',{detail:{phase:'lectura.audio',outcome,code,kind}}));
  // Evento local de interfaz: referencias DOM efímeras, nunca texto ni telemetría.
  const sync=(state,segment=null)=>{
    mediaState(win,state==='reading'?'playing':state==='paused'?'paused':'none');
    if(adapter.selectionRoot)doc.dispatchEvent(new win.CustomEvent('astroxmind:eco-state',{detail:{root:adapter.selectionRoot,target:segment?adapter.syncTarget?.(segment)??adapter.selectionRoot:null,state,follow:dock.querySelector('[data-eco-follow]').checked,index:run?.index??0,length:run?.length??0}}));};
  const clock=()=>win.performance.now();
  let traceStart=0,traceId=0;const marks=new Map();
  const trace=(stage,outcome='ok',code,kind,measured)=>{const now=clock();const durationMs=Number.isSafeInteger(measured)&&measured>=0?measured:Math.max(0,Math.round(now-(marks.get(stage)??traceStart)));if(outcome==='start')marks.set(stage,now);win.dispatchEvent(new win.CustomEvent('astroxmind:eco-trace',{detail:{stage,outcome,code,kind,session:traceId,durationMs}}));};
  const paint=state=>{dock.dataset.ecoState=state;dock.setAttribute('aria-busy',String(state==='loading'||state==='seeking'));for(const el of dock.querySelectorAll('button:not([data-eco-stop]),select,input'))if(!studyTimer?.contains(el))el.disabled=state==='loading'||state==='error';if((state==='reading'||state==='paused'||state==='seeking')&&run){dock.querySelector('[data-eco-prev]').disabled=run.index===0;dock.querySelector('[data-eco-next]').disabled=run.index===run.length-1;}};
  function finish(outcome,message,code,kind){
    if(!run)return;
    const saved=run.state;trace('session',outcome,code,kind);generation++;run=null;
    if(activeByWindow.get(win)===stop){activeByWindow.delete(win);player.stop();}
    try{adapter.restore(saved);}catch{trace('restore','error','TTS_PLAY_FAILED','unexpected');}sync('idle');
    if(studyTimer)timerHome.append(studyTimer);
    stopButton.disabled=true;clearSleep();dock.hidden=outcome!=='error';paint(outcome==='error'?'error':'idle');paintPause(false);announce(message);diagnostic(outcome,code,kind);
  }
  const stop=()=>{if(run)finish('cancelled','Lectura detenida','USER_CANCELLED','expected');else dock.hidden=true;};
  const reject=(code,message)=>{status.textContent=message;trace('session','error',code,'expected');diagnostic('error',code,'expected');};
  function start(mode,preparedPlan,repeat){
    stopEco(win);traceId=(sessionByWindow.get(win)??0)+1;sessionByWindow.set(win,traceId);traceStart=clock();marks.clear();trace('session','start');
    let plan;try{plan=preparedPlan??adapter.plan(mode);}catch{return reject('TTS_TREE_PLAN_INVALID','No se puede leer este contenido.');}
    if(!Array.isArray(plan)||!plan.every(s=>typeof s?.text==='string'&&s.text.trim()&&typeof s.key==='string'))return reject('TTS_TREE_PLAN_INVALID','No se puede leer este contenido.');
    if(!plan.length)return reject('TTS_TREE_SELECTION_EMPTY','No hay contenido legible.');

    if(repeat!==undefined){loop.checked=repeat;dockLoop.checked=repeat;}
    const token=++generation;
    let saved;try{saved=adapter.capture();}catch{return reject('TTS_PLAY_FAILED','No se pudo preparar la lectura.');}
    doc.dispatchEvent(new win.CustomEvent('astroxmind:eco-start'));
    brand.textContent='Eco · DaveFX';
    if(studyTimer)dock.append(studyTimer);
    profileSelect.value='';scopeSelect.value='session';
    run={state:saved,sessionProfile:null,paused:false,index:0,playback:0,length:plan.length,plan,segment:null};activeByWindow.set(win,stop);stopButton.disabled=false;placeDock();dock.hidden=false;dockLoop.checked=loop.checked;paintPause(false);paint('loading');announce('Preparando audio…');trace('panel');diagnostic('start');
    let unlocked;try{trace('unlock','start');unlocked=player.unlock();}catch{return finish('error','No se pudo activar el audio.','TTS_TREE_UNAVAILABLE','unexpected');}
    function advance(index,manual=false){
      if(!run||token!==generation)return;
      if(index===plan.length){if(controls.querySelector('[data-tree-read-loop]').checked)index=0;else return finish('ok','Lectura terminada.');}
      run.index=index;run.segment=plan[index];run.advance=advance;dock.querySelector('[data-eco-prev]').disabled=index===0;dock.querySelector('[data-eco-next]').disabled=index===plan.length-1;if(run.paused){try{if(!adapter.reveal(run.segment,dock.querySelector('[data-eco-follow]').checked))return finish('error','No se encuentra el nodo de lectura.','TTS_TREE_TARGET_MISSING','unexpected');paint('paused');sync('paused',run.segment);announce('Eco · En pausa · '+(index+1)+' de '+plan.length);}catch{return finish('error','No se pudo preparar el nodo.','TTS_PLAY_FAILED','unexpected');}return;}
      const playback=++run.playback;
      const segment=plan[index];
      try{
        const target=adapter.reveal(segment,dock.querySelector('[data-eco-follow]').checked);
        if(!target)return finish('error','No se encuentra el nodo de lectura.','TTS_TREE_TARGET_MISSING','unexpected');
        if(manual)paint('seeking');else if(!run.firstAudio)paint('loading');else paint('reading');trace('segment','start');
        announce(manual||!run.firstAudio?'Preparando audio…':`Leyendo ${index+1} de ${plan.length}`);
        const started=()=>{if(token!==generation||run?.playback!==playback)return;paint('reading');sync('reading',segment);announce('Leyendo '+(index+1)+' de '+plan.length);if(!run.firstAudio){run.firstAudio=true;trace('first-audio');}else if(run.endedAt!==undefined){trace('gap','ok',undefined,undefined,Math.max(0,Math.round(clock()-run.endedAt)));run.endedAt=undefined;}};
        if(!player.reportsPlayback)started();
        const resolved=readingFor(win,{...profileContext(segment),sessionProfile:run.sessionProfile});
        profileSelect.dataset.effectiveProfile=resolved.id;
        profileSelect.title='Perfil efectivo: '+resolved.settings.label;
        player.setProfile?.(resolved.settings);
        player.play(segment.text,()=>{if(run?.playback===playback&&token===generation&&!run.paused){trace('segment');run.endedAt=clock();advance(index+1);}},code=>{if(token===generation&&run?.playback===playback&&!run.paused)finish('error',code==='TTS_PIPER_LOAD_FAILED'?'No se pudo cargar el modelo DaveFX.':'No se pudo reproducir la lectura DaveFX.',code,'unexpected');},(stage,ms)=>{if(token!==generation||run?.playback!==playback)return;if(stage==='device-voice')brand.textContent='Eco · Voz local del dispositivo';else if(stage==='audio-start')started();else if(stage==='synthesis-start')trace('synthesis','start');else if(stage==='synthesis-end')trace('synthesis');else if(stage==='decode-start')trace('decode','start');else if(stage==='decode-end')trace('decode');else if(['model-load','model-reuse','prefetch','prefetch-hit'].includes(stage))trace(stage,'ok',undefined,undefined,ms);},plan[index+1]?.text??(loop.checked?plan[0]?.text:undefined),player.reportsPlayback&&segment.treeParent!==undefined?(manual||!run.firstAudio?0:ecoTransitionMs(plan[index-1]??plan.at(-1),segment,resolved.settings.rhythm)):undefined);
      }catch{if(token===generation)finish('error','No se pudo reproducir la lectura.','TTS_PLAY_FAILED','unexpected');}
    }
    player.setRate?.(Number(dock.querySelector('[data-eco-rate]').value));run.advance=advance;announce('Preparando voz Piper DaveFX…');Promise.resolve(unlocked).then(()=>{if(run&&token===generation&&run.playback===0&&!run.paused){run.unlocked=true;trace('unlock');advance(run.index);}},()=>{if(token===generation)finish('error','No se pudo activar el audio.','TTS_PLAY_FAILED','unexpected');});
  }
  for(const button of controls.querySelectorAll('button[data-tree-read]')){
    if(['selected','from'].includes(button.dataset.treeRead))button.addEventListener('pointerdown',event=>event.preventDefault());
    button.addEventListener('click',()=>button.dataset.treeRead==='stop'?stop():start(button.dataset.treeRead));
  }
  dock.querySelector('[data-eco-rate]').addEventListener('change',event=>player.setRate?.(Number(event.target.value)));
  const seekTo=index=>{if(!run||!Number.isInteger(index)||index<0||index>=run.length)return;run.playback++;run.endedAt=undefined;player.stop();run.advance(index,true);};
  const seek=delta=>{if(run)seekTo(run.index+delta);};
  const root=adapter.selectionRoot;
  let press=null;
  const blocked=event=>event.composedPath?.().some(n=>n.matches?.('button,a,input,select,textarea,label,[role="button"],[contenteditable="true"],[data-reading-ignore],[aria-hidden="true"],.eco-selection-menu,.tree-eco-dock,.tree-reading-controls'));
  const selectionStamp=()=>{const s=win.getSelection();return s&&!s.isCollapsed?{a:s.anchorNode,ao:s.anchorOffset,f:s.focusNode,fo:s.focusOffset}:null;};
  const pointerDown=event=>{press=null;if(!run?.unlocked||event.button!==0||blocked(event))return;press={x:event.clientX,y:event.clientY,target:event.target,pointer:event.pointerId,session:run,selection:selectionStamp()};};
  const pointerCancel=()=>{press=null;};
  const jump=event=>{const p=press;press=null;if(!p||p.session!==run||!run?.unlocked||event.button!==0||blocked(event)||!root.contains(event.target)||Math.hypot(event.clientX-p.x,event.clientY-p.y)>6)return;const selection=selectionStamp();if(selection&&(!adapter.allowResidualSelection||!p.selection||selection.a!==p.selection.a||selection.ao!==p.selection.ao||selection.f!==p.selection.f||selection.fo!==p.selection.fo))return;const key=adapter.keyAt?.(event.target,run.plan),original=adapter.keyAt?.(p.target,run.plan);if(key==null||key!==original)return;const index=run.plan.findIndex(segment=>segment.key===key);if(index>=0&&index!==run.index)seekTo(index);};
  root?.addEventListener('pointerdown',pointerDown);root?.addEventListener('pointercancel',pointerCancel);root?.addEventListener('click',jump);
  dock.querySelector('[data-eco-prev]').addEventListener('click',()=>seek(-1));
  dock.querySelector('[data-eco-next]').addEventListener('click',()=>seek(1));
  dock.querySelector('[data-eco-stop]').addEventListener('click',stop);
  const togglePause=()=>{
    if(!run)return;
    const current=run;
    if(!current.paused){
      current.paused=true;current.endedAt=undefined;current.playback++;player.stop();paintPause(true);paint('paused');trace('pause');sync('paused',current.segment);announce('Eco · En pausa');return;
    }
    current.paused=false;paintPause(false);trace('resume');
    // Reanudar desde el comienzo del nodo actual, incluso si se pausó durante la síntesis.
    try{Promise.resolve(player.unlock()).then(()=>{if(run===current&&!current.paused)current.advance(current.index,true);},()=>{if(run===current)finish('error','No se pudo reanudar el audio.','TTS_PLAY_FAILED','unexpected');});}
    catch{finish('error','No se pudo reanudar el audio.','TTS_PLAY_FAILED','unexpected');}
  };
  pauseButton.addEventListener('click',togglePause);
  const readingKey=event=>{
    if(!run||activeByWindow.get(win)!==stop||event.defaultPrevented||event.ctrlKey||event.altKey||event.metaKey||event.shiftKey||doc.querySelector('.eco-selection-menu:not([hidden])')||event.target?.closest?.('[contenteditable], [role="textbox"]'))return;
    // Space belongs to the active reader on its own playback and folding buttons.
    // Suppress native activation even for autorepeat; other controls keep native keys.
    const target=event.target?.closest?.('button');
    const owned=target&&(controls.contains(target)||dock.contains(target)||root?.contains(target));
    const spaceOwner=owned&&target.matches('.tree-toggle,.tree-toggle-all,[data-tree-read="all"],[data-tree-read="selected"],[data-tree-read="from"],[data-eco-pause]');
    if(event.key===' '&&run.unlocked&&(!blocked(event)||spaceOwner)){
      event.preventDefault();if(!event.repeat)togglePause();return;
    }
    if(event.repeat||blocked(event))return;
    if(event.key==='Escape'){event.preventDefault();stop();}
    else if(run.unlocked&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();seek(event.key==='ArrowUp'||event.key==='ArrowLeft'?-1:1);}
  };
  doc.addEventListener('keydown',readingKey);
  dock.querySelector('[data-eco-follow]').addEventListener('change',()=>{if(run)sync(run.paused?'paused':'reading',run.segment);});
  const request=event=>{const mode=event.detail?.mode;if(mode==='range'&&adapter.rangePlan){
    const plan=adapter.rangePlan(event.detail.range,event.detail.following);
    start('selected',plan,Boolean(event.detail.repeat));
  }else if(mode==='all')start('all',undefined,Boolean(event.detail?.repeat));else if(mode==='section'&&adapter.sectionPlan){let plan;try{plan=adapter.sectionPlan(event.detail.target);}catch{plan=[];}start('selected',plan,Boolean(event.detail?.repeat));}};
  adapter.selectionRoot?.addEventListener('astroxmind:eco-read',request);
  const cleanMenu=adapter.selectionRoot&&!adapter.study?installEcoSelectionMenu(adapter.selectionRoot,frame,adapter,start):()=>{};
  return ()=>{doc.removeEventListener('keydown',readingKey);adapter.selectionRoot?.removeEventListener('astroxmind:eco-read',request);root?.removeEventListener('pointerdown',pointerDown);root?.removeEventListener('pointercancel',pointerCancel);root?.removeEventListener('click',jump);cleanMenu();stop();doc.removeEventListener('fullscreenchange',placeDock);controls.remove();dock.remove();};
}

import {diagnosticsFor} from './diagnostics.mjs';
const number=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0?Math.round(v*100)/100:null;
const size=(w,h)=>({width:number(w),height:number(h)});
const inputTypes=new Set(['touch','pen','mouse','unknown']);
const stages=new Set(['model-load','model-reuse','synthesis-start','synthesis-end','decode-start','decode-end','audio-start']);
export function measureDevice(win){
 const nav=win.navigator,visual=win.visualViewport,media=q=>Boolean(win.matchMedia?.(q)?.matches);
 return {schemaVersion:1,viewport:size(win.innerWidth,win.innerHeight),visualViewport:visual?size(visual.width,visual.height):null,screenCss:size(win.screen?.width,win.screen?.height),dpr:number(win.devicePixelRatio),orientation:media('(orientation: landscape)')?'landscape':'portrait',touchPoints:number(nav.maxTouchPoints),coarse:media('(any-pointer: coarse)'),fine:media('(any-pointer: fine)'),hover:media('(any-hover: hover)'),memoryGiB:number(nav.deviceMemory),logicalProcessors:number(nav.hardwareConcurrency),worker:typeof win.Worker==='function',audio:typeof (win.AudioContext||win.webkitAudioContext)==='function',fullscreen:Boolean(win.document.fullscreenEnabled),online:Boolean(nav.onLine)};
}
export function installDeviceLab(root,win,player){
 const diag=diagnosticsFor(win),report={capabilities:measureDevice(win),observedInput:[],keyboardObserved:false,selectionObserved:false,piper:null};
 const output=root.querySelector('[data-device-report]'),status=root.querySelector('[data-device-status]'),start=root.querySelector('[data-device-piper]'),stop=root.querySelector('[data-device-stop]');
 let generation=0,active=false;
 const refresh=()=>{report.capabilities=measureDevice(win);output.textContent=JSON.stringify(report,null,2);};
 const pointer=e=>{const type=inputTypes.has(e.pointerType)?e.pointerType:'unknown';if(!report.observedInput.includes(type))report.observedInput.push(type);refresh();};
 const key=()=>{report.keyboardObserved=true;refresh();};
 const selection=()=>{const s=win.getSelection();if(s&&!s.isCollapsed&&root.querySelector('[data-device-selection]').contains(s.anchorNode)&&root.querySelector('[data-device-selection]').contains(s.focusNode)){report.selectionObserved=true;refresh();}};
 const finish=(g,outcome,code)=>{if(g!==generation)return;active=false;start.disabled=false;stop.disabled=true;report.piper.outcome=outcome;report.piper.totalMs=number(win.performance.now()-begin);status.textContent=outcome==='ok'?'Audio finalizado. Comprueba si lo has oído.':outcome==='cancelled'?'Prueba detenida.':'No se pudo completar la prueba Piper.';diag.record('lectura.audio',outcome,code);refresh();};
 let begin=0;
 const run=async()=>{if(active)return;const g=++generation;active=true;begin=win.performance.now();start.disabled=true;stop.disabled=false;report.piper={outcome:'running',stages:{}};status.textContent='Cargando y sintetizando…';diag.record('lectura.audio','start');refresh();
 try{await player.unlock();if(g!==generation)return;await player.play('AstroXmind. Esta es una prueba de lectura para el laboratorio de dispositivos.',()=>finish(g,'ok'),code=>finish(g,'error',code),(stage,ms)=>{if(g!==generation||!stages.has(stage))return;report.piper.stages[stage]={elapsedMs:number(win.performance.now()-begin),durationMs:number(ms)};if(stage==='audio-start')status.textContent='Reproduciendo audio…';refresh();});}catch{finish(g,'error','TTS_TREE_UNAVAILABLE');}};
 const cancel=()=>{if(!active)return;player.stop();finish(generation,'cancelled','USER_CANCELLED');generation++;};
 const download=()=>{refresh();const blob=new win.Blob([JSON.stringify({schemaVersion:1,...report,diagnostics:diag.report()},null,2)],{type:'application/json'});const url=win.URL.createObjectURL(blob);const a=win.document.createElement('a');a.href=url;a.download='astroxmind-device-report.json';a.click();win.setTimeout(()=>win.URL.revokeObjectURL(url),1000);};
 const full=async()=>{try{if(win.document.fullscreenElement)await win.document.exitFullscreen();else await root.requestFullscreen();}catch{status.textContent='Pantalla completa no disponible.';}refresh();};
 root.querySelector('[data-device-input]').addEventListener('pointerdown',pointer);root.querySelector('[data-device-input]').addEventListener('keydown',key);win.document.addEventListener('selectionchange',selection);
 start.addEventListener('click',run);stop.addEventListener('click',cancel);root.querySelector('[data-device-export]').addEventListener('click',download);root.querySelector('[data-device-fullscreen]').addEventListener('click',full);win.addEventListener('resize',refresh);win.addEventListener('orientationchange',refresh);win.addEventListener('online',refresh);win.addEventListener('offline',refresh);win.visualViewport?.addEventListener('resize',refresh);win.addEventListener('pagehide',cancel);refresh();
 return {report,refresh,cancel};
}

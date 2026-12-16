import {defaultReading} from '../../../config/reading-runtime.mjs';
import {pcmEdges,residualPauseMs} from './eco-rhythm.mjs';
const players=new WeakMap();
export const piperWorkerUrl=base=>base.replace(/\/$/,'')+'/generated/piper/piper-worker.js';

/** Spanish speech-only expansions. Source text and semantic plans stay unchanged. */
export function normalizeEcoSpeech(text){
  return text.replace(/(?<![\p{L}\p{N}_])art\.\s*(\d+)(?:\.(\d+))?(?![\p{L}\p{N}_]|\.(?=[\p{L}\p{N}_]))/giu,(_,article,section)=>'artículo '+article+(section?', apartado '+section:''))
    .replace(/(?<![\p{L}\p{N}_])arts\.(?=\s|$)/giu,'artículos')
    .replace(/(?<![\p{L}\p{N}_])art\.(?=\s|$)/giu,'artículo')
    .replace(/(?<![\p{L}\p{N}_.])([0-9]+(?:[,.][0-9]+)?)\s*h\b(?![\p{L}\p{N}_])/giu,(_,amount)=>Number(amount.replace(',','.'))===1?'una hora':amount+' horas');
}

/** A single local worker and audio context per page. No network request contains text. */
export function piperPlayer(win,workerUrl){
  if(players.has(win))return players.get(win);
  let context,worker,source,sequence=0,generation=0,rate=1,settings=defaultReading,transitionTimer=0,endedAt=0,lastTail=0;
  const pending=new Map();
  let prefetched=null,utterance=null,localVoice=null;
  // Never let the browser select a remote voice when the local model is unavailable.
  function deviceVoice(){
    if(!win.SpeechSynthesisUtterance)return null;
    const voices=win.speechSynthesis?.getVoices().filter(v=>v.localService===true&&/^es(-|$)/i.test(v.lang))??[];
    return voices.find(v=>v.lang==='es-ES')??voices[0]??null;
  }
  function speakLocal(text,onEnd,onError,onStage,token){
    try{
      const speech=new win.SpeechSynthesisUtterance(normalizeEcoSpeech(text));
      speech.voice=localVoice;speech.lang=localVoice.lang;speech.rate=rate;
      speech.onstart=()=>{if(token===generation){onStage?.('device-voice');onStage?.('audio-start');}};
      speech.onend=()=>{if(token===generation){utterance=null;onEnd();}};
      speech.onerror=()=>{if(token===generation){utterance=null;onError('TTS_PLAY_FAILED');}};
      utterance=speech;win.speechSynthesis.speak(speech);
    }catch{utterance=null;onError('TTS_PLAY_FAILED');}
  }
  const clock=()=>win.performance?.now?.()??Date.now();
  function failWorker(){
    for(const entry of pending.values()){win.clearTimeout(entry.timer);entry.reject(Error('TTS_PIPER_LOAD_FAILED'));}pending.clear();
    worker?.terminate();worker=undefined;
  }
  function synthesize(text,onStage,requestedRate,profile){
    if(!worker){
      try{worker=new win.Worker(workerUrl);}catch{throw Error('TTS_PIPER_LOAD_FAILED');}
      worker.onmessage=({data})=>{const entry=pending.get(data?.id);if(!entry)return;if(['model-load','model-reuse'].includes(data.stage)){entry.onStage?.(data.stage,data.durationMs);return;}pending.delete(data.id);win.clearTimeout(entry.timer);if(data.buffer instanceof win.ArrayBuffer)entry.resolve(data.buffer);else entry.reject(Error(data.code==='TTS_PIPER_SYNTH_FAILED'?'TTS_PIPER_SYNTH_FAILED':'TTS_PIPER_LOAD_FAILED'));};
      worker.onerror=event=>{event.preventDefault?.();failWorker();};
    }
    return new Promise((resolve,reject)=>{
      const id=++sequence,timer=win.setTimeout(()=>{failWorker();},120000);pending.set(id,{resolve,reject,timer,onStage});
      try{worker.postMessage({id,text,rate:requestedRate,baseSpeed:profile.voice.baseSpeed,internalSentencePauseMs:profile.silence.internalSentencePauseMs});}catch{failWorker();}
    });
  }
  function haltSource(){generation++;if(utterance){utterance=null;win.speechSynthesis.cancel();}win.clearTimeout(transitionTimer);transitionTimer=0;if(source){source.onended=null;try{source.stop();}catch{}source.disconnect();source=undefined;}}
  function stop(){localVoice=null;prefetched=null;endedAt=0;lastTail=0;haltSource();}
  async function prepare(text,onStage,requestedRate=rate,profile=settings){
    const begin=clock();onStage?.('synthesis-start');const wav=await synthesize(normalizeEcoSpeech(text),onStage,requestedRate,profile);onStage?.('synthesis-end');onStage?.('decode-start');const decoded=await context.decodeAudioData(wav);onStage?.('decode-end');return {decoded,duration:Math.max(0,Math.round(clock()-begin))};
  }
  const player={
    unlock(){
      if(!win.Worker||!(win.AudioContext||win.webkitAudioContext)){
        localVoice=deviceVoice();
        if(localVoice)return Promise.resolve();
        throw Error('TTS_TREE_UNAVAILABLE');
      }
      context??=new (win.AudioContext||win.webkitAudioContext)();
      // Called directly from a user click (including Safari). Do not defer resume until inference.
      return context.resume();
    },
    stop,
    setRate(value){if([.75,1,1.25,1.5].includes(value)&&rate!==value){rate=value;prefetched=null;}},
    setProfile(profile){if(settings.voice.baseSpeed!==profile.voice.baseSpeed||settings.silence.internalSentencePauseMs!==profile.silence.internalSentencePauseMs)prefetched=null;settings=profile;},
    reportsPlayback:true,
    async play(text,onEnd,onError,onStage,nextText,transitionMs){
      const cached=prefetched?.text===text&&prefetched.rate===rate?prefetched:null;prefetched=null;haltSource();const token=generation;
      if(localVoice)return speakLocal(text,onEnd,onError,onStage,token);
      const emit=(stage,ms)=>{if(token===generation)onStage?.(stage,ms);};
      try{
        let ready=cached?await cached.promise:await prepare(text,emit);if(token!==generation)return;if(cached&&ready)emit('prefetch-hit',ready.duration);if(!ready)ready=await prepare(text,emit);if(token!==generation)return;const {decoded}=ready;
        if(context.state!=='running')throw Error('TTS_PLAY_FAILED');
        const current=context.createBufferSource();source=current;current.buffer=decoded;if(current.playbackRate)current.playbackRate.value=1;current.connect(context.destination);
        const edges=transitionMs===undefined?{start:0,end:decoded.length}:pcmEdges(decoded,settings.silence);
        const sampleRate=decoded.sampleRate||1;
        const leading=edges.start===0?(edges.leadingMs??0):Math.max(0,(edges.leadingMs??0)-edges.start*1000/sampleRate);
        const trailing=Math.max(0,(edges.trailingMs??0)-Math.max(0,(decoded.length??0)-edges.end)*1000/sampleRate);
        const delay=transitionMs===undefined||!endedAt?0:residualPauseMs(transitionMs,clock()-endedAt,leading,lastTail);
        current.onended=()=>{if(token!==generation)return;current.disconnect();source=undefined;endedAt=clock();lastTail=trailing;onEnd();};
        const begin=()=>{if(token!==generation)return;if(transitionMs!==undefined&&edges.end>edges.start&&decoded.sampleRate)current.start(0,edges.start/sampleRate,(edges.end-edges.start)/sampleRate);else current.start();onStage?.('audio-start');};
        if(delay>0){transitionTimer=win.setTimeout(begin,delay);}else begin();
        if(token===generation&&typeof nextText==='string'&&nextText.trim()&&nextText.length<=10000){const slot={text:nextText,rate,promise:null};prefetched=slot;slot.promise=prepare(nextText,undefined,slot.rate).then(value=>{if(prefetched===slot)emit('prefetch',value.duration);return value;},()=>null);}
      }catch(error){
        if(token!==generation)return;
        if(['TTS_PIPER_LOAD_FAILED','TTS_PIPER_SYNTH_FAILED'].includes(error?.message)){
          localVoice=deviceVoice();
          if(localVoice)return speakLocal(text,onEnd,onError,onStage,token);
        }
        onError(['TTS_PIPER_LOAD_FAILED','TTS_PIPER_SYNTH_FAILED'].includes(error?.message)?error.message:'TTS_PLAY_FAILED');}
    },
  };
  players.set(win,player);return player;
}

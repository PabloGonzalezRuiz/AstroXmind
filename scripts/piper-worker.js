/* Local Piper inference. This worker only requests immutable same-origin assets. */
const assets=new URL('./',self.location.href).href;
let ready;
async function initialize(){
  importScripts(assets+'piper_phonemize.js',assets+'ort.wasm.min.js');
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=assets;
  const [configResponse,modelResponse,phonemeDataResponse,phonemeWasmResponse]=await Promise.all([
    fetch(assets+'es_ES-davefx-medium.onnx.json'),fetch(assets+'es_ES-davefx-medium.onnx'),
    fetch(assets+'piper_phonemize.data'),fetch(assets+'piper_phonemize.wasm')
  ]);
  if([configResponse,modelResponse,phonemeDataResponse,phonemeWasmResponse].some(response=>!response.ok))throw Error('TTS_PIPER_LOAD_FAILED');
  const config=await configResponse.json();
  const [session,phonemeData,phonemeWasm]=await Promise.all([modelResponse.arrayBuffer().then(buffer=>ort.InferenceSession.create(buffer,{executionProviders:['wasm']})),phonemeDataResponse.arrayBuffer(),phonemeWasmResponse.arrayBuffer()]);
  return {config,session,phonemeData,phonemeWasm};
}
async function phonemes(text,{config,phonemeData,phonemeWasm}){
  const sentences=[];
  const module=await createPiperPhonemize({
    locateFile:name=>assets+name,
    getPreloadedPackage:()=>phonemeData,
    wasmBinary:new Uint8Array(phonemeWasm),
    print:line=>{try{const ids=JSON.parse(line).phoneme_ids;if(Array.isArray(ids)&&ids.length)sentences.push(ids);}catch{/* only JSON phoneme output is used */}},
    printErr:()=>{},
  });
  module.callMain(['-l',config.espeak.voice,'--input',JSON.stringify([{text}]),'--espeak_data','/espeak-ng-data']);
  if(!sentences.length)throw Error('TTS_PIPER_SYNTH_FAILED');
  return sentences;
}
function chunks(text){
  const parts=[];let current='';
  for(const word of text.trim().split(/\s+/u)){if(current&&(current.length+word.length>400)){parts.push(current);current='';}current+=(current?' ':'')+word;}
  if(current)parts.push(current);return parts;
}
function wav(samples,rate){
  const buffer=new ArrayBuffer(44+samples.length*2),view=new DataView(buffer);
  const ascii=(offset,value)=>{for(let i=0;i<value.length;i++)view.setUint8(offset+i,value.charCodeAt(i));};
  ascii(0,'RIFF');view.setUint32(4,buffer.byteLength-8,true);ascii(8,'WAVE');ascii(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);ascii(36,'data');view.setUint32(40,samples.length*2,true);
  for(let i=0;i<samples.length;i++)view.setInt16(44+i*2,Math.max(-32768,Math.min(32767,Math.round(samples[i]*32767))),true);
  return buffer;
}
let queue=Promise.resolve();
self.onmessage=({data})=>{
  const {id,text,rate=1,baseSpeed=.8,internalSentencePauseMs=120}=data??{};if(!Number.isSafeInteger(id))return;
  if(!Number.isFinite(baseSpeed)||baseSpeed<.5||baseSpeed>1.5||!Number.isFinite(internalSentencePauseMs)||internalSentencePauseMs<0||internalSentencePauseMs>1000||![.75,1,1.25,1.5].includes(rate)||typeof text!=='string'||!text.trim()||text.length>10000){self.postMessage({id,code:'TTS_PIPER_SYNTH_FAILED'});return;}
  queue=queue.then(async()=>{
    let runtime;const cold=!ready;const started=performance.now();try{runtime=await(ready??=initialize());self.postMessage({id,stage:cold?'model-load':'model-reuse',durationMs:Math.round(performance.now()-started)});}catch{ready=undefined;self.postMessage({id,code:'TTS_PIPER_LOAD_FAILED'});return;}
    try{
      const {config,session}=runtime,pcm=[];
      for(const chunk of chunks(text))for(const ids of await phonemes(chunk,runtime)){
        const feeds={input:new ort.Tensor('int64',ids.map(BigInt),[1,ids.length]),input_lengths:new ort.Tensor('int64',[BigInt(ids.length)]),scales:new ort.Tensor('float32',[config.inference.noise_scale,config.inference.length_scale/(baseSpeed*rate),config.inference.noise_w])};
        const result=await session.run(feeds);if(pcm.length)pcm.push(new Float32Array(Math.round(config.audio.sample_rate*internalSentencePauseMs/1000)));pcm.push(result.output.data);
      }
      const samples=new Float32Array(pcm.reduce((sum,p)=>sum+p.length,0));let offset=0;for(const p of pcm){samples.set(p,offset);offset+=p.length;}
      const buffer=wav(samples,config.audio.sample_rate);
      self.postMessage({id,buffer},[buffer]);
    }catch{self.postMessage({id,code:'TTS_PIPER_SYNTH_FAILED'});}
  });
};

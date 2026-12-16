import {mkdirSync,copyFileSync,readFileSync,existsSync,renameSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';

const destination=resolve('public/generated/piper');mkdirSync(destination,{recursive:true});
const modelBase='https://huggingface.co/rhasspy/piper-voices/resolve/375a0fe641dea077c2a47b4e9a056d6da521eed3/es/es_ES/davefx/medium/';
const modelFiles={
  'es_ES-davefx-medium.onnx':'6658b03b1a6c316ee4c265a9896abc1393353c2d9e1bca7d66c2c442e222a917',
  'es_ES-davefx-medium.onnx.json':'0e0dda87c732f6f38771ff274a6380d9252f327dca77aa2963d5fbdf9ec54842',
};
const hash=path=>createHash('sha256').update(readFileSync(path)).digest('hex');
for(const [name,expected] of Object.entries(modelFiles)){
  const target=join(destination,name);if(existsSync(target)&&hash(target)===expected)continue;
  const pending=target+'.partial';
  const shared=fileURLToPath(new URL('../public/generated/piper/'+name,import.meta.url));
  if(shared!==target && existsSync(shared) && hash(shared)===expected)copyFileSync(shared,pending);
  else if(process.env.AX_PIPER_MODEL_DIR)copyFileSync(join(process.env.AX_PIPER_MODEL_DIR,name),pending);
  else execFileSync('curl',['--fail','--location','--silent','--show-error','--retry','2','--max-time','180',modelBase+name,'--output',pending],{stdio:'inherit'});
  if(hash(pending)!==expected)throw Error('PIPER_MODEL_HASH_INVALID');renameSync(pending,target);
}
for(const name of ['piper_phonemize.js','piper_phonemize.wasm','piper_phonemize.data'])syncRuntime(join('node_modules/@diffusionstudio/piper-wasm/build',name),join(destination,name));
for(const name of ['ort.wasm.min.js','ort-wasm-simd-threaded.mjs','ort-wasm-simd-threaded.wasm'])syncRuntime(join('node_modules/onnxruntime-web/dist',name),join(destination,name));
syncRuntime(new URL('./piper-worker.js',import.meta.url),join(destination,'piper-worker.js'));
console.log('Piper DaveFX: modelo y runtime local preparados');

function syncRuntime(source,target){
  if(existsSync(target)&&readFileSync(source).equals(readFileSync(target)))return;
  copyFileSync(source,target);
}

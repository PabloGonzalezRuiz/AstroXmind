import {buildSync} from 'esbuild';
import {fileURLToPath} from 'node:url';
const cache=new Map();
/** Ejecuta el bundle compilado real, incluyendo chunks ESM de Vite, en JSDOM. */
export function evalCompiledModule(window,source){
  let code=cache.get(source);
  if(!code){
    code=buildSync({stdin:{contents:source,resolveDir:fileURLToPath(new URL('../dist/_astro/',import.meta.url)),loader:'js'},bundle:true,format:'iife',platform:'browser',write:false}).outputFiles[0].text;
    cache.set(source,code);
  }
  window.eval(code);
}

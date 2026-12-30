import assert from 'node:assert/strict';
import {cpSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

export function navigationBuild(t){
 const root=fileURLToPath(new URL('../',import.meta.url));
 const fixture=mkdtempSync(join(tmpdir(),'astroxmind-nav-'));
 t.after(()=>rmSync(fixture,{recursive:true,force:true}));
 // El laboratorio semántico importa fixtures de experiments/ durante el build real.
 for(const name of ['src','scripts','examples','config','docs','semantic','experiments','astro.config.mjs','package.json','tsconfig.json','navigation-ids.json']){
  cpSync(join(root,name),join(fixture,name),{recursive:true,filter:path=>!path.split(/[\\/]/).some(part=>['node_modules','dist','.astro'].includes(part))});
 }
 // Astro necesita resolver los componentes y sus estilos dentro de la misma raíz.
 cpSync(join(root,'node_modules'),join(fixture,'node_modules'),{recursive:true,verbatimSymlinks:true,filter:path=>!['.astro','.vite'].includes(path.split(/[\\/]/).at(-1))});
 function build(env={}){
  const result=spawnSync(process.execPath,[join(fixture,'node_modules/astro/astro.js'),'build'],{cwd:fixture,encoding:'utf8',maxBuffer:10*1024*1024,env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1',...env}});
  assert.ifError(result.error);
  assert.equal(result.status,0,((result.stdout??'')+(result.stderr??'')).slice(-3000));
 }
 return {fixture,build};
}

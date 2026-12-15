import {execFileSync} from 'node:child_process';
import {statSync} from 'node:fs';

// Ambas puertas revisan el mismo intervalo, incluidas bajas y rutas con espacios.
export function reviewRange(base=process.argv[2]||process.env.OBS_BASE||'HEAD^'){
  if(/^0+$/.test(base))base='HEAD^';
  if(base!=='HEAD^'&&!/^[a-f0-9]{40}$/.test(base))throw Error('Base Git inválida');
  const changed=execFileSync('git',['diff','--name-only','--no-renames','-z',base,'HEAD','--'],{encoding:'utf8'}).split('\0').filter(Boolean);
  const exists=p=>{try{return statSync(p).isFile();}catch{return false;}};
  return {base,changed,exists};
}

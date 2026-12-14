import {createHash} from 'node:crypto';
import {readFileSync,lstatSync} from 'node:fs';

const digest=path=>createHash('sha256').update(readFileSync(path)).digest('hex');

// Sólo se reutiliza el par exacto generado y cotejado con el motor fijado.
// Un cambio de receta o plataforma no certificada vuelve a la vía original.
export function coreReady(target,commit,recipe,proof){
  if(commit!==proof.commit || proof.runtime!==[process.platform,process.arch,process.versions.node.split('.')[0]].join('-'))return false;
  try{
    return digest(recipe)===proof.recipe &&
      [target,target+'.LICENSE.txt'].every((p,i)=>lstatSync(p).isFile() && digest(p)===proof.hashes[i]);
  }catch{return false;}
}

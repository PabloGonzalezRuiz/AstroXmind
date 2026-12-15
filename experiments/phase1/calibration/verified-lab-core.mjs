// Cargar sólo después de verificar plataforma, receta, motor y licencias.
import {fileURLToPath} from 'node:url';
import {coreReady} from '../../../scripts/verified-core.mjs';
import proof from '../../../scripts/tt05-proof.json' with {type:'json'};
import {tt05CoreAsset,tt05CoreCommit} from '../../../src/lib/tt05-core-pin.mjs';

const asset=new URL('../../../public/'+tt05CoreAsset,import.meta.url);
const recipe=new URL('../../../scripts/prepare-tt05-core.mjs',import.meta.url);
if(!coreReady(fileURLToPath(asset),tt05CoreCommit,recipe,proof)){
  throw Error('Motor TT05 sin verificar. Ejecuta npm run prepare:tt05 en la plataforma certificada.');
}
export const core=await import(asset.href);

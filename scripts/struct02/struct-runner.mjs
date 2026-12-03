import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { markerClassifier, prepareDirectory, readDirectory } from './struct-markers.mjs';
const payload = JSON.parse(readFileSync(0,'utf8'));
const {content, source, catalogue, catalogImages, resources} = payload;
const sheet = content.find(s => s.title === '01.Convocatoria');
const bytes = path => resources[path] ? Buffer.from(resources[path],'base64') : undefined;
const uuid = value => {
  const b = createHash('sha256').update('AstroXmind.STRUCT02:'+value).digest().subarray(0,16);
  b[6]=(b[6]&15)|80; b[8]=(b[8]&63)|128;
  const h=b.toString('hex'); return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
};
const output=prepareDirectory(sheet,source,catalogue,bytes,(entry,path)=>{
  const resource=catalogImages[entry.archivo];
  if(!resource) throw Error('PNG inexistente');
  if(resources[path] && resources[path]!==resource) throw Error('Colisión de recursos');
  resources[path]=resource;return bytes(path);
}, entry=>entry.uuidReferenciaXMind ?? uuid(entry.clave), name=>uuid('grupo:'+name));
const recovered=readDirectory(output,markerClassifier(catalogue,output,bytes));
if(!isDeepStrictEqual(recovered,source)) throw Error('Reconstrucción no idéntica');
const updated=content.map(s=>s===sheet?output:s);
process.stdout.write(JSON.stringify({content:updated,resources,recovered}));

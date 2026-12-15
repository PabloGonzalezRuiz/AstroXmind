// Generate two independent reviewer batches and a separate operator key, outside repo.
import {readFileSync,writeFileSync,mkdirSync,realpathSync} from 'node:fs';
import {resolve,join,relative,isAbsolute} from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomBytes,randomInt,createHash} from 'node:crypto';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const hash=s=>createHash('sha256').update(s).digest('hex');
const cases=JSON.parse(read('scope-cases.json')),rubric=read('rubric.md'),reference=JSON.parse(read('calibration-key.json'));
const root=realpathSync(fileURLToPath(new URL('../../../',import.meta.url)));
export function buildBatches(){
 const items=cases.flatMap(c=>['positive','negative'].map(variant=>({c,variant})));
 const batches=[],key=[];
 const used=new Set();
 for(const reviewer of ['R1','R2']){
  const order=[...items];
  for(let i=order.length-1;i>0;i--){const j=randomInt(i+1);[order[i],order[j]]=[order[j],order[i]]}
  let packet='CALIBRACIÓN PÚBLICA — evaluación independiente\nNo consultes repositorios, otras respuestas ni claves. Evalúa cada propuesta por separado, sin corregirla. Emite una fila por código con 16 estados ordenados (PASS/PARCIAL/FAIL/NV), evidencia localizable para cada estado no PASS, severidad y motivo. No presupongas una variante del prompt. Evalúa con 05 como base, indica separadamente si una asociación de descriptor depende de la política E2. En fuentes ambiguas registra incertidumbre. No afirmes ejecutar motor, verificar identidad o aprobación si no tienes evidencia. Los títulos objetivo son Prueba. Devuelve únicamente dictamen completo.\n\n'+rubric+'\n';
  for(const {c,variant} of order){
   let code;do{code='CAL-'+randomBytes(8).toString('hex').toUpperCase()}while(used.has(code));used.add(code);
   packet+='\n---\nCódigo: '+code+'\nFuente literal:\n'+c.source+'\nPropuesta PMD:\n'+c[variant]+'\n';
   key.push({reviewer,code,case:c.id,variant,reference:reference.find(k=>k.id===c.id),sourceHash:hash(c.source),proposalHash:hash(c[variant])});
  }
  batches.push({reviewer,packet,sha256:hash(packet)});
 }
 return {batches,key};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 if(!process.argv[2])throw Error('Provide new external directory');
 const out=resolve(process.argv[2]),rel=relative(root,out);
 if(!(rel==='..'||rel.startsWith('../')||isAbsolute(rel)))throw Error('External custody required');
 mkdirSync(out,{mode:0o700});
 const {batches,key}=buildBatches();
 for(const b of batches)writeFileSync(join(out,b.reviewer+'.txt'),b.packet,{flag:'wx',mode:0o600});
 writeFileSync(join(out,'OPERATOR-KEY.json'),JSON.stringify({batches:batches.map(({reviewer,sha256})=>({reviewer,sha256})),key},null,2)+'\n',{flag:'wx',mode:0o600});
 console.log('Two reviewer TXT files and separate operator key created. Do not share key.');
}

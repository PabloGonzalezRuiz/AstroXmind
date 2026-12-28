import fs from 'node:fs';
import { readNativeXMind } from './src/adapters/xmind/native-reader.ts';
import { readNativeEnvelope } from './src/adapters/xmind/native-envelope.ts';
import { projectNativeMatrices } from './src/adapters/xmind/native-matrix.ts';
for(const p of process.argv.slice(2)){
 const data=new Uint8Array(fs.readFileSync(p));
 const d=readNativeXMind(data);
 if(d.diagnostics.length) throw Error(JSON.stringify(d.diagnostics));
 const m=projectNativeMatrices(readNativeEnvelope(data));
 if(m.length!==18||m.some(x=>!x.valid||x.diagnostics.length||x.rows.some(r=>r.slots.some(s=>s.status!=='resolved'))))throw Error(JSON.stringify(m.map(x=>[x.root.title,x.valid,x.diagnostics])));
 console.log(JSON.stringify({file:p,sha:d.archiveSha256,sheets:d.sheets.length,topics:d.sheets.reduce((n,s)=>n+s.topics.length,0),diagnostics:d.diagnostics,matrices:m.length,matrixRows:m.reduce((n,x)=>n+x.rows.length,0),matrixCells:m.reduce((n,x)=>n+x.rows.reduce((nr,r)=>nr+r.slots.length,0),0),matrixDiagnostics:m.flatMap(x=>x.diagnostics)}));
}

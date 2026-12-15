// Private runner: no network, no stdout containing evidence. Node 24, locked dependencies.
import {readFileSync,writeFileSync,realpathSync,statSync} from 'node:fs';
import {resolve,join,dirname,relative,isAbsolute} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {cases,assemble,hash} from '../reserve/packets.mjs';
import {inspect,evidence} from '../reserve/validate.mjs';
import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';
import {treeReadingSegments,renderTreeTableHtml} from '../../../examples/astro-component-lab/src/components/tree-table-model.ts';
import {literalMetrics} from './rubric.mjs';

const root=realpathSync(fileURLToPath(new URL('../../../',import.meta.url)));
const outside=p=>{const r=relative(root,p);return r==='..'||r.startsWith('..'+(process.platform==='win32'?'\\':'/'))||isAbsolute(r)};
function main(){
 assert.equal(process.versions.node.split('.')[0],'24','Node 24 required');
 const dir=realpathSync(process.argv[2]);
 const out=resolve(process.argv[3]);
 assert.ok(outside(dir)&&outside(realpathSync(dirname(out))),'Use private paths outside checkout');
 const receipt=JSON.parse(readFileSync(join(dir,'receipt.json'),'utf8'));
 const registry=JSON.parse(readFileSync(new URL('../reserve/requests.json',import.meta.url),'utf8'));
 assert.equal(receipt.items.length,4);
 assert.equal(new Set(receipt.items.map(i=>i.packet)).size,4);
 const results=[];
 for(const item of receipt.items){
   const entry=registry.packets.find(p=>p.file===item.packet);
   assert.ok(entry);
   const c=cases.find(x=>x.id===entry.id);
   assert.equal(item.file,entry.file.replace(/\.txt$/,'.response.txt'));
   const file=realpathSync(join(dir,item.file));
   assert.ok(outside(file)&&relative(dir,file)===item.file);
   assert.ok(statSync(file).isFile());
   const raw=readFileSync(file);
   assert.equal(createHash('sha256').update(raw).digest('hex'),item.responseSha256);
   assert.equal(raw.length,item.bytes);
   const response=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw);
   assert.equal(hash(response),item.responseSha256);
   const packet=assemble(c,entry.variant);
   assert.equal(hash(packet),item.expectedPacketSha256);
   assert.equal(c.sha256,item.sourceSha256);
   const record=evidence(item.packet,packet,response,'operator-declared GPT-6.2 High');
   const fenced=/^\s*```(?:markdown|md)\r?\n([\s\S]*?)\r?\n```\s*$/.exec(response);
   const body=fenced?.[1]??response; // original stays intact; body is diagnostic only.
   const rows=semanticLabRows(body);
   const segments=treeReadingSegments(rows);
   const roots=rows.flat().filter(c=>c.parent==='');
   const projected=segments.filter(s=>s.key!==roots[0]?.key).map(s=>s.text);
   const html=renderTreeTableHtml(rows,'private-diagnostic-');
   results.push({packet:item.packet,responseHash:record.responseHash,envelopeReceived:Boolean(fenced),originalEnvelope:'unknown',isolation:'unverified',approval:false,diagnostic:inspect(c,body),projection:literalMetrics(c.source,projected),rendered:typeof html==='string'&&html.length>0,segments,rows});
 }
 writeFileSync(out,JSON.stringify({node:process.version,approval:false,results},null,2)+'\n',{flag:'wx',mode:0o600});
 console.log('Private report written; 4 inputs processed. Inspect report locally.');
}
try{main()}catch{console.error('Private consumer run failed; inspect environment/inputs locally. No response printed.');process.exitCode=1}

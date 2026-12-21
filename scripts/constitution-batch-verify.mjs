// Replays a frozen batch without API access, cost, or writing to the wiki.
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import Ajv from 'ajv';
import {json05ToPmd} from '../src/lib/json05-to-pmd.mjs';
import {assertNoIsolatedFunctionWords} from '../src/lib/unified-json-request.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
import {mirrorArticle,assertMirrorTransition} from '../src/lib/leg-approval.mjs';
import {assertSemanticRecords} from '../src/lib/semantic-core.mjs';
import {renderLab} from '../src/lib/semantic-lab.mjs';
const dir='experiments/json05/constitution-batch-results/';
const manifest=JSON.parse(read(dir+'manifest.json','utf8'));
const digest=s=>createHash('sha256').update(s).digest('hex');
const norm=s=>s.trim().replace(/\s+/gu,' ');
const schema=JSON.parse(read('experiments/json05/documents/03-Esquema.txt','utf8').split('\n').slice(1).join('\n'));
const valid=new Ajv({strict:true}).compile(schema);
const flatten=ns=>ns.flatMap(n=>[...(n.tipo==='descriptor'?[]:[n.texto]),...flatten(n.hijos)]).join(' ');
const plan=JSON.parse(read('experiments/json05/constitution-batch-reservation.json','utf8'));
assert.equal(manifest.status,'completed');
assert.equal(manifest.promptHash,digest(read('experiments/json05/semantic-json-unified-02.txt','utf8')));
assert.equal(manifest.inputHash,plan.inputHash);
assert.equal(manifest.articles.length,68);
assert.deepEqual(manifest.articles.map(a=>a.n),plan.rows.filter(r=>['candidate','reuse'].includes(r.status)).map(r=>r.n));
let repaired=0;
for(const item of manifest.articles){
 const p=dir+'article-'+String(item.n).padStart(3,'0')+'.json';
 const {n,raw,reviewed,change}=JSON.parse(read(p,'utf8'));
 assert.equal(n,item.n);
 const previous=execFileSync('git',['show',manifest.base+':'+item.path],{encoding:'utf8'});
 const a=mirrorArticle(previous,item.path,item.document,{allowLegacy:true});
 assert(a?.legacy,'not eligible legacy article '+n);
 assert.equal(digest(a.text),item.sourceHash);
 assert.equal(renderLab(a.item.body,a.text,a.title).faithful,false,'prior table already faithful '+n);
 assert(valid(raw),'raw schema '+n);
 assert.equal(norm(flatten(raw.nodos)),norm(a.text),'raw literal mismatch '+n);
 if(reviewed){assert(change&&valid(reviewed),'review schema '+n);repaired++;}
 const value=reviewed??raw;
 assertNoIsolatedFunctionWords(value);
 const objective='=== 07 · Objetivo ===\n'+a.title+'\n\n'+a.text+'\n';
 const pmd=json05ToPmd(value,objective).pmd.trim();
 assert.equal(digest(pmd),item.bodyHash);
 assert.equal(pmd,json05ToPmd(value,objective).pmd.trim());
 const checks=await inspectProposal(a.text,pmd,{title:a.title,document:item.document,path:item.path});
 assert(['faithful','structure','numbering','header'].every(k=>checks[k]),'render gate '+n+' '+JSON.stringify(checks));
 if(process.argv.includes('--integration')){
  const next=read(item.path,'utf8');
  await assertSemanticRecords(next,previous);
  await assertMirrorTransition(next,previous,item.path,item.document);
  const b=mirrorArticle(next,item.path,item.document);
  assert.equal(b.state,'draft');assert.equal(b.item.body,pmd);assert.equal(b.legal,a.legal);
  assert.equal(b.item.record.provenance.originalJsonHash,digest(JSON.stringify(raw)));
  assert.equal(b.item.record.provenance.reviewedJsonHash,digest(JSON.stringify(value)));
  assert.equal(b.item.record.approval,null);
 }
 console.log('PASS artículo '+n+(change?' · ajuste revisado':''));
}
assert.equal(repaired,11);
console.log('68/68 archived JSONs and PMDs verified; 11 documented structure adjustments; no network, no cost.');

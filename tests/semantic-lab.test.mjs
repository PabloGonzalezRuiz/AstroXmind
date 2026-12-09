import test from 'node:test';
import assert from 'node:assert/strict';
import {renderLab} from '../src/lib/semantic-lab.mjs';
test('SEM-LAB-01 actual TreeTable distinguishes original/editorial numbering and literal',()=>{
 const source='1. El Rey es el Jefe del Estado, símbolo de su unidad y permanencia.';
 const pmd='- 1\\. El Rey [numberingOrigin=original; numbering=none]\n  - es el [numbering=none]\n    - Jefe del Estado, [numbering=none]\n    - símbolo de su [numbering=none]\n      - unidad y [numbering=arabic; numberingOrigin=editorial]\n      - permanencia. [numbering=arabic; numberingOrigin=editorial]';
 const r=renderLab(pmd,source);
 assert.ok(r.faithful);assert.match(r.html,/data-tree-number-origin="original"/);assert.match(r.html,/data-tree-number-origin="editorial"/);
 assert.equal(renderLab(pmd,source+' Otro texto.').faithful,false);
});

import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
test('SEM-BATCH-REVIEW-01 distinguishes checks and rejects altered or executable proposals',async()=>{
 const source='1. El Rey es el Jefe del Estado.';
 const pmd='- 1\\. El Rey es el Jefe del Estado. [numberingOrigin=original; numbering=none]';
 const provenance={commit:'a'.repeat(40),path:'fixture.md'};
 const result=await inspectProposal(source,pmd,provenance);
 assert.equal(result.structure,true);assert.equal(result.faithful,true);assert.equal(result.numbering,true);assert.equal(result.review,'draft');assert.equal(result.engines.generator.version,null);assert.equal(result.sourceHash.length,64);
 assert.equal((await inspectProposal(source,pmd.replace('Rey','Reina'),provenance)).faithful,false);
 assert.equal((await inspectProposal(source,pmd.replace('numberingOrigin=original; ',''),provenance)).numbering,false);
 assert.equal((await inspectProposal(source,'- <script>',provenance)).structure,false);
});

import {readFileSync} from 'node:fs';
test('SEM-BATCH-REVIEW-02 complete generative Art70 proposal',async()=>{
 const f=JSON.parse(readFileSync(new URL('./fixtures/semantic-art70-proposal.json',import.meta.url),'utf8'));
 const sourceFile=readFileSync(new URL('../'+f.provenance.path,import.meta.url),'utf8');
 assert.ok(sourceFile.includes(f.source));
 const r=await inspectProposal(f.source,f.proposal,f.provenance);
 assert.equal(r.structure,true);assert.equal(r.faithful,true);assert.equal(r.numbering,true);
 assert.equal(r.sourceHash.length,64);assert.equal(r.bodyHash.length,64);
 assert.equal((await inspectProposal(f.source,f.proposal.replace('b\\)','z\\)'),f.provenance)).numbering,false);
});

test('SEM-HEADER-01 requires a unique unreadable sibling header without changing literal',async()=>{
 const f=JSON.parse(readFileSync(new URL('./fixtures/semantic-art70-proposal.json',import.meta.url),'utf8'));
 const r=await inspectProposal(f.source,f.proposal,f.provenance);
 assert.equal(r.header,true);assert.equal(r.faithful,true);
 assert.equal((await inspectProposal(f.source,f.proposal.split('\n').slice(1).join('\n'),f.provenance)).header,false);
 assert.equal((await inspectProposal(f.source,f.proposal.replace('Artículo 70','Artículo 71'),f.provenance)).header,false);
 assert.equal((await inspectProposal(f.source,f.proposal.replace('readable=false','readable=true'),f.provenance)).header,false);
 assert.equal((await inspectProposal(f.source,f.proposal.split('\n').map((l,i)=>i?'  '+l:l).join('\n'),f.provenance)).header,false);
});

import {reviewSources} from '../scripts/semantic-review-sources.mjs';
test('SEM-REVIEW-CATALOG-01 lists only published raw constitutional articles',async()=>{
 const entries=await reviewSources(process.cwd());
 const a=entries.find(x=>x.provenance.title==='Artículo 70');
 const b=entries.find(x=>x.provenance.title==='Artículo 71');
 assert.ok(a&&b);assert.notEqual(a.source,b.source);assert.notEqual(a.provenance.sourceHash,b.provenance.sourceHash);
 assert.equal(entries.some(x=>x.provenance.title==='Artículo 69'),false);
 assert.equal(entries.some(x=>x.provenance.title==='Artículo 56'),false);
 assert.equal(new Set(entries.map(x=>x.provenance.document)).size,entries.length);
});

import {literalReviewSource} from '../scripts/semantic-review-sources.mjs';
test('LEG-HEADER-01C excludes only exact leading editorial paragraph',()=>{
 const literal='1. Texto original.\n\nArtículo 70';
 assert.equal(literalReviewSource('Artículo 70\n\n'+literal,'Artículo 70'),literal);
 assert.equal(literalReviewSource('Artículo 70\r\n\r\n'+literal,'Artículo 70'),literal);
 assert.equal(literalReviewSource(literal,'Artículo 70'),literal);
 assert.equal(literalReviewSource('Artículo 71\n\n'+literal,'Artículo 70'),'Artículo 71\n\n'+literal);
});

 test('SEM-REVIEW editorial source preserves complete content and literal hash independently',async()=>{
 const entries=await reviewSources(process.cwd());
 for(const title of ['Artículo 10','Artículo 100','Artículo 169']){
 const item=entries.find(x=>x.provenance.title===title);assert.ok(item);
 assert.equal(item.displaySource,title+'\n\n'+item.source);
 assert.equal(item.provenance.sourceHash,await hashText(item.source));
 }
 });
import {hashText} from '../src/lib/semantic-core.mjs';

test('TT-WRAP-01 nested explicit breaks preserve literal and visual cell',()=>{
 const pmd='- El [numbering=none]\n  - Congreso<br />y Senado [numbering=none]\n  - conjuntamente [numbering=none]';
 const r=renderLab(pmd,'El Congreso y Senado conjuntamente');
 const plan=JSON.parse(r.html.match(/data-tree-reading-plan="([^"]+)"/)[1].replaceAll('&quot;','"'));
 assert.deepEqual(plan.map(x=>x.text),['El','Congreso y Senado','conjuntamente']);
 assert.equal(plan[1].treeParent,plan[0].key);
 assert.ok(r.faithful);assert.match(r.html,/Congreso\s*<br\s*\/?\s*>(?:\s|&nbsp;)*y/);
});

test('TT-WRAP semantic validator allows only safe break tokens',async()=>{
 const provenance={commit:'a'.repeat(40),path:'fixture.md'};
 const pmd='- Congreso<br />y Senado [numbering=none]';
 const r=await inspectProposal('Congreso y Senado',pmd,provenance);
 assert.ok(r.structure&&r.faithful);
 for(const tag of ['<script>','<br onclick="alert(1)" />','<img src=x>']) assert.equal((await inspectProposal('Congreso y Senado',pmd.replace('<br />',tag),provenance)).structure,false);
});

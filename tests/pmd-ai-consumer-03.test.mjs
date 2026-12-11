import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {parse as parseHtml} from 'node-html-parser';
import {tt05CoreCommit} from '../src/lib/tt05-core-pin.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
import {renderLab} from '../src/lib/semantic-lab.mjs';
import {readCompact,toDocument,fromCandidate} from '../experiments/pmd-ai-consumer-03/bridge.mjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const plan=(pmd,source,title)=>JSON.parse(parseHtml(renderLab(pmd,source,{profile:'compact-legislative-root-01',title}).html).querySelector('astro-xmind-tree-table').getAttribute('data-tree-reading-plan'));
const semantic=nodes=>nodes.map(({key,...rest})=>rest);
const root='- **Artículo 901 — PRUEBA** [role=heading; readable=true; numbering=none]';
const line=(depth,label,attr='numbering=none')=>'  '.repeat(depth)+'- '+label+' ['+attr+']';
test('PMD-AI-CONSUMER-03 real core roundtrip and adversarial boundary',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'ax-bridge-'));
 const run=(cmd,args)=>execFileSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:240000});
 try{
  assert.equal(tt05CoreCommit,'da322a39c85a583df1020c8d2f07d68e88767965');
  run('git',['init','-q']);run('git',['fetch','--depth=1','https://github.com/PabloGonzalezRuiz/xmind-md-ts.git',tt05CoreCommit]);run('git',['checkout','--detach','FETCH_HEAD']);
  assert.equal(run('git',['rev-parse','HEAD']).trim(),tt05CoreCommit);
  run('npm',['ci','--ignore-scripts','--no-audit','--no-fund']);run('npm',['run','build']);
  const core=await import(pathToFileURL(join(dir,'dist/src/core-api.js')).href);
  const a40=read('../src/lib/fixtures/pmd-editor-art40.json'),a13=read('../experiments/pmd-ai-consumer-02/art13-frozen.json');
  assert.equal(hash(a40.pmd),'4a9062b776bdca0bf545186aaeffe9dcbd4fb6b994a9c38096f87ff43855730a');
  assert.equal(hash(a40.source),'25968183a0c7ccd7c0ff06b643b45d8add81b2cc3c88da8b3f6fee53c56c391f');
  assert.equal(hash(a13.source),a13.sourceHash);for(const c of a13.cases)assert.equal(hash(c.pmd),c.sha);
  const deep=[root,...Array.from({length:8},(_,i)=>line(i+1,'Nivel '+(i+1))),line(8,'Otro nodo'),line(1,'Igual','numbering=none; id=ref-explicit-a'),line(1,'Igual','numbering=none; id=ref-explicit-b')].join('\n')+'\n';
  const complex=[root,line(1,'II\\.','numberingOrigin=original; numbering=none'),line(2,'**DESCRIPTOR**','role=descriptor; readable=false; numbering=none'),line(2,'Texto, <br />con pausa','numbering=none'),line(3,'uno y','numbering=arabic; numberingOrigin=editorial'),line(3,'dos','numbering=arabic; numberingOrigin=editorial'),line(3,'continuación.','numbering=none')].join('\n')+'\n';
  const cases=[['Art40','Artículo 40',a40.source,a40.pmd],...a13.cases.map(c=>['Art13-'+c.id,'Artículo 13',a13.source,c.pmd]),['deep','Artículo 901',null,deep],['complex','Artículo 901',null,complex]];
  let example;
  for(const [id,title,source,pmd] of cases){
   const context='consumer03:'+id+':rev1',nodes=readCompact(pmd,context);
   const doc=toDocument(nodes,context),parsed=core.parsePmdConvergent(doc,'maps/'+id+'.pmd.md');
   assert.ok(parsed.coverage.length>0&&parsed.coverage.every(x=>x.status!=='mismatch'));
   const saved=JSON.parse(JSON.stringify(parsed.candidate));
   assert.equal(core.validatePmdConvergentCandidate(saved).valid,true);
   const back=fromCandidate(saved,context),after=readCompact(back,context);
   assert.deepEqual(semantic(after),semantic(nodes));
   assert.deepEqual(plan(back,source??'',title),plan(pmd,source??'',title));
   assert.equal(toDocument(after,context),doc);
   if(source!==null){for(const input of [pmd,back]){const v=await inspectProposal(source,input,{title,profile:'compact-legislative-root-01'});for(const k of ['structure','header','faithful','numbering'])assert.equal(v[k],true,id+':'+k);}}
   if(id==='deep'){assert.ok(Math.max(...after.map(n=>n.level))>6);assert.ok(after.some(n=>n.id==='ref-explicit-a'));assert.ok(after.some(n=>n.id==='ref-explicit-b'));}
   console.log('PMDAICONSUMER03_ROUNDTRIP '+JSON.stringify({id,pin:tt05CoreCommit,api:core.coreApiVersion,nodes:nodes.length,depth:Math.max(...nodes.map(n=>n.level)),coverage:parsed.coverage.length,compactHash:hash(pmd),documentHash:hash(doc),backHash:hash(back),byteEqual:pmd===back,treeEqual:true,ecoEqual:true,documentEqual:true,legal:source!==null?'pass':'not-applicable'}));
   if(id==='complex')example={saved,context};
  }
  for(const [id,pmd] of [
   ['unknown-attribute',root+'\n'+line(1,'Texto','numbering=none; unsupported=x')],
   ['duplicate-id',root+'\n'+line(1,'A','numbering=none; id=ref-same')+'\n'+line(1,'B','numbering=none; id=ref-same')],
   ['extra-root',root+'\n'+line(0,'Extra')],
   ['skipped-level',root+'\n'+line(2,'Extra')],
   ['legacy-heading','- **Artículo 901** [role=heading; readable=true; numbering=none]\n- Texto [numbering=none]'],
   ['unsupported-inline',root+'\n'+line(1,'Texto **parcial**')]
  ]){assert.throws(()=>readCompact(pmd,'negative:'+id));console.log('PMDAICONSUMER03_NEGATIVE '+JSON.stringify({id,rejected:true}));}
  for(const [id,mutate] of [
   ['missing-extension',c=>{delete c.sheets[0].root.children[0].extensions}],
   ['title-mismatch',c=>{c.sheets[0].root.children[0].title='Alterado'}],
   ['extension-unknown',c=>{c.sheets[0].root.children[0].extensions.astroxmindLegislative.attributes.unknown='x'}],
   ['lost-child',c=>{c.sheets[0].root.children[0].children.pop()}],
   ['reordered-child',c=>{c.sheets[0].root.children[0].children.reverse()}]
  ]){const copy=structuredClone(example.saved);mutate(copy);assert.equal(core.validatePmdConvergentCandidate(copy).valid,false);assert.throws(()=>fromCandidate(copy,example.context));console.log('PMDAICONSUMER03_NEGATIVE '+JSON.stringify({id,rejected:true}));}
 }finally{rmSync(dir,{recursive:true,force:true});}
});

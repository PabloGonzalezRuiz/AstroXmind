// Isolated differential experiment; never writes production bundles or content.
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {tt05CoreCommit} from '../src/lib/tt05-core-pin.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
test('PMD-AI-CONSUMER-02 pinned public convergent API and compact differential',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'ax-convergent-'));
 const run=(cmd,args)=>execFileSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:240000});
 try{
  assert.equal(tt05CoreCommit,'da322a39c85a583df1020c8d2f07d68e88767965');
  run('git',['init','-q']);
  run('git',['fetch','--depth=1','https://github.com/PabloGonzalezRuiz/xmind-md-ts.git',tt05CoreCommit]);
  run('git',['checkout','--detach','FETCH_HEAD']);
  assert.equal(run('git',['rev-parse','HEAD']).trim(),tt05CoreCommit);
  run('npm',['ci','--ignore-scripts','--no-audit','--no-fund']);
  run('npm',['run','build']);
  const core=await import(pathToFileURL(join(dir,'dist/src/core-api.js')).href);
  const parse=core.parsePmdConvergent,validate=core.validatePmdConvergentCandidate;
  assert.equal(typeof parse,'function');assert.equal(typeof validate,'function');
  const docs=readFileSync(join(dir,'docs/pmd-convergent.md'),'utf8');
  // Verbatim source literal from the pinned documented example, not a reconstruction.
  const quoted=docs.match(/const source = '([^']+)';/)[1];
  const official=quoted.replaceAll('\\n','\n').replaceAll('\\"','"');
  assert.equal(official,'---\npmd_version: "1.0.0"\n---\n# Root\n');
  const fixture='---\npmd_version: "1.0.0"\nid: doc-test\n---\n:::pmd\nid: root\nstructure:\n  type: tree_table\n  rows:\n    - cells: [a, b]\n:::\n# Root\n:::pmd\nid: a\n:::\n## A\n:::pmd\nid: b\n:::\n## B\n';
  const results=[];
  for(const [id,source] of [['official-example',official],['synthetic-table',fixture]]){
   const {candidate,coverage}=parse(source,'maps/'+id+'.pmd.md');
   assert.equal(candidate.pmdSource.text,source);
   assert.equal(candidate.pmdSource.sha256,hash(source));
   assert.ok(coverage.length>0&&coverage.every(x=>x.status!=='mismatch'));
   const validation=validate(JSON.parse(JSON.stringify(candidate)));
   assert.equal(validation.valid,true,JSON.stringify(validation));
   results.push({id,sourceHash:hash(source),candidateHash:hash(JSON.stringify(candidate)),coverage:coverage.reduce((a,x)=>(a[x.status]=(a[x.status]||0)+1,a),{}),root:candidate.sheets[0].root.title,children:candidate.sheets[0].root.children.map(x=>({id:x.id,title:x.title})),structure:candidate.sheets[0].root.structure,validation});
   if(id==='synthetic-table'){
    for(const [mutation,mutate,code] of [
     ['digest',c=>{c.pmdSource.sha256='0'.repeat(64)},'PMD_CANDIDATE_SOURCE_DIGEST'],
     ['duplicate-id',c=>{c.sheets[0].root.children[1].id=c.sheets[0].root.children[0].id},'PMD_CANDIDATE_ID'],
     ['coverage',c=>{c.sheets[0].root.structure.rows=[['a']]},'PMD_CANDIDATE_TREE_TABLE'],
     ['semantic-drift',c=>{c.sheets[0].root.children[0].title='Changed'},'PMD_CANDIDATE_SOURCE_MISMATCH']
    ]){
     const copy=structuredClone(candidate);mutate(copy);const v=validate(copy);
     assert.equal(v.valid,false,mutation);assert.ok(v.diagnostics.some(x=>x.code===code),JSON.stringify(v));
     console.log('PMDAICONSUMER02_MUTATION '+JSON.stringify({mutation,expected:code,diagnostics:v.diagnostics}));
    }
   }
  }
  console.log('PMDAICONSUMER02_DOCUMENT '+JSON.stringify({pin:tt05CoreCommit,apiVersion:core.coreApiVersion,results}));
  const art40=read('../src/lib/fixtures/pmd-editor-art40.json'),art13=read('../experiments/pmd-ai-consumer-02/art13-frozen.json');
  assert.equal(hash(art40.pmd),'4a9062b776bdca0bf545186aaeffe9dcbd4fb6b994a9c38096f87ff43855730a');
  assert.equal(hash(art40.source),'25968183a0c7ccd7c0ff06b643b45d8add81b2cc3c88da8b3f6fee53c56c391f');
  assert.equal(hash(art13.source),art13.sourceHash);
  for(const c of art13.cases)assert.equal(hash(c.pmd),c.sha);
  for(const [id,title,source,pmd] of [['Art40','Artículo 40',art40.source,art40.pmd],...art13.cases.map(c=>['Art13-'+c.id,'Artículo 13',art13.source,c.pmd])]){
   const review=await inspectProposal(source,pmd,{title,profile:'compact-legislative-root-01'});
   for(const k of ['structure','header','faithful','numbering'])assert.equal(review[k],true,id+':'+k);
   // Direct input and a deliberately insufficient envelope; not an adapter.
   for(const [variant,input] of [['raw',pmd],['frontmatter-only','---\npmd_version: "1.0.0"\n---\n'+pmd]]){
    let result;
    try{const parsed=parse(input,'maps/'+id+'.pmd.md');result={accepted:true,validation:validate(parsed.candidate),root:parsed.candidate.sheets[0].root,coverage:parsed.coverage.length};}
    catch(e){result={accepted:false,name:e.name,code:e.code,line:e.line,message:e.message};}
    console.log('PMDAICONSUMER02_COMPACT '+JSON.stringify({id,variant,inputHash:hash(input),sourceHash:hash(source),compactHash:hash(pmd),review,result}));
    assert.equal(result.accepted,false,'grammar boundary changed: investigate instead of assuming equivalence');
    assert.equal(result.code,variant==='raw'?'PMD_FRONTMATTER':'PMD_CONTENT_ROOT');
   }
  }
 }finally{rmSync(dir,{recursive:true,force:true});}
});

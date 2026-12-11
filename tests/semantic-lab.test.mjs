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

import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {loadNavigationEntries} from '../scripts/navigation-content.mjs';
const canonicalRoot='src/content/docs/fuentes/legislacion/000_constitucion-1978/';
function canonicalPath(path){const stem=path.replace(/\.mdx?$/,'');const paths=['.md','.mdx'].map(ext=>stem+ext).filter(p=>existsSync(p));assert.equal(paths.length,1);return paths[0];}
async function canonicalItem(title){const n=title.split(' ').at(-1).padStart(3,'0');const files=readdirSync(canonicalRoot).filter(p=>p.endsWith('-articulo-'+n+'.md')||p.endsWith('-articulo-'+n+'.mdx'));assert.equal(files.length,1);const path=canonicalRoot+files[0],text=readFileSync(path,'utf8');const displaySource=text.split('## Texto legal consolidado (BOE)')[1].split('## Elaboración de estudio')[0].trim();const source=literalReviewSource(displaySource,title);const entry=loadNavigationEntries(process.cwd()).find(e=>'src/content/docs/'+e.source===path);assert.ok(entry);return {source,displaySource,provenance:{title,path,document:entry.navigation.id,sourceHash:await hashText(source)}};}

test('SEM-BATCH-REVIEW-02 complete generative Art70 proposal',async()=>{
 const f=JSON.parse(readFileSync(new URL('./fixtures/semantic-art70-proposal.json',import.meta.url),'utf8'));
 const sourceFile=readFileSync(canonicalPath(f.provenance.path),'utf8');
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
 const a=await canonicalItem('Artículo 70');
 const b=await canonicalItem('Artículo 71');
 for(const item of [a,b])assert.equal(entries.some(e=>e.provenance.document===item.provenance.document),item.provenance.path.endsWith('.md'));
 for(const item of entries){assert.match(item.provenance.path,/\.md$/);assert.match(readFileSync(item.provenance.path,'utf8'),/\*\*Sin elaboración detectada\.\*\*/);}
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
 const item=await canonicalItem(title);assert.ok(item);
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

 test('SEM-WRAP-01 article 76 actual validator',async()=>{
 const entries=await reviewSources(process.cwd());
 const item=await canonicalItem('Artículo 76');assert.ok(item);
 const proposal="- **Artículo 76** [role=heading; readable=true; numbering=none]\n  - **COMISIONES DE INVESTIGACIÓN** [role=descriptor; readable=false; numbering=none]\n- 1\\. [numberingOrigin=original; numbering=none]\n  - **NOMBRAMIENTO DE<br />COMISIONES DE INVESTIGACIÓN** [role=descriptor; readable=false; numbering=none]\n  - El [numbering=none]\n    - Congreso y [numbering=arabic; numberingOrigin=editorial]\n    - el Senado, y, [numbering=arabic; numberingOrigin=editorial]\n    - en su caso, ambas Cámaras conjuntamente, [numbering=arabic; numberingOrigin=editorial]\n  - podrán nombrar Comisiones de investigación<br />sobre cualquier asunto de interés público. [numbering=none]\n  - **CONCLUSIONES** [role=descriptor; readable=false; numbering=none]\n  - Sus conclusiones [numbering=none]\n    - no serán vinculantes para los Tribunales, ni [numbering=arabic; numberingOrigin=editorial]\n    - afectarán a las resoluciones judiciales, [numbering=arabic; numberingOrigin=editorial]\n  - **COMUNICACIÓN<br />AL MINISTERIO FISCAL** [role=descriptor; readable=false; numbering=none]\n  - sin perjuicio de que el resultado de la investigación<br />sea comunicado al Ministerio Fiscal<br />para el ejercicio, cuando proceda,<br />de las acciones oportunas. [numbering=none]\n- 2\\. [numberingOrigin=original; numbering=none]\n  - **OBLIGACIÓN DE<br />COMPARECER** [role=descriptor; readable=false; numbering=none]\n  - Será obligatorio comparecer<br />a requerimiento de las Cámaras. [numbering=none]\n  - **SANCIONES POR<br />INCUMPLIMIENTO** [role=descriptor; readable=false; numbering=none]\n  - La ley regulará las sanciones<br />que puedan imponerse por incumplimiento<br />de esta obligación. [numbering=none]";
 const result=await inspectProposal(item.source,proposal,item.provenance);
 for(const key of ['structure','faithful','numbering','header']) assert.equal(result[key],true,key);
 const html=renderLab(proposal,item.source).html;
 const plan=JSON.parse(html.match(/data-tree-reading-plan="([^"]+)"/)[1].replaceAll('&quot;','"'));
 for(const [number,first,last] of [['1.','El','sin perjuicio'],['2.','Será obligatorio','La ley regulará']]) {
  const parent=plan.find(x=>x.text===number);assert.ok(parent);assert.equal(parent.originalEnumeration,true);
  for(const prefix of [first,last]) assert.equal(plan.find(x=>x.text.startsWith(prefix)).treeParent,parent.key);
  const tag=html.match(new RegExp('<td(?=[^>]*data-tree-number-for="'+parent.key+'")(?=[^>]*data-tree-number-origin="original")[^>]*>'))?.[0];assert.ok(tag);assert.match(tag,new RegExp('rowspan="'+(number==='1.'?10:4)+'"'));assert.match(tag,/tree-number-cell/);assert.doesNotMatch(tag,/original-prefix-ambiguous/);
 }
 assert.equal(plan[0].text,'Artículo 76');assert.ok(!plan.some(x=>x.text==='COMISIONES DE INVESTIGACIÓN'));
 assert.equal((await inspectProposal(item.source,proposal.replace('Congreso y','Congreso o'),item.provenance)).faithful,false);
 assert.equal((await inspectProposal(item.source,proposal.replace('  - **COMISIONES DE INVESTIGACIÓN**','- **COMISIONES DE INVESTIGACIÓN**'),item.provenance)).header,false);
 const conclusion=plan.find(x=>x.text==='Sus conclusiones');assert.ok(conclusion);
 assert.match(html,new RegExp('<td(?=[^>]*data-tree-key="'+conclusion.key+'")(?=[^>]*style="text-align:right;vertical-align:top(?:;[^"]*)?")[^>]*>'));
 assert.match(html,/data-tree-role="descriptor" data-tree-readable="false"/);
 assert.match(html,/data-tree-number-origin="editorial"/);assert.match(html,/tree-capitalize/);
 assert.ok(!plan.some(x=>x.text.includes('NOMBRAMIENTO')));
 assert.match(html,/COMUNICACIÓN\s*<br\s*\/?\s*>/);
 });

 test('SEM-SEGMENT-01 article 76 four sibling reading units preserve literal and BR',async()=>{
 const item=await canonicalItem('Artículo 76');assert.ok(item);
 const proposal="- **Artículo 76** [role=heading; readable=true; numbering=none]\n  - **COMISIONES DE INVESTIGACIÓN** [role=descriptor; readable=false; numbering=none]\n- 1\\. [numberingOrigin=original; numbering=none]\n  - **NOMBRAMIENTO DE<br />COMISIONES DE INVESTIGACIÓN** [role=descriptor; readable=false; numbering=none]\n  - El [numbering=none]\n    - Congreso y [numbering=arabic; numberingOrigin=editorial]\n    - el Senado, y, [numbering=arabic; numberingOrigin=editorial]\n    - en su caso, ambas Cámaras conjuntamente, [numbering=arabic; numberingOrigin=editorial]\n  - podrán nombrar Comisiones de investigación<br />sobre cualquier asunto de interés público. [numbering=none]\n  - **CONCLUSIONES** [role=descriptor; readable=false; numbering=none]\n  - Sus conclusiones [numbering=none]\n    - no serán vinculantes para los Tribunales, ni [numbering=arabic; numberingOrigin=editorial]\n    - afectarán a las resoluciones judiciales, [numbering=arabic; numberingOrigin=editorial]\n  - **COMUNICACIÓN<br />AL MINISTERIO FISCAL** [role=descriptor; readable=false; numbering=none]\n  - sin perjuicio de que el resultado de la investigación<br />sea comunicado al Ministerio Fiscal [numbering=none]\n  - para el ejercicio, [numbering=none]\n  - cuando proceda, [numbering=none]\n  - de las acciones oportunas. [numbering=none]\n- 2\\. [numberingOrigin=original; numbering=none]\n  - **OBLIGACIÓN DE<br />COMPARECER** [role=descriptor; readable=false; numbering=none]\n  - Será obligatorio comparecer<br />a requerimiento de las Cámaras. [numbering=none]\n  - **SANCIONES POR<br />INCUMPLIMIENTO** [role=descriptor; readable=false; numbering=none]\n  - La ley regulará las sanciones<br />que puedan imponerse por incumplimiento<br />de esta obligación. [numbering=none]";
 const result=await inspectProposal(item.source,proposal,item.provenance);
 for(const key of ['structure','faithful','numbering','header']) assert.equal(result[key],true,key);
 const html=renderLab(proposal,item.source).html;
 const plan=JSON.parse(html.match(/data-tree-reading-plan="([^"]+)"/)[1].replaceAll('&quot;','"'));
 const start=plan.findIndex(x=>x.text.startsWith('sin perjuicio'));
 const units=plan.slice(start,start+4);
 assert.deepEqual(units.map(x=>x.text),['sin perjuicio de que el resultado de la investigación sea comunicado al Ministerio Fiscal','para el ejercicio,','cuando proceda,','de las acciones oportunas.']);
 assert.equal(new Set(units.map(x=>x.key)).size,4);
 assert.ok(units.every(x=>x.treeParent===units[0].treeParent));
 assert.match(html,/investigación\s*<br\s*\/?\s*>/);
 assert.equal((await inspectProposal(item.source,proposal.replace('cuando proceda,','cuando proceda'),item.provenance)).faithful,false);
 });

 test('TT-BORDER-01 separate original and editorial counters have complete perimeter',()=>{
 const html=renderLab('- 1\\. [numberingOrigin=original; numbering=none]\\n  - El [numbering=none]\\n    - Congreso [numbering=arabic; numberingOrigin=editorial]\\n    - Senado [numbering=arabic; numberingOrigin=editorial]'.replaceAll('\\n','\n'),'1. El Congreso Senado').html;
 assert.match(html,/style="border:2px solid #000" class="tree-number-cell/);
 assert.match(html,/border-top:2px solid #000/);
 assert.match(html,/border-bottom:2px solid #000/);
 assert.match(html,/border-left:2px solid #000/);
 assert.match(html,/border-right:2px solid #000/);
 });

 test('TT-BORDER-02 complete table perimeter includes heading',()=>{
 const html=renderLab('- **Artículo 76** [role=heading; readable=true; numbering=none]','').html;
 assert.match(html,/<table class="xmind-tree-table" style="border:2px solid #000">/);
 });

 test('TT-BORDER-03 heading row has explicit bottom perimeter',()=>{
 const html=renderLab('- **Artículo 76** [role=heading; readable=true; numbering=none]\n  - **COMISIONES** [role=descriptor; readable=false; numbering=none]\n- Texto [numbering=none]','Texto').html;
 const row=html.match(/<tbody><tr>(.*?)<\/tr>/s)[1];
 const tags=row.match(/<td\b[^>]*>/g);assert.equal(tags.length,2);
 for(const tag of tags){assert.match(tag,/border-top:2px solid #000/);assert.match(tag,/border-bottom:2px solid #000/);}
 assert.match(tags[0],/border-left:2px solid #000/);assert.match(tags[1],/border-right:2px solid #000/);
 });

 test('TT-GRAY-01 structural palette targets heading descriptor and original counters only',async()=>{
 const {readFile}=await import('node:fs/promises');
 const css=await readFile('examples/astro-component-lab/src/components/tree-table.css','utf8');
 const rule=css.slice(css.indexOf('/* TT-GRAY-01:'));
 assert.match(rule,/--ax-tree-structural-gray: #536274/);
 assert.match(rule,/td:is\(\[data-tree-role="heading"\],\[data-tree-role="descriptor"\],\.tree-number-cell\[data-tree-number-origin="original"\]\)/);
 assert.match(rule,/background:var\(--ax-tree-structural-gray\); color:#fff/);
 assert.doesNotMatch(rule,/number-origin="editorial"/);
 assert.match(rule,/data-ax-tree-appearance="contrast"/);
 assert.match(rule,/data-ax-tree-appearance="color"/);
 });

import {buildSemanticPrompt} from '../src/lib/semantic-prompt.mjs';
test('SEM-PROMPT-03 independent request excludes training example and switches target',async()=>{
 const rules=readFileSync(new URL('../docs/semantic-prompt.md',import.meta.url),'utf8');
 const items=await reviewSources(process.cwd());
 for(const title of ['Artículo 70','Artículo 76']){
 const item=await canonicalItem(title);assert.ok(item);
 const prompt=buildSemanticPrompt(rules,item);assert.ok(prompt.startsWith(rules));
 assert.ok(prompt.endsWith(item.source));assert.ok(prompt.includes(JSON.stringify(item.provenance)));
 assert.ok(prompt.includes('Primera fila exacta: - **'+title+'**'));
 assert.ok(!prompt.includes('## Ejemplo aceptado: artículo 76'));
 }
 const training=readFileSync(new URL('../docs/semantic-training/articulo-076.md',import.meta.url),'utf8');
 const pmd=training.split('PMD de referencia:\n```markdown\n')[1].split('\n```')[0];
 const item=await canonicalItem('Artículo 76');
 const result=await inspectProposal(item.source,pmd,item.provenance);
 for(const key of ['structure','faithful','numbering','header'])assert.equal(result[key],true,key);
});

 
// DIFF-01 temporary branch-only laboratory; no generation, no publication.
test('DIFF-01 PMD-AI v1.1.6 actual consumer observations',async()=>{
 const {execFileSync}=await import('node:child_process');
 const {createHash}=await import('node:crypto');
 const {micromark}=await import('micromark');
 const {gfm,gfmHtml}=await import('micromark-extension-gfm');
 const {parse}=await import('node-html-parser');
 const {treeBreakMarkdown}=await import('../src/lib/tree-break-markdown.mjs');
 const model=await import('../examples/astro-component-lab/src/components/tree-table-model.ts');
 const {tt05CoreCommit}=await import('../src/lib/tt05-core-pin.mjs');
 const base='5db056ed0fc14b9454604d017d798a3373f0a78f';
 execFileSync('git',['merge-base','--is-ancestor',base,'HEAD']);
 assert.equal(tt05CoreCommit,'da322a39c85a583df1020c8d2f07d68e88767965');
 const blobs={'src/lib/tt05-core-pin.mjs':'d1b79a8a599dfcd0cf9e9fe5ebd4e78486ded32f','src/lib/semantic-lab.mjs':'875942eff1ee9702a22d00c291955a6a14676548','src/lib/semantic-batch-review.mjs':'df6e67802a4c56908d7f676b9fe2c98252ca9a29','src/lib/tree-break-markdown.mjs':'9b3e6b9b582accc8c84698f6bdf22c5e3d192058','examples/astro-component-lab/src/components/tree-table-model.ts':'f15e8c39b7e0dc2e067eec59b5ff5e231ec926a4','package.json':'07d411731b2ff64ac1d0feed265ff4a3f19d7b69'};
 for(const [p,sha] of Object.entries(blobs))assert.equal(execFileSync('git',['hash-object',p],{encoding:'utf8'}).trim(),sha,p);
 const title='Artículo 901', header='- **Artículo 901** [role=heading; readable=true; numbering=none]\n  - **PRUEBA** [role=descriptor; readable=false; numbering=none]\n';
 const O=' [numberingOrigin=original; numbering=none]', E=' [numbering=arabic; numberingOrigin=editorial]';
 const cases=[
 ['linear','La comisión resuelve.','- La comisión resuelve.'],
 ['break','La comisión resuelve.','- La comisión<br />resuelve.'],
 ['original','1. Texto.\n2. Fin.','- 1\\.'+O+'\n  - Texto.\n- 2\\.'+O+'\n  - Fin.'],
 ['editorial','Solicitará: informe; certificado.','- Solicitará:\n  - informe;'+E+'\n  - certificado.'+E],
 ['nested','1. Texto:\na) Uno.\nb) Dos.','- 1\\.'+O+'\n  - Texto:\n  - a\\)'+O+'\n    - Uno.\n  - b\\)'+O+'\n    - Dos.'],
 ['roman','II. Texto.','- II\\.'+O+'\n  - Texto.'],
 ['brackets','Texto [anexo IV].','- Texto [anexo IV].'],
 ['entity','Texto &amp; final.','- Texto &amp; final.'],
 ['inheritance','Uno Dos','- Uno'+E+'\n  - Dos'],
 ['mixed-fold','Texto: Uno Dos Fin','- Texto:\n  - Uno'+E+'\n  - Dos [numbering=none]\n  - Fin'+E]];
 const hash=s=>createHash('sha256').update(s).digest('hex');
 const normalize=s=>s.replace(/\s+/gu,' ').trim();
 console.log('DIFF117_META '+JSON.stringify({base,head:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),pin:tt05CoreCommit,blobs,node:process.version}));
 for(const [id,source,body] of cases){
  const pmd=header+body,input={document:'Synthetic.'+id,title,source};
  let observed;
  try{
   const slot=micromark(treeBreakMarkdown(pmd),{extensions:[gfm()],htmlExtensions:[gfmHtml()]});
   const rows=model.buildTreeTableRows(slot,{numbering:'siblings',profile:'study',collapsible:'true',numberingLayout:'separate'});
   const cells=rows.flat().sort((a,b)=>Number(a.key)-Number(b.key));
   const heading=cells.find(c=>c.role==='heading'&&c.parent==='');
   const plan=model.treeReadingSegments(rows);
   const rendered=model.renderTreeTableHtml(rows,'diff-');
   const planAttr=parse(rendered).querySelector('astro-xmind-tree-table')?.getAttribute('data-tree-reading-plan');
   const review=await inspectProposal(source,pmd,{title});
   const classic=model.buildTreeTableRows(slot,{numbering:'siblings',profile:'classic',collapsible:'true',numberingLayout:'inline'});
   const classicPlan=model.treeReadingSegments(classic);
   const classicCells=classic.flat().sort((a,b)=>Number(a.key)-Number(b.key));
   observed={classicPlan,classicCells:classicCells.map(c=>({key:c.key,parent:c.parent,level:c.level,foldMode:c.foldMode,hiddenCount:c.hiddenCount,number:c.numberLabel??null})),literal:normalize(plan.filter(s=>s.key!==heading?.key).map(s=>s.text).join(' ')),plan,embeddedPlan:JSON.parse(planAttr),labFaithful:renderLab(pmd,source).faithful,review:{structure:review.structure,header:review.header,numbering:review.numbering,faithful:review.faithful},cells:cells.map(c=>({key:c.key,parent:c.parent,level:c.level,role:c.role,readable:c.readable,number:c.numberLabel??null,origin:c.numberingOrigin,enumerated:c.enumerated,collapsible:c.collapsible,hiddenCount:c.hiddenCount,folded:c.folded,diagnostic:c.enumerationDiagnostic??null,breaks:(c.labelHtml.match(/<br\s*\/?\s*>/gi)||[]).length})),htmlHash:hash(rendered)};
  }catch(e){observed={error:String(e)};}
  console.log('DIFF117_CASE '+JSON.stringify({id,inputHash:hash(JSON.stringify(input)),pmdHash:hash(pmd),observed}));
 }
 for(const meta of ['numbering=none;',';numbering=none','numbering=none;;readable=true']){
  let error=null;try{renderLab(header+'- La comisión resuelve. ['+meta+']','La comisión resuelve.');}catch(e){error=String(e);}
  console.log('DIFF117_D01 '+JSON.stringify({meta,error}));
 }
});


test('DIFF-01 D02/D04 original Roman marker only, exact reading and review',async()=>{
 const title='Artículo 901', header='- **Artículo 901** [role=heading; readable=true; numbering=none]\n  - **PRUEBA** [role=descriptor; readable=false; numbering=none]\n';
 for(const marker of ['II.','iv)','XII.','IX)']){
  const source=marker+' Texto.';
  const pmd=header+'- '+marker.slice(0,-1)+'\\'+marker.at(-1)+' [numberingOrigin=original; numbering=none]\n  - Texto.';
  const r=renderLab(pmd,source), reviewed=await inspectProposal(source,pmd,{title});
  const {parse}=await import('node-html-parser');
  const plan=JSON.parse(parse(r.html).querySelector('astro-xmind-tree-table').getAttribute('data-tree-reading-plan'));
  const segment=plan.find(x=>x.text===marker);
  assert.ok(r.faithful);assert.equal(reviewed.numbering,true);assert.ok(segment?.originalEnumeration);assert.ok(plan.find(x=>x.text==='Texto.')?.treeParent===segment.key);
  assert.doesNotMatch(r.html,/original-prefix-ambiguous/);
  assert.equal((await inspectProposal('III. Texto.',pmd,{title})).numbering,false);
  console.log('DIFF117_FIX_ROMAN '+JSON.stringify({marker,faithful:r.faithful,reviewNumbering:reviewed.numbering,originalEnumeration:segment.originalEnumeration}));
 }
});

test('DIFF-01 D03 escaped entity references preserve literal in actual consumer',()=>{
 const header='- **Artículo 901** [role=heading; readable=true; numbering=none]\n  - **PRUEBA** [role=descriptor; readable=false; numbering=none]\n';
 for(const entity of ['&amp;','&#65;','&#x41;']){
  const source='Texto '+entity+' final.';
  const unescaped=renderLab(header+'- '+source,source).faithful;
  const escaped=renderLab(header+'- Texto \\'+entity+' final.',source).faithful;
  console.log('DIFF117_FIX_ENTITY '+JSON.stringify({entity,unescaped,escaped}));
  assert.equal(unescaped,false);
  assert.equal(escaped,true);
 }
});

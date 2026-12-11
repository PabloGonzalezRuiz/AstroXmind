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
 }
});

test('TT-ALIGN-01 actual HTML preserves numbered parents, leaves, root and Eco',async()=>{
 const {parse}=await import('node-html-parser');
 const {micromark}=await import('micromark');
 const {gfm,gfmHtml}=await import('micromark-extension-gfm');
 const {treeBreakMarkdown}=await import('../src/lib/tree-break-markdown.mjs');
 const {buildTreeTableRows,renderTreeTableHtml}=await import('../examples/astro-component-lab/src/components/tree-table-model.ts');
 const pmd='- **Artículo 901 — PRUEBA** [role=heading; readable=true; numbering=none]\n  - 1\\. [numberingOrigin=original; numbering=none]\n    - El órgano [numbering=none]\n      - aprobará los<br />acuerdos, [numbering=arabic; numberingOrigin=editorial]\n        - escritos y [numbering=arabic; numberingOrigin=editorial]\n        - firmados. [numbering=arabic; numberingOrigin=editorial]\n      - informará. [numbering=arabic; numberingOrigin=editorial]';
 const html=micromark(treeBreakMarkdown(pmd),{extensions:[gfm()],htmlExtensions:[gfmHtml()]});
 for(const profile of ['study','classic']){
  const rows=buildTreeTableRows(html,{numbering:'siblings',profile,collapsible:'true',numberingLayout:'separate'});
  const dom=parse(renderTreeTableHtml(rows));
  const table=dom.querySelector('astro-xmind-tree-table');
  const plan=JSON.parse(table.getAttribute('data-tree-reading-plan'));
  const cell=text=>dom.querySelector('[data-tree-key="'+plan.find(p=>p.text===text).key+'"]');
  for(const t of ['El órgano','aprobará los acuerdos,'])assert.match(cell(t).getAttribute('style'),/text-align:right;vertical-align:top/);
  for(const t of ['escritos y','firmados.','informará.'])assert.match(cell(t).getAttribute('style'),/text-align:left;vertical-align:top/);
  assert.equal(cell('1.').getAttribute('style')?.includes('text-align:right'),false);
  assert.equal(cell('Artículo 901 — PRUEBA').getAttribute('data-tree-header'),'true');
  assert.equal(cell('Artículo 901 — PRUEBA').getAttribute('style')?.includes('text-align:right'),false);
  assert.equal(plan.slice(1).map(s=>s.text).join(' '),'1. El órgano aprobará los acuerdos, escritos y firmados. informará.');
  assert.equal(dom.querySelectorAll('[data-tree-number-origin="editorial"]').length,4);
  console.log('TTALIGN01 '+JSON.stringify({profile,parent:cell('aprobará los acuerdos,').getAttribute('style'),terminal:cell('firmados.').getAttribute('style'),plan}));
 }
});


test('TT-ROOT-01B real TreeTable and Eco plan, opt-in and legacy',async()=>{
 const {parse}=await import('node-html-parser');
 const title='Artículo 901',source='1. El órgano resolverá.\n2. El plazo será de un mes.';
 const pmd='- **Artículo 901 — PROCEDIMIENTO** [role=heading; readable=true; numbering=none]\n  - 1\\. [numberingOrigin=original; numbering=none]\n    - El órgano<br />resolverá. [numbering=none]\n  - 2\\. [numberingOrigin=original; numbering=none]\n    - El plazo será de un mes. [numbering=none]';
 const profile='compact-legislative-root-01',opts={profile,title};
 const rendered=renderLab(pmd,source,opts);
 assert.ok(rendered.faithful);
 const dom=parse(rendered.html),table=dom.querySelector('astro-xmind-tree-table');
 const header=dom.querySelector('[data-tree-header="true"]');
 assert.ok(header);assert.equal(header.parentNode.querySelectorAll('td').length,1);assert.ok(Number(header.getAttribute('colspan'))>=2);
 const plan=JSON.parse(table.getAttribute('data-tree-reading-plan'));
 assert.deepEqual(plan.map(x=>x.text),['Artículo 901 — PROCEDIMIENTO','1.','El órgano resolverá.','2.','El plazo será de un mes.']);
 assert.equal(plan[1].treeParent,plan[0].key);assert.equal(plan[3].treeParent,plan[0].key);
 assert.ok(plan[1].originalEnumeration&&plan[3].originalEnumeration);assert.match(rendered.html,/El órgano\s*<br\s*\/?\s*>/);
 const reviewed=await inspectProposal(source,pmd,opts);
 for(const key of ['structure','header','faithful','numbering'])assert.equal(reviewed[key],true,key);
 assert.equal((await inspectProposal(source,pmd,{title})).header,false);
 const legacy=pmd.split('\n').slice(1).map(l=>l.slice(2)).join('\n');
 const old='- **Artículo 901** [role=heading; readable=false; numbering=none]\n'+legacy;
 const oldResult=await inspectProposal(source,old,{title});for(const k of ['structure','header','faithful','numbering'])assert.ok(oldResult[k],k);
 for(const bad of [pmd.replace('901','902'),pmd+'\n- Extra.',pmd.replace('readable=true','readable=false'),pmd.replace(' — PROCEDIMIENTO','')]){
  assert.equal((await inspectProposal(source,bad,opts)).header,false);
  assert.equal(renderLab(bad,source,opts).faithful,false);
 }
 console.log('TTROOT01B_WEB '+JSON.stringify({header:header.text,columns:header.getAttribute('colspan'),plan,review:reviewed,legacy:oldResult.header}));
});


test('TT-ROOT-01B pinned native core, synthetic bound archive roundtrip',async()=>{
 const {execFileSync}=await import('node:child_process');
 const {existsSync,mkdtempSync,rmSync}=await import('node:fs');
 const {tmpdir}=await import('node:os');
 const {join,resolve}=await import('node:path');
 const {pathToFileURL}=await import('node:url');
 const {tt05CoreCommit,tt05CoreAsset}=await import('../src/lib/tt05-core-pin.mjs');
 assert.equal(tt05CoreCommit,'da322a39c85a583df1020c8d2f07d68e88767965');
 const asset=resolve('public',tt05CoreAsset);
 if(!existsSync(asset))execFileSync('npm',['run','prepare:tt05'],{stdio:'pipe',timeout:180000});
 const core=await import(pathToFileURL(asset).href);
 const doc=[{id:'s',title:'Synthetic',rootTopic:{id:'r',title:'Artículo 901 — PROCEDIMIENTO',structureClass:'org.xmind.ui.treetable.toptitle',children:{attached:[{id:'a',title:'El órgano resolverá.'},{id:'b',title:'El plazo será de un mes.'}]}}}];
 const zip=core.zipSync({'content.json':core.strToU8(JSON.stringify(doc)),'metadata.json':core.strToU8('{}'),'manifest.json':core.strToU8('{}')});
 const exported=core.exportNativeTreeTablePmd(zip,'s','r');
 assert.equal(exported.markdown.split('\n').filter(l=>l.startsWith('- ')).length,1);
 assert.equal(exported.nodes.length,3);
 const restored=core.restoreNativeTreeTablePmd(zip,exported.pmd);
 const after=core.exportNativeTreeTablePmd(restored,'s','r');
 assert.equal(after.markdown,exported.markdown);
 assert.deepEqual(after.nodes,exported.nodes);
 assert.deepEqual(core.readNativeXMind(restored).content,doc);
 const changed=core.editNativeTreeTablePmd(exported.pmd,[{id:'r',title:'Artículo 901 — RESOLUCIÓN'}]);
 const reread=core.readNativeXMind(core.restoreNativeTreeTablePmd(zip,changed));
 assert.equal(reread.sheets[0].topics[0].title,'Artículo 901 — RESOLUCIÓN');
 console.log('TTROOT01B_NATIVE '+JSON.stringify({pin:tt05CoreCommit,fixture:'synthetic content.json',nodes:exported.nodes.length,markdown:exported.markdown,roundtrip:true,headingEdit:true,diagnostics:exported.diagnostics}));
});

test('SEM-LAB-13B.2 actual consumer: frozen A and B',async()=>{
 const {createHash}=await import('node:crypto');
 const {parse}=await import('node-html-parser');
 const source="1. Los extranjeros gozarán en España de las libertades públicas que garantiza el presente Título en los términos que establezcan los tratados y la ley.\n\n2. Solamente los españoles serán titulares de los derechos reconocidos en el artículo 23, salvo lo que, atendiendo a criterios de reciprocidad, pueda establecerse por tratado o ley para el derecho de sufragio activo y pasivo en las elecciones municipales.\n\n3. La extradición sólo se concederá en cumplimiento de un tratado o de la ley, atendiendo al principio de reciprocidad. Quedan excluidos de la extradición los delitos políticos, no considerándose como tales los actos de terrorismo.\n\n4. La ley establecerá los términos en que los ciudadanos de otros países y los apátridas podrán gozar del derecho de asilo en España.";
 const cases=[{"id":"A-root-only","pmd":"- **Artículo 13 — EXTRANJERÍA, EXTRADICIÓN Y ASILO** [role=heading; readable=true; numbering=none]\n  - 1\\. [numberingOrigin=original; numbering=none]\n    - **LIBERTADES PÚBLICAS DE LOS EXTRANJEROS** [role=descriptor; readable=false; numbering=none]\n    - Los extranjeros gozarán en España<br />de las libertades públicas<br />que garantiza el presente Título [numbering=none]\n    - en los términos que establezcan [numbering=none]\n      - los tratados y [numbering=arabic; numberingOrigin=editorial]\n      - la ley. [numbering=arabic; numberingOrigin=editorial]\n  - 2\\. [numberingOrigin=original; numbering=none]\n    - **TITULARIDAD DE DERECHOS** [role=descriptor; readable=false; numbering=none]\n    - Solamente los españoles serán titulares<br />de los derechos reconocidos en el artículo 23, [numbering=none]\n    - **EXCEPCIÓN RELATIVA AL SUFRAGIO MUNICIPAL** [role=descriptor; readable=false; numbering=none]\n    - salvo lo que, [numbering=none]\n    - atendiendo a criterios de reciprocidad, [numbering=none]\n    - pueda establecerse por [numbering=none]\n      - tratado o [numbering=arabic; numberingOrigin=editorial]\n      - ley [numbering=arabic; numberingOrigin=editorial]\n    - para el derecho de sufragio [numbering=none]\n      - activo y [numbering=arabic; numberingOrigin=editorial]\n      - pasivo [numbering=arabic; numberingOrigin=editorial]\n    - en las elecciones municipales. [numbering=none]\n  - 3\\. [numberingOrigin=original; numbering=none]\n    - **REQUISITOS DE LA EXTRADICIÓN** [role=descriptor; readable=false; numbering=none]\n    - La extradición sólo se concederá [numbering=none]\n    - en cumplimiento [numbering=none]\n      - de un tratado o [numbering=arabic; numberingOrigin=editorial]\n      - de la ley, [numbering=arabic; numberingOrigin=editorial]\n    - atendiendo al principio de reciprocidad. [numbering=none]\n    - **EXCLUSIÓN DE LOS DELITOS POLÍTICOS** [role=descriptor; readable=false; numbering=none]\n    - Quedan excluidos de la extradición<br />los delitos políticos, [numbering=none]\n    - no considerándose como tales<br />los actos de terrorismo. [numbering=none]\n  - 4\\. [numberingOrigin=original; numbering=none]\n    - **DERECHO DE ASILO** [role=descriptor; readable=false; numbering=none]\n    - La ley establecerá los términos en que [numbering=none]\n      - los ciudadanos de otros países y [numbering=arabic; numberingOrigin=editorial]\n      - los apátridas [numbering=arabic; numberingOrigin=editorial]\n    - podrán gozar del derecho de asilo en España. [numbering=none]\n","sha":"76653173e3ddaa5786b3d666bd13508f28bf9c229a7ec6f9eac8084cae004b6a"},{"id":"B","pmd":"- **Artículo 13 — EXTRANJERÍA, EXTRADICIÓN Y ASILO** [role=heading; readable=true; numbering=none]\n  - 1\\. [numberingOrigin=original; numbering=none]\n    - Los extranjeros gozarán en España [numbering=none]\n    - de las libertades públicas<br />que garantiza el presente Título [numbering=none]\n    - en los términos que establezcan [numbering=none]\n      - los tratados y [numbering=arabic; numberingOrigin=editorial]\n      - la ley. [numbering=arabic; numberingOrigin=editorial]\n  - 2\\. [numberingOrigin=original; numbering=none]\n    - Solamente los españoles serán titulares [numbering=none]\n    - de los derechos reconocidos<br />en el artículo 23, [numbering=none]\n    - **EXCEPCIÓN** [role=descriptor; readable=false; numbering=none]\n    - salvo lo que, [numbering=none]\n    - atendiendo a criterios de reciprocidad, [numbering=none]\n    - pueda establecerse por [numbering=none]\n      - tratado o [numbering=arabic; numberingOrigin=editorial]\n      - ley [numbering=arabic; numberingOrigin=editorial]\n      - para el derecho de sufragio [numbering=none]\n        - activo y [numbering=arabic; numberingOrigin=editorial]\n        - pasivo [numbering=arabic; numberingOrigin=editorial]\n        - en las elecciones municipales. [numbering=none]\n  - 3\\. [numberingOrigin=original; numbering=none]\n    - La extradición sólo se concederá [numbering=none]\n    - en cumplimiento [numbering=none]\n      - de un tratado o [numbering=arabic; numberingOrigin=editorial]\n      - de la ley, [numbering=arabic; numberingOrigin=editorial]\n    - atendiendo al principio de reciprocidad. [numbering=none]\n    - Quedan excluidos de la extradición [numbering=none]\n    - los delitos políticos, [numbering=none]\n    - no considerándose como tales [numbering=none]\n    - los actos de terrorismo. [numbering=none]\n  - 4\\. [numberingOrigin=original; numbering=none]\n    - La ley establecerá los términos en que [numbering=none]\n      - los ciudadanos de otros países y [numbering=arabic; numberingOrigin=editorial]\n      - los apátridas [numbering=arabic; numberingOrigin=editorial]\n      - podrán gozar del derecho de asilo<br />en España. [numbering=none]\n","sha":"015959cec8e5ced0fd21b6a8a120e061c0e1a6439fade8a2f791c8ce5df0e7bf"}];
 const hash=s=>createHash('sha256').update(s).digest('hex');
 assert.equal(hash(source),'3f8462fcceb214966b8cd3c47b990380f52ca454b9ad5a5ab51c9f245bdbf7e1');
 const opts={profile:'compact-legislative-root-01',title:'Artículo 13'};
 for(const c of cases){
  assert.equal(hash(c.pmd),c.sha);
  const review=await inspectProposal(source,c.pmd,opts);
  for(const k of ['structure','header','faithful','numbering'])assert.equal(review[k],true,c.id+':'+k);
  const {html}=renderLab(c.pmd,source,opts);
  const dom=parse(html),table=dom.querySelector('astro-xmind-tree-table');
  const plan=JSON.parse(table.getAttribute('data-tree-reading-plan'));
  const root=dom.querySelector('[data-tree-header="true"]');
  assert.ok(root);assert.equal(root.parentNode.querySelectorAll('td').length,1);
  assert.equal(plan.filter(s=>s.originalEnumeration).length,4);
  assert.equal(plan.slice(1).map(s=>s.text).join(' '),source.replace(/\s+/g,' '));
  const cells=dom.querySelectorAll('[data-tree-key]');
  const editorial=dom.querySelectorAll('[data-tree-number-origin="editorial"]');
  const scope=[];
  if(c.id==='B'){
   for(const [parent,children] of [
    ['pueda establecerse por',['tratado o','ley','para el derecho de sufragio']],
    ['para el derecho de sufragio',['activo y','pasivo','en las elecciones municipales.']],
    ['La ley establecerá los términos en que',['los ciudadanos de otros países y','los apátridas','podrán gozar del derecho de asilo en España.']]
   ]){
    const p=plan.find(s=>s.text===parent);
    const group=plan.filter(s=>s.treeParent===p.key);
    assert.deepEqual(group.map(s=>s.text),children);
    const observed=group.map(s=>({text:s.text,number:dom.querySelector('[data-tree-number-for="'+s.key+'"]')?.text.trim()??null}));
    assert.deepEqual(observed.map(s=>s.number),['1.','2.',null]);
    scope.push({parent,children:observed});
   }
  }
  console.log('SEMLAB13B2 '+JSON.stringify({id:c.id,sha:c.sha,sourceHash:hash(source),review,header:root.getAttribute('colspan'),plan,scope,cellCount:cells.length,editorialCount:editorial.length,htmlHash:hash(html)}));
 }
});


test('PMD-AI-CONSUMER-01 Art40 accepted fixture, differential and adversarial',async()=>{
 const {parse}=await import('node-html-parser');
 const {createHash}=await import('node:crypto');
 const fixture=JSON.parse(readFileSync(new URL('../src/lib/fixtures/pmd-editor-art40.json',import.meta.url),'utf8'));
 const {source,pmd}=fixture;
 const opts={profile:'compact-legislative-root-01',title:'Artículo 40'};
 const hash=s=>createHash('sha256').update(s).digest('hex');
 const review=await inspectProposal(source,pmd,opts);
 for(const k of ['structure','header','faithful','numbering'])assert.equal(review[k],true,k);
 assert.equal(review.review,'draft');
 assert.equal(review.mode,'review-only');
 const legacy=await inspectProposal(source,pmd,{title:opts.title});
 assert.equal(legacy.header,false);
 assert.equal(legacy.faithful,false);
 const rendered=renderLab(pmd,source,opts);
 const dom=parse(rendered.html);
 const plan=JSON.parse(dom.querySelector('astro-xmind-tree-table').getAttribute('data-tree-reading-plan'));
 assert.match(plan[0].text,/^Artículo 40 — /);
 assert.equal(plan.slice(1).map(s=>s.text).join(' '),source.replace(/\s+/g,' '));
 assert.equal(plan.filter(s=>s.originalEnumeration).length,2);
 assert.ok(plan.filter(s=>s.originalEnumeration).every(s=>s.treeParent===plan[0].key));
 for(const [id,bad,failed] of [
  ['wrong-title',pmd.replace('Artículo 40','Artículo 41'),'header'],
  ['extra-root',pmd.trimEnd()+'\n- Otro [numbering=none]','header'],
  ['unreadable-header',pmd.replace('readable=true','readable=false'),'header'],
  ['extra-heading',pmd.trimEnd()+'\n  - **OTRA** [role=heading; readable=false; numbering=none]','header'],
  ['wrong-number',pmd.replace('  - 1\\.','  - 9\\.'),'numbering'],
  ['wrong-origin',pmd.replace('numberingOrigin=original','numberingOrigin=editorial'),'numbering'],
  ['altered-literal',pmd.replace('estabilidad','inestabilidad'),'faithful'],
  ['altered-punctuation',pmd.replace('equitativa,','equitativa'),'faithful'],
  ['skipped-level',pmd.replace(/^  - 1\\\./m,'    - 1\\.'),'structure']
 ]){
  assert.notEqual(bad,pmd,id+' mutation must change input');
  const result=await inspectProposal(source,bad,opts);
  assert.equal(result[failed],false,id+':'+failed);
  assert.equal(result.review,'draft');
  console.log('PMDAICONSUMER01_NEGATIVE '+JSON.stringify({id,failed,structure:result.structure,header:result.header,numbering:result.numbering,faithful:result.faithful}));
 }
 console.log('PMDAICONSUMER01_ART40 '+JSON.stringify({sourceHash:hash(source),pmdHash:hash(pmd),review,legacy:{header:legacy.header,faithful:legacy.faithful},segments:plan.length,original:plan.filter(s=>s.originalEnumeration).length}));
});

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
 const config=JSON.parse(await readFile('config/profiles/device-tcl.json','utf8'));
 assert.equal(config.structuralBackground,'#536274');
 assert.ok(rule.includes('--ax-tree-structural-gray: var(--ax-tree-structural-background,'+config.structuralBackground+')'));
 const appearance=await readFile('examples/astro-component-lab/src/components/tree-appearance.mjs','utf8');
 assert.match(appearance,/setProperty\('--ax-tree-structural-background',config\.structuralBackground\)/);
 assert.match(rule,/td:is\(\[data-tree-role="heading"\],\[data-tree-role="descriptor"\],\.tree-number-cell\[data-tree-number-origin="original"\]\)/);
 assert.match(rule,/background:var\(--ax-tree-structural-gray\); color:#fff/);
 assert.doesNotMatch(rule,/number-origin="editorial"/);
 assert.match(rule,/data-ax-tree-appearance="contrast"/);
 assert.match(rule,/data-ax-tree-appearance="color"/);
 });

import {buildSemanticPrompt} from '../src/lib/semantic-prompt.mjs';
test('SEM-PROMPT-03 independent request excludes training example and switches target',async()=>{
 const rules=readFileSync(new URL('../docs/semantic-prompt.md',import.meta.url),'utf8');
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

import {exportSemanticTreeTable} from '../src/lib/semantic-lab-xmind.mjs';
test('XM-NATIVE-STYLE-02 lab export preserves explicit node style and black sheet background',()=>{
 const styles=new Map([['0',{'fo:color':'#FFFFFFFF','svg:fill':'#263544FF','fo:font-size':'18'}]]);
 const core={strToU8:s=>Buffer.from(s),zipSync:entries=>entries};
 const archive=exportSemanticTreeTable(core,'- **Artículo 157** [role=heading; readable=true; numbering=none]','Artículo 157','test',styles);
 const [sheet]=JSON.parse(archive['content.json'].toString());
 assert.equal(sheet.theme.map.properties['svg:fill'],'#000000');
 assert.deepEqual(sheet.rootTopic.style.properties,styles.get('0'));
 assert.equal(sheet.rootTopic.title,'Artículo 157');
 assert.equal(JSON.parse(archive['metadata.json'].toString()).promptVersion,'test');
});

test('original ordinal labels keep their own topic and reject trailing text',()=>{
 const core={strToU8:s=>Buffer.from(s),zipSync:entries=>entries};
 const exportLabel=label=>exportSemanticTreeTable(core,
  '- **Prueba** [role=heading; readable=true; numbering=none]\n  - '+label.replace('.','\\.')+
  ' [numberingOrigin=original; numbering=none]\n    - Texto breve. [numbering=none]','Prueba');
 for(const label of ['1.','a)','II.','1.º','1.ª','12.º','23.ª']){
  const [sheet]=JSON.parse(exportLabel(label)['content.json'].toString());
  const [topic]=sheet.rootTopic.children.attached;
  assert.equal(topic.title,label);
  assert.equal(topic.extensions[0].content.origin,'original');
  assert.equal(topic.children.attached[0].title,'Texto breve.');
 }
 for(const label of ['0.º','01.º','1 .º','1.º texto','2.ª extra','1º','1.°','a.º','1.º.']){
  assert.throws(()=>exportLabel(label),/numeración original debe ocupar una celda propia/);
 }
});

test('05-RC1 · integridad, ejemplo y aviso fuera de PMD',async()=>{
 const read=name=>readFileSync(new URL('../docs/semantic-prompt-05'+name,import.meta.url),'utf8');
 const rules=read('-rc1.md'), manifest=JSON.parse(read('-rc1.json'));
 assert.equal(await hashText(read('.md')),manifest.stableSha256);
 assert.equal(await hashText(rules),manifest.sha256);
 const [title,source]=[...rules.matchAll(/^(?:Título|Literal): (.+)$/gm)].slice(0,2).map(m=>m[1]);
 const example=rules.split('```markdown\n')[1].split('\n```')[0];
 assert.ok(renderLab(example,source,title).faithful);
 const notice='REQUIERE REVISION: falta el título';
 assert.throws(()=>renderLab(notice,source,title));
 const {generateSemantic}=await import('../src/lib/semantic-agent.mjs');
 const result=await generateSemantic({rules,item:{source,provenance:{title:''}},request:async()=>({text:notice})});
 assert.equal(result.error,'invalid-envelope');
 assert.equal(result.response,notice);
 assert.equal(result.pmd,undefined);
});

test('05-RC1 · ordinal original, herencia, corte y reanudación entre hermanos',async()=>{
 const {semanticLabRows}=await import('../src/lib/pmd-rows.mjs');
 for(const marker of ['1.º','1.ª']){
  for(const spelling of [marker,marker.replace('.','\\.')]){
   const pmd='- '+spelling+' [numberingOrigin=original; numbering=none]\n'+
    '  - Uno [numbering=arabic; numberingOrigin=editorial]\n'+
    '    - A\n    - inciso [numbering=none]\n      - detalle\n    - B\n  - Dos [numbering=arabic; numberingOrigin=editorial]';
   const cells=semanticLabRows(pmd).flat();
   assert.deepEqual(cells.map(c=>c.numberLabel),[marker,'1.','1.',undefined,undefined,'2.','2.']);
   assert.ok(renderLab(pmd,marker+' Uno A inciso detalle B Dos').faithful);
  }
 }
});


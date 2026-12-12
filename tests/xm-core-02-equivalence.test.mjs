import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {readFile} from 'node:fs/promises';
import {parse} from 'node-html-parser';
import {semanticLabRows} from '../src/lib/semantic-lab.mjs';
import {tt05CoreAsset} from '../src/lib/tt05-core-pin.mjs';

test('XM-CORE-02 portable creation matches accepted Chromium export',{skip:!process.env.AX_PLAYWRIGHT},async()=>{
 const {chromium}=await import(pathToFileURL(process.env.AX_PLAYWRIGHT).href);
 const candidate=await import(pathToFileURL(process.env.AX_CANDIDATE).href);
 const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
 const server=spawn('node',['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4331'],{stdio:'ignore'});
 let browser;
 try{
  const url='http://127.0.0.1:4331/AstroXmind/sem-lab/';
  for(let i=0;i<80;i++){try{if((await fetch(url)).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  browser=await chromium.launch({headless:true});
  const page=await browser.newPage({acceptDownloads:true});
  await page.goto(url);
  const pmd='- **Artículo 901** [role=heading; readable=true; numbering=none]\n  - 1\\. [numberingOrigin=original; numbering=none]\n    - **DESCRIPTOR<br />DE PRUEBA** [role=descriptor; readable=false; numbering=none]\n    - Texto. [numbering=arabic; numberingOrigin=editorial]';
  await page.locator('[data-lab-pmd]').fill(pmd);
  await page.locator('[data-lab-title]').fill('Artículo 901');
  const version=await page.locator('[data-lab-pmd-version]').inputValue();
  const select=page.locator('[data-lab-preview] select[data-ax-tree-appearance]').first();
  await select.waitFor();
  const profiles=await select.locator('option').evaluateAll(options=>options.map(o=>o.value));
  assert.ok(profiles.includes('contrast')&&profiles.includes('color'));
  const color=s=>'#'+s.match(/\d+/g).slice(0,3).map(n=>Number(n).toString(16).padStart(2,'0')).join('').toUpperCase()+'FF';
  for(const profile of profiles){
   await select.selectOption(profile);
   const expected=await page.locator('[data-lab-preview] td[data-tree-key]').evaluateAll(cells=>cells.map(cell=>{
    const label=cell.matches('.tree-number-cell')?(cell.querySelector('.tree-number')??cell):(cell.querySelector('.tree-label')??cell);
    const formatted=label.children.length===1&&label.firstElementChild.matches('strong,b,em,i')&&label.textContent===label.firstElementChild.textContent?label.firstElementChild:label;
    const t=getComputedStyle(formatted),b=getComputedStyle(cell);
    return {key:Number(cell.dataset.treeKey),fg:t.color,bg:b.backgroundColor,font:t.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g,''),size:String(Math.round(parseFloat(t.fontSize))),weight:t.fontWeight,fontStyle:t.fontStyle,align:b.textAlign==='start'?'left':b.textAlign,border:b.borderRightColor,borderWidth:parseFloat(b.borderRightWidth)};
   }));
   await page.locator('[data-lab-xmind]').click();
   const link=page.locator('[data-lab-xmind-link]');
   await link.waitFor({state:'visible'});
   const downloaded=page.waitForEvent('download');await link.click();
   const file=await downloaded;
   const doc=core.readNativeXMind(await readFile(await file.path()));
   const sheet=doc.sheets[0];
   assert.equal(sheet.raw.theme.map.properties['svg:fill'],'#000000');
   assert.equal(sheet.topics.length,expected.length);
   for(const e of expected){
    const s=sheet.topics[e.key].raw.style.properties;
    assert.equal(s['fo:color'],color(e.fg),profile);
    assert.equal(s['svg:fill'],color(e.bg),profile);
    assert.equal(s['fo:font-family'],e.font,profile);
    assert.equal(s['fo:font-size'],e.size,profile);
    assert.equal(s['fo:font-weight'],e.weight,profile);
    assert.equal(s['fo:text-align'],e.align,profile);
    assert.equal(s['fill-pattern'],'solid',profile);
    if(e.borderWidth>0){assert.equal(s['border-line-color'],color(e.border),profile);assert.equal(s['border-line-width'],String(e.borderWidth),profile);assert.equal(s['border-line-pattern'],'solid',profile);}
   }
   assert.ok(sheet.topics.some(t=>t.title==='DESCRIPTOR\nDE PRUEBA'));
   const projection=core.projectNativeEnumerationTreeTable(await readFile(await file.path()),sheet.id,sheet.topics[0].id);
   const request={sheetId:sheet.id,title:sheet.title,pmd,promptVersion:version,mapStyle:sheet.raw.theme.map,cells:sheet.topics.map((n,i)=>({
    id:n.id,parentId:n.parentIndex===null?null:sheet.topics[n.parentIndex].id,title:n.title,style:n.raw.style,
    numbering:projection.topics[i].original?'original-structural':projection.topics[i].numbering?'editorial-arabic':'none',
    descriptive:projection.topics[i].descriptive
   }))};
   const actual=candidate.readNativeXMind(candidate.createNativeTreeTable(request));
   // Marker group and marker IDs are allocated independently; compare canonical resource identity.
   const normalize=d=>{
    const cloned=structuredClone(d.content);
    for(const s of cloned){
     const ids=new Map();
     for(const [gi,g] of (s.customMarkerGroups??[]).entries()){
      g.id='group-'+gi;
      for(const [mi,m] of g.markers.entries()){const id='marker-'+gi+'-'+mi;ids.set(m.id,id);m.id=id;}
     }
     function visit(n){for(const m of n.markers??[])m.markerId=ids.get(m.markerId)??m.markerId;for(const c of n.children?.attached??[])visit(c);}
     visit(s.rootTopic);
    }
    return cloned;
   };
   assert.deepEqual(normalize(actual),normalize(doc),profile);
   assert.deepEqual(actual.metadata,doc.metadata,profile);
   assert.deepEqual(actual.manifest,doc.manifest,profile);
   assert.deepEqual(actual.entries.filter(e=>e.name.startsWith('resources/')).map(e=>[e.name,e.sha256]),doc.entries.filter(e=>e.name.startsWith('resources/')).map(e=>[e.name,e.sha256]),profile);
   assert.equal(actual.metadata.pmdSha256, (await import('node:crypto')).createHash('sha256').update(pmd).digest('hex'));
   // Independently derive all semantic cells from the same PMD and live computed styles.
   const rows=semanticLabRows(pmd).flat().sort((a,b)=>Number(a.key)-Number(b.key));
   const byKey=new Map(expected.map(e=>[String(e.key),e]));
   const cellIds=new Map(rows.map(c=>[c.key,'independent-'+c.key]));
   const independentCells=rows.map((c,i)=>{
    const e=byKey.get(String(c.key));
    assert.ok(e,'Missing live style for '+c.key);
    const properties={'fo:font-family':e.font,'fo:font-size':e.size,'fo:font-weight':e.weight,'fo:font-style':e.fontStyle,'fo:color':color(e.fg),'fo:text-align':e.align,'svg:fill':color(e.bg),'fill-pattern':'solid'};
    if(e.borderWidth>0)Object.assign(properties,{'border-line-color':color(e.border),'border-line-pattern':'solid','border-line-width':String(e.borderWidth)});
    let title=(c.originalLabelHtml??c.labelHtml).split(/<br\s*\/?>\r?\n?/gi).map(line=>parse(line).text).join('\n');
    let numbering='none';
    if(c.numberingOrigin==='original')numbering='original-structural';
    else if(c.numberLabel){if(/^\d+\.$/.test(c.numberLabel))numbering='editorial-arabic';else title=c.numberLabel+' '+title;}
    return {id:cellIds.get(c.key),parentId:i===0?null:(cellIds.get(c.parent)??cellIds.get(rows[0].key)),title,style:{id:'style-'+c.key,properties},numbering,descriptive:c.role==='descriptor'||!c.readable};
   });
   const independent=candidate.readNativeXMind(candidate.createNativeTreeTable({
    sheetId:'independent-sheet',title:'Artículo 901',
    pmd,promptVersion:version,mapStyle:{id:'independent-map',properties:{'svg:fill':'#000000'}},cells:independentCells
   }));
   const normalizeIds=d=>{
    const normalized=normalize(d);
    for(const s of normalized){
     s.id='sheet';s.theme.map.id='map';
     let i=0;
     function visit(n){n.id='node-'+i++;if(n.style)n.style.id='style-'+n.id;for(const c of n.children?.attached??[])visit(c);}
     visit(s.rootTopic);
    }
    return normalized;
   };
   assert.deepEqual(normalizeIds(independent),normalizeIds(doc),profile+' independent PMD');
   assert.deepEqual(independent.metadata,doc.metadata);
   assert.deepEqual(independent.manifest,doc.manifest);
   assert.deepEqual(independent.entries.filter(e=>e.name.startsWith('resources/')).map(e=>[e.name,e.sha256]),doc.entries.filter(e=>e.name.startsWith('resources/')).map(e=>[e.name,e.sha256]));
   console.log('XM-CORE-02 independent PMD PASS',profile);
   console.log('XM-CORE-02 Chromium equivalence PASS',profile);
  }
 }finally{await browser?.close();server.kill();}
});

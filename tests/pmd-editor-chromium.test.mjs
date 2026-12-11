import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
test('PMD-EDITOR-01 real Chromium keyboard, touch and history',{skip:!process.env.AX_PLAYWRIGHT,timeout:90000},async()=>{
 const {chromium}=await import(pathToFileURL(process.env.AX_PLAYWRIGHT).href);
 const server=spawn('node',['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4331'],{stdio:'ignore'});
 let browser, dev, fixtureCreated=false;
 const fixturePath='src/pages/sem-review-editor-fixture.astro';
 try{
  for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:4331/AstroXmind/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  browser=await chromium.launch();
  const page=await browser.newPage({viewport:{width:1049,height:699},hasTouch:true});
  for(const path of ['sem-lab/','sem-review/','editor-temario-convocatoria/']){
   await page.goto('http://127.0.0.1:4331/AstroXmind/'+path);
   const lab=path!=='editor-temario-convocatoria/';
   const area=page.locator(lab?'[data-lab-pmd]':'#v2-md');
   if(!await area.count()){
    assert.equal(path,'sem-review/');
    assert.match(await page.locator('main').innerText(),/No hay artículos sin elaboración elegibles/);
    console.log('PMDEDITOR01_EMPTY '+JSON.stringify({path,protected:true}));
    // Copy the actual review page into a temporary dev-only route. Replace only the data source.
    const source=readFileSync('src/pages/sem-review.astro','utf8');
    const marker='const sources=await reviewSources(process.cwd());';
    assert.ok(source.includes(marker));
    const data=[{source:'1. El órgano resolverá.',displaySource:'Artículo 901\n\n1. El órgano resolverá.',provenance:{document:'fixture.901',title:'Artículo 901',path:'fixture.md'}},{source:'1. El plazo será de un mes.',displaySource:'Artículo 902\n\n1. El plazo será de un mes.',provenance:{document:'fixture.902',title:'Artículo 902',path:'fixture2.md'}}];
    writeFileSync(fixturePath,source.replace(marker,'const sources='+JSON.stringify(data)+';'),{flag:'wx'});
    fixtureCreated=true;
    dev=spawn('node',['node_modules/astro/astro.js','dev','--host','127.0.0.1','--port','4332'],{stdio:'ignore'});
    let ready=false;
    for(let i=0;i<120;i++){try{if((await fetch('http://127.0.0.1:4332/AstroXmind/sem-review-editor-fixture/')).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}
    assert.ok(ready,'temporary review fixture server');
    await page.goto('http://127.0.0.1:4332/AstroXmind/sem-review-editor-fixture/');
    assert.ok(await area.count());
   }
   const value='- Raíz\n  - Uno\n  - Dos\n- Final';
   await area.fill(value);
   await area.evaluate(e=>{e.focus();e.setSelectionRange(e.value.indexOf('  - Uno'),e.value.indexOf('- Final'));});
   await area.press('Tab');
   const indented='- Raíz\n    - Uno\n    - Dos\n- Final';
   assert.equal(await area.inputValue(),indented,path+' tab');
   await area.press('Control+z');assert.equal(await area.inputValue(),value,path+' undo');
   await area.press('Control+Shift+z');assert.equal(await area.inputValue(),indented,path+' redo');
   await area.evaluate(e=>e.setSelectionRange(e.value.indexOf('    - Uno'),e.value.indexOf('- Final')));
   await area.press('Shift+Tab');assert.equal(await area.inputValue(),value,path+' outdent');
   if(lab){
    await area.evaluate(e=>{e.focus();e.setSelectionRange(e.value.indexOf('  - Uno'),e.value.indexOf('- Final'));});
    await page.locator('[data-pmd-action="indent"]').tap();assert.equal(await area.inputValue(),indented);
    await page.locator('[data-pmd-action="undo"]').tap();assert.equal(await area.inputValue(),value);
    await page.locator('[data-pmd-action="redo"]').tap();assert.equal(await area.inputValue(),indented);
    await page.locator('[data-pmd-spaces]').tap();assert.equal(await page.locator('[data-pmd-spaces]').getAttribute('aria-pressed'),'true');
    assert.equal(await area.getAttribute('wrap'),'off');
    assert.ok(await page.locator('[data-lab-preview] astro-xmind-tree-table').count());
    await page.locator('[data-pmd-action="expand"]').tap();assert.ok(await page.locator('[data-pmd-editor][data-expanded]').count());
    const rect=await page.locator('[data-pmd-editor]').boundingBox();assert.ok(rect.width>=1048);
    await page.locator('[data-pmd-action="expand"]').tap();assert.equal(await area.inputValue(),indented);
    await page.setViewportSize({width:699,height:981});
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const geometry=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+2).slice(0,12).map(e=>({tag:e.tagName,cls:String(e.className),right:e.getBoundingClientRect().right}))}));
    console.log('PMDEDITOR01_GEOMETRY '+JSON.stringify({path,...geometry}));
    assert.ok(geometry.scrollWidth<=geometry.width+2,JSON.stringify(geometry));
    await page.setViewportSize({width:1049,height:699});
   }
   if(path==='sem-review/'){
    const valid='- **Artículo 901** [role=heading; readable=false; numbering=none]\n- 1\\. El órgano resolverá. [numberingOrigin=original; numbering=none]';
    if(fixtureCreated){
     await area.fill(valid);
     await page.waitForFunction(()=>document.querySelector('[data-review-status]')?.textContent.includes('Controles técnicos correctos'));
     page.once('dialog',d=>d.accept());
     await page.locator('[data-review-source]').selectOption('fixture.902');
     assert.equal(await area.inputValue(),'');
     assert.match(await page.locator('[data-lab-prompt]').inputValue(),/Artículo 902/);
     assert.equal(await page.locator('[data-lab-source]').inputValue(),'1. El plazo será de un mes.');
    }
   }
   console.log('PMDEDITOR01 '+JSON.stringify({path,keyboard:true,nativeHistory:true,touch:lab,fixture:path==='sem-review/'&&fixtureCreated}));
  }
  await page.goto('http://127.0.0.1:4331/AstroXmind/sem-lab/?pilot=40');
  const pilot=JSON.parse(readFileSync('src/lib/fixtures/pmd-editor-art40.json','utf8'));
  const area=page.locator('[data-lab-pmd]');
  await page.waitForFunction(p=>document.querySelector('[data-lab-pmd]')?.value===p,pilot.pmd);
  assert.equal(await page.locator('[data-lab-source]').inputValue(),pilot.source);
  await page.waitForSelector('[data-lab-preview] astro-xmind-tree-table');
  const plan=JSON.parse(await page.locator('[data-lab-preview] astro-xmind-tree-table').getAttribute('data-tree-reading-plan'));
  assert.equal(plan.slice(1).map(s=>s.text).join(' '),pilot.source.replace(/\s+/g,' '));
  await area.evaluate(e=>{e.focus();const start=e.value.indexOf('        - social y');e.setSelectionRange(start,start);});
  await area.press('Tab');assert.notEqual(await area.inputValue(),pilot.pmd);
  await area.press('Control+z');assert.equal(await area.inputValue(),pilot.pmd);
  console.log('PMDEDITOR01_ART40 '+JSON.stringify({pilot:true,readingPlan:true,undo:true}));
 }finally{await browser?.close();dev?.kill();server.kill();if(fixtureCreated)unlinkSync(fixturePath);}
});

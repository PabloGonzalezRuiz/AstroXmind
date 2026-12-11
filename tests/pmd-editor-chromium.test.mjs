import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
test('PMD-EDITOR-01 real Chromium keyboard, touch and history',{skip:!process.env.AX_PLAYWRIGHT,timeout:90000},async()=>{
 const {chromium}=await import(pathToFileURL(process.env.AX_PLAYWRIGHT).href);
 const server=spawn('node',['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4331'],{stdio:'ignore'});
 let browser;
 try{
  for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:4331/AstroXmind/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  browser=await chromium.launch();
  const page=await browser.newPage({viewport:{width:1049,height:699},hasTouch:true});
  for(const path of ['sem-lab/','sem-review/','editor-temario-convocatoria/']){
   await page.goto('http://127.0.0.1:4331/AstroXmind/'+path);
   const lab=path!=='editor-temario-convocatoria/';
   const area=page.locator(lab?'[data-lab-pmd]':'#v2-md');
   if(!await area.count()){assert.equal(path,'sem-review/');continue;}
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
   console.log('PMDEDITOR01 '+JSON.stringify({path,keyboard:true,nativeHistory:true,touch:lab}));
  }
 }finally{await browser?.close();server.kill();}
});

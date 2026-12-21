import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {readFile} from 'node:fs/promises';
import {tt05CoreAsset} from '../src/lib/tt05-core-pin.mjs';

test('XM-NATIVE-STYLE-03 actual Chromium selected appearance survives XMind download',{skip:!process.env.AX_PLAYWRIGHT},async()=>{
 const {chromium}=await import(pathToFileURL(process.env.AX_PLAYWRIGHT).href);
 const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
 const server=spawn('node',['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4331'],{stdio:'ignore'});
 let browser;
 try{
  const url='http://127.0.0.1:4331/AstroXmind/sem-lab/';
  for(let i=0;i<80;i++){try{if((await fetch(url)).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  browser=await chromium.launch({headless:true});
  const page=await browser.newPage({acceptDownloads:true});
  await page.goto(url);
  const pmd='- **Artículo 901** [role=heading; readable=true; numbering=none]\n  - 1\\. [numberingOrigin=original; numbering=none]\n    - **DESCRIPTOR<br />DE PRUEBA** [role=descriptor; readable=false; numbering=none]\n    - Texto. [numbering=none]';
  await page.locator('[data-lab-pmd]').fill(pmd);
  const select=page.locator('[data-lab-preview] select[data-ax-tree-appearance]').first();
  await select.waitFor();
  assert.equal(await select.inputValue(),'contrast');
  const profiles=await select.locator('option').evaluateAll(options=>options.map(o=>o.value));
  assert.ok(profiles.includes('contrast')&&profiles.includes('color'));
  const color=s=>'#'+s.match(/\d+/g).slice(0,3).map(n=>Number(n).toString(16).padStart(2,'0')).join('').toUpperCase()+'FF';
  for(const profile of profiles){
   await select.selectOption(profile);
   const expected=await page.locator('[data-lab-preview] td[data-tree-key]').evaluateAll(cells=>cells.map(cell=>{
    const label=cell.matches('.tree-number-cell')?(cell.querySelector('.tree-number')??cell):(cell.querySelector('.tree-label')??cell);
    const formatted=label.children.length===1&&label.firstElementChild.matches('strong,b,em,i')&&label.textContent===label.firstElementChild.textContent?label.firstElementChild:label;
    const t=getComputedStyle(formatted),b=getComputedStyle(cell);
    return {key:Number(cell.dataset.treeKey),fg:t.color,bg:b.backgroundColor,font:t.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g,''),size:String(Math.round(parseFloat(t.fontSize))),weight:t.fontWeight,align:b.textAlign==='start'?'left':b.textAlign};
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
   }
   assert.ok(sheet.topics.some(t=>t.title==='DESCRIPTOR\nDE PRUEBA'));
   console.log('XM-NATIVE-STYLE-03 Chromium PASS',profile);
  }
 }finally{await browser?.close();server.kill();}
});


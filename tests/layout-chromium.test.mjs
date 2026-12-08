import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
test('VIS-LAYOUT-02 Chromium geometry across widths and profiles',{skip:!process.env.AX_PLAYWRIGHT},async()=>{
 const {chromium}=await import(pathToFileURL(process.env.AX_PLAYWRIGHT).href);
 const server=spawn('node',['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4329'],{stdio:'ignore'});
 let browser;
 try{
 for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:4329/AstroXmind/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage();
 for(const width of [1280,1536,1920])for(const mode of ['normal','study']){
 await page.setViewportSize({width,height:900});
 await page.goto('http://127.0.0.1:4329/AstroXmind/fuentes/piloto-layout-v2/?mode='+mode);
 await page.evaluate(()=>localStorage.removeItem('astroxmind:desktop-layout:v2'));await page.reload();
 const a=page.locator('[data-desktop-tree-toggle]'),b=page.locator('[data-desktop-toc-toggle]');
 await page.waitForSelector('html[data-ax-desktop-layout]');
 const measure=()=>page.evaluate(()=>{const r=s=>{const e=document.querySelector(s),b=e.getBoundingClientRect();return {x:b.x,width:b.width};};return {left:r('[data-desktop-tree-panel]'),main:r('.main-pane'),right:r('.right-sidebar-container'),toc:r('.right-sidebar-panel .sl-container')};});
 const both=await measure();assert.ok(Math.abs(both.right.width-192)<2);assert.ok(both.toc.width>=140);
 await a.click();const right=await measure();assert.equal(right.left.width,0);assert.ok(right.main.x<both.main.x);assert.ok(right.main.width>both.main.width);
 await b.click();const neither=await measure();assert.equal(neither.right.width,0);assert.ok(neither.main.width>right.main.width);
 await a.click();const left=await measure();assert.ok(left.left.width>0);assert.equal(left.right.width,0);
 await page.reload();await page.waitForSelector('html[data-ax-desktop-layout]');assert.equal(await b.getAttribute('aria-expanded'),'false');
 console.log('[VIS-LAYOUT-02]',JSON.stringify({width,mode,both,right,neither,left}));
 }
 await page.setViewportSize({width:390,height:844});await page.reload();assert.equal(await page.locator('[data-desktop-tree-toggle]').isVisible(),false);assert.equal(await page.locator('[data-desktop-toc-toggle]').isVisible(),false);
 for(const width of [320,390,430])for(const mode of ['normal','study']){
 await page.setViewportSize({width,height:844});await page.goto('http://127.0.0.1:4329/AstroXmind/fuentes/piloto-layout-v2/?mode='+mode);
 const toc=page.locator('[data-ax-mobile-toc]'),summary=toc.locator('summary'),tree=page.locator('starlight-menu-button'),header=page.locator('[data-header-menu]');
 await summary.click();assert.equal(await toc.getAttribute('open'),'');
 assert.ok(await toc.locator('a').first().isVisible());
 const bounds=await toc.locator('.ax-mobile-dropdown').boundingBox();assert.ok(bounds.width<=width&&bounds.x>=0);
 await tree.locator('button').click();assert.equal(await toc.getAttribute('open'),null);assert.equal(await tree.getAttribute('aria-expanded'),'true');
 await tree.locator('button').click();await header.locator('summary').click();assert.equal(await header.getAttribute('open'),'');
 const headerBounds=await header.locator('nav').boundingBox(), indexBounds=await summary.boundingBox();assert.ok(headerBounds.y>=indexBounds.y+indexBounds.height-1,'Header menu must not cover the index trigger');
 await summary.click();assert.equal(await header.getAttribute('open'),null);assert.equal(await toc.getAttribute('open'),'');
 await page.keyboard.press('Escape');assert.equal(await toc.getAttribute('open'),null);
 await summary.click();await toc.locator('a').first().click();assert.equal(await toc.getAttribute('open'),null);
 console.log('[VIS-LAYOUT-03]',JSON.stringify({width,mode,overlayWidth:bounds.width,exclusive:true}));
 }
 }finally{await browser?.close();server.kill();}
});

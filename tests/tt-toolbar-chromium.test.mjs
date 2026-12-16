import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
test('TT-TOOLBAR-01 actual Art40 fullscreen geometry, contrast and Eco',{skip:!process.env.AX_PLAYWRIGHT,timeout:90000},async()=>{
 const {chromium}=await import(pathToFileURL(process.env.AX_PLAYWRIGHT).href);
 const server=spawn('node',['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4333'],{stdio:'ignore'});
 let browser;
 try{
  let ready=false;
  for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:4333/AstroXmind/')).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}
  assert.ok(ready);
  browser=await chromium.launch();
  const page=await browser.newPage({viewport:{width:1049,height:535},hasTouch:true});
  await page.addInitScript(()=>{
   const NativeWorker=window.Worker;window.ecoWorkerCount=0;
   window.Worker=class{
    constructor(url,options){if(!String(url).includes('piper-worker'))return new NativeWorker(url,options);window.ecoWorkerCount++;}
    postMessage({id}){
     const rate=16000,samples=rate*30,buffer=new ArrayBuffer(44+samples*2),v=new DataView(buffer);
     const str=(at,s)=>{for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i));};
     str(0,'RIFF');v.setUint32(4,buffer.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,samples*2,true);
     for(let i=0;i<samples;i++)v.setInt16(44+i*2,Math.round(1000*Math.sin(i*2*Math.PI*220/rate)),true);
     queueMicrotask(()=>this.onmessage?.({data:{id,buffer}}));
    }
    terminate(){}
   };
  });
  await page.goto('http://127.0.0.1:4333/AstroXmind/sem-lab/?pilot=40');
  const table=page.locator('[data-lab-preview] astro-xmind-tree-table');
  await table.waitFor();await page.waitForSelector('[data-lab-preview] astro-xmind-tree-table[data-ready="true"]');
  const frame=table.locator('.tree-table-frame'),exit=frame.locator('.tree-fullscreen');
  const profile=frame.locator('[data-ax-tree-appearance]'),size=frame.locator('[data-ax-tree-size]');
  const loop=frame.locator('[data-tree-read-loop]');
  const dock=page.locator('.tree-eco-dock:not([hidden])');
  assert.match(await page.locator('[data-lab-pmd]').inputValue(),/Artículo 40/);
  const measure=()=>frame.evaluate(f=>{
   const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom};};
   const lum=c=>{const a=c.match(/[\d.]+/g).slice(0,3).map(Number).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;});return .2126*a[0]+.7152*a[1]+.0722*a[2];};
   const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
   const controls=[...f.querySelectorAll('.tree-reading-controls button,.tree-reading-controls label,.ax-tree-appearance-controls button,.ax-tree-appearance-controls input,.ax-tree-appearance-controls select,.tree-fullscreen')].map(e=>{const s=getComputedStyle(e);return {name:e.getAttribute('aria-label')||e.title,...rect(e),contrast:ratio(s.color,s.backgroundColor),opacity:s.opacity};});
   return {viewport:{w:innerWidth,h:innerHeight},frame:rect(f),table:rect(f.querySelector('.tree-table-scroll')),controls,scrollWidth:f.scrollWidth};
  });
  for(const mode of ['native','fallback']){
   if(mode==='fallback')await frame.evaluate(f=>{f.requestFullscreen=()=>Promise.reject(new Error('forced fallback'));});
   await exit.click();
   await page.waitForFunction(()=>!!document.fullscreenElement||!!document.querySelector('.tree-table-frame.is-fullscreen'));
   assert.equal(await page.evaluate(()=>document.fullscreenElement?'native':'fallback'),mode);
   for(const [width,height] of [[1049,535],[699,981]]){
    // Chromium cannot resize its native fullscreen window; exit and re-enter at each orientation.
    if(mode==='native'&&(page.viewportSize().width!==width||page.viewportSize().height!==height)){
     await exit.click();await page.waitForFunction(()=>!document.fullscreenElement);
     await page.setViewportSize({width,height});await exit.click();await page.waitForFunction(()=>!!document.fullscreenElement);
    }else if(mode==='fallback')await page.setViewportSize({width,height});
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    for(const theme of ['default','contrast','color']){
     await profile.selectOption(theme);
     const g=await measure();
     console.log('TTTOOLBAR01_GEOMETRY '+JSON.stringify({mode,theme,width,height,...g}));
     assert.equal(g.controls.length,10);
     assert.ok(g.controls.every(c=>c.w>=43.9&&c.h>=43.9&&c.contrast>=4.5&&c.opacity==='1'&&c.x>=0&&c.right<=g.viewport.w+1),JSON.stringify(g));
     const top=Math.min(...g.controls.map(c=>c.y)),bottom=Math.max(...g.controls.map(c=>c.bottom));
     if(width===1049){assert.ok(bottom-top<=45,JSON.stringify(g));assert.ok(g.table.y-g.frame.y<=60,JSON.stringify(g));}
     else assert.ok(g.table.y-g.frame.y<=112,JSON.stringify(g));
     assert.ok(g.table.h>height*.7);
    }
   }
   if(mode==='native'){
    await exit.click();await page.waitForFunction(()=>!document.fullscreenElement);
    await page.setViewportSize({width:1049,height:535});await exit.click();await page.waitForFunction(()=>!!document.fullscreenElement);
   }else await page.setViewportSize({width:1049,height:535});
   await size.fill('27');await size.press('Enter');await frame.locator('[data-ax-tree-size-step="-1"]').click();assert.equal(await size.inputValue(),'26');
   await frame.locator('.tree-reading-controls label').click();assert.equal(await loop.isChecked(),true);
   await frame.locator('[data-tree-read="all"]').click();
   await page.waitForSelector('.tree-eco-dock[data-eco-state="reading"]:not([hidden])');
   assert.equal(await dock.locator('[data-eco-loop]').isChecked(),true);
   await profile.selectOption('contrast');await frame.locator('[data-ax-tree-size-step="1"]').click();
   assert.equal(await size.inputValue(),'27');assert.equal(await dock.getAttribute('data-eco-state'),'reading');
   await exit.click();
   await page.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('.tree-table-frame.is-fullscreen'));
   assert.equal(await dock.getAttribute('data-eco-state'),'reading');
   await dock.locator('[data-eco-stop]').click();await page.waitForSelector('.tree-eco-dock:not([hidden])',{state:'hidden'});
   if(await loop.isChecked())await loop.uncheck();
   console.log('TTTOOLBAR01_ECO '+JSON.stringify({mode,active:true,repeat:true,profile:true,size:true,exit:true,syntheticPCM:true}));
  }
 // Misma sesión en apuntes, sin depender de voces instaladas en el agente.
 for(const path of ['apuntes-lengua','republica-y-guerra-civil']){
  await page.goto('http://127.0.0.1:4333/AstroXmind/aurora/'+path+'/');
  await page.waitForSelector('study-reader[data-initialized]');
  const studyDock=page.locator('.tree-eco-dock:visible');
  const start=page.locator('study-reader [data-all]');
  await start.click();
  await page.waitForSelector('.tree-eco-dock[data-eco-state="reading"]');
  await studyDock.locator('[data-eco-pause]').click();
  assert.equal(await studyDock.getAttribute('data-eco-state'),'paused');
  assert.equal(await page.evaluate(()=>window.ecoWorkerCount),1);
  assert.ok(await studyDock.locator('[data-sleep-select]').isVisible());
  if(path==='republica-y-guerra-civil'){
   const audio=page.locator('reading-sync audio');
   assert.equal(await page.locator('[data-use-recording]').isChecked(),false);
   await page.waitForFunction(()=>document.querySelector('reading-sync audio').readyState>0);
   await audio.evaluate(a=>a.play());
   await studyDock.waitFor({state:'hidden'});
   await start.click();
   assert.ok(await audio.evaluate(a=>a.paused));
  }
  await studyDock.locator('[data-eco-stop]').click();
  assert.ok(await page.locator('study-reader [data-sleep-select]').isVisible());
 }
 console.log('[ECO-AURORA] Piper con PCM sintético, temporizador, pausa y exclusión de MP3');
 }finally{await browser?.close();server.kill();}
});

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
 const touchPage=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await touchPage.goto('http://127.0.0.1:4329/AstroXmind/fuentes/piloto-layout-v2/?mode=normal');
 const mobileFrame=touchPage.locator('.tree-table-frame').first();
 const mobileExit=mobileFrame.locator('.tree-fullscreen');
 const mobileMenu=touchPage.locator('starlight-menu-button button');
 await mobileFrame.evaluate(frame=>{frame.requestFullscreen=()=>Promise.reject(new Error('Force mobile fullscreen fallback'));});
 assert.ok(await mobileMenu.isVisible());
 for(let attempt=0;attempt<2;attempt++){
   await mobileExit.tap();
   await touchPage.waitForSelector('.tree-table-frame.is-fullscreen');
   assert.equal(await mobileMenu.isVisible(),false,'site menu must disappear over the expanded table');
   assert.equal(await mobileFrame.locator('.tree-toggle-all').isVisible(),false);
   assert.ok((await mobileExit.boundingBox()).height>=44);
   await mobileExit.tap();
   await touchPage.waitForSelector('.tree-table-frame.is-fullscreen',{state:'detached'});
   assert.ok(await mobileMenu.isVisible());
 }
 await touchPage.waitForFunction(()=>document.querySelectorAll('.eco-selection-menu').length>0);
 for(const kind of ['markdown','table']){
 const result=await touchPage.evaluate(kind=>{
 const root=kind==='table'?document.querySelector('#ref-xm-layout-v2-010'):document.querySelector('.sl-markdown-content ol li');
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 while(node=walker.nextNode()){const el=node.parentElement;if(node.textContent.trim().length>12&&el.getBoundingClientRect().width>0&&!el.closest('button,a,[data-reading-ignore],[aria-hidden="true"],.tree-reading-controls,.tree-eco-dock,.eco-selection-menu,[data-tree-readable="false"]')&&(kind==='table'?!!el.closest('td[data-tree-key]'):!el.closest('astro-xmind-tree-table,header,nav')) )break;}
 if(!node)throw Error('Missing readable text for '+kind);
 const selection=getSelection(),range=document.createRange();range.setStart(node,0);range.setEnd(node,Math.min(12,node.length));selection.removeAllRanges();selection.addRange(range);
 const focus=document.activeElement;document.dispatchEvent(new Event('selectionchange'));
 const menu=document.querySelector('.eco-selection-menu[data-eco-touch]:not([hidden])');if(!menu)throw Error('Missing touch menu '+kind);
 const rect=menu.getBoundingClientRect();const e=new MouseEvent('contextmenu',{bubbles:true,cancelable:true});node.parentElement.dispatchEvent(e);
 return {focusKept:focus===document.activeElement,native:!e.defaultPrevented,x:rect.x,y:rect.y,right:rect.right,bottom:rect.bottom,height:innerHeight};
 },kind);
 assert.ok(result.focusKept&&result.native);assert.ok(result.x>=0&&result.right<=390&&result.y>result.height/2&&result.bottom<=result.height);
 await touchPage.locator('.eco-selection-menu[data-eco-touch]:not([hidden]) [data-eco-choice="close"]').tap();
 console.log('[ECO-TOUCH-01]',JSON.stringify({kind,...result}));
 }
 await touchPage.goto('http://127.0.0.1:4329/AstroXmind/laboratorio-dispositivo/');
 await touchPage.waitForFunction(()=>document.querySelector('[data-device-report]')?.textContent.includes('schemaVersion'));
 for(const [width,height] of [[1200,800],[800,1200]]){
 await touchPage.setViewportSize({width,height});await touchPage.waitForFunction(w=>JSON.parse(document.querySelector('[data-device-report]').textContent).capabilities.viewport.width===w,width);
 await touchPage.locator('[data-device-input]').tap();
 const report=JSON.parse(await touchPage.locator('[data-device-report]').textContent());assert.equal(report.capabilities.orientation,width>height?'landscape':'portrait');assert.ok(report.observedInput.includes('touch'));assert.equal(report.piper,null);assert.ok(await touchPage.locator('[data-device-export]').isVisible());
 console.log('[DEVICE-TCL-01]',JSON.stringify({width,height,orientation:report.capabilities.orientation,touch:true}));
 }
 await touchPage.close();
 // TCL-FIX: fresh landscape, no saved preferences, actual panel/content geometry.
 const freshTablet=await browser.newPage({viewport:{width:1049,height:535},hasTouch:true});
 await freshTablet.goto('http://127.0.0.1:4329/AstroXmind/fuentes/piloto-layout-v2/?mode=study');
 await freshTablet.waitForSelector('html[data-ax-tablet-landscape]');
 const leftFresh=freshTablet.locator('[data-desktop-tree-toggle]'),rightFresh=freshTablet.locator('[data-desktop-toc-toggle]');
 const geom=()=>freshTablet.evaluate(()=>{const r=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();const c=getComputedStyle(e);return {x:b.x,right:b.right,width:b.width,height:b.height,display:c.display,visibility:c.visibility};};return {left:r('[data-desktop-tree-panel]'),main:r('.main-pane'),right:r('.right-sidebar-container'),toc:r('.right-sidebar-panel .sl-container'),link:r('.right-sidebar-panel a')};});
 const bothFresh=await geom();assert.ok(bothFresh.left.width>0&&bothFresh.right.width>=190&&bothFresh.toc.width>0&&bothFresh.link?.width>0&&bothFresh.link?.height>0,JSON.stringify(bothFresh));assert.ok(bothFresh.right.x>=bothFresh.main.right-2&&bothFresh.right.right<=1050,JSON.stringify(bothFresh));
 await rightFresh.click();const noRight=await geom();assert.equal(noRight.right.width,0);assert.ok(noRight.main.width>bothFresh.main.width);assert.ok(noRight.left.width>0);
 await rightFresh.click();assert.ok((await geom()).toc.width>0);
 await leftFresh.click();const noLeft=await geom();assert.equal(noLeft.left.width,0);assert.ok(noLeft.right.width>0);
 await leftFresh.click();assert.ok((await geom()).left.width>0);
 const numeric=freshTablet.locator('[data-ax-tree-size]').first();await numeric.fill('21');await numeric.press('Enter');assert.equal(await numeric.inputValue(),'21');
 await freshTablet.locator('[data-ax-tree-size-step="1"]').first().click();assert.equal(await numeric.inputValue(),'22');
 await freshTablet.locator('[data-ax-tree-size-step="-1"]').first().click();assert.equal(await numeric.inputValue(),'21');
 await freshTablet.reload();assert.equal(await numeric.inputValue(),'21');
 console.log('[TCL-FIX-01/02/03]',JSON.stringify({bothFresh,noRight,noLeft,size:21}));
 await freshTablet.close();
 // DEVICE-TCL-02B: same instance across measured tablet rotation and persistent appearance.
 const tabletPage=await browser.newPage({viewport:{width:699,height:981},hasTouch:true});
 await tabletPage.goto('http://127.0.0.1:4329/AstroXmind/fuentes/piloto-layout-v2/');
 await tabletPage.waitForSelector('html[data-ax-tablet-portrait]');
 await tabletPage.waitForSelector('astro-xmind-tree-table[data-ready="true"]');
 const profile=tabletPage.locator('select[data-ax-tree-appearance]').first(), size=tabletPage.locator('[data-ax-tree-size]').first();
 await profile.selectOption('contrast');await size.fill('20');await size.dispatchEvent('change');
 assert.equal(await tabletPage.locator('html').getAttribute('data-ax-tree-appearance'),'contrast');
 await tabletPage.evaluate(()=>{window.axOriginalTable=document.querySelector('astro-xmind-tree-table');window.axOriginalState=window.axOriginalTable.captureReadingState();});
 await tabletPage.setViewportSize({width:1049,height:535});
 await tabletPage.waitForSelector('html[data-ax-tablet-landscape]');
 assert.equal(await tabletPage.evaluate(()=>window.axOriginalTable===document.querySelector('astro-xmind-tree-table')),true);
 assert.deepEqual(await tabletPage.evaluate(()=>window.axOriginalTable.captureReadingState().folded),await tabletPage.evaluate(()=>window.axOriginalState.folded));
 const rightToggle=tabletPage.locator('[data-desktop-toc-toggle]');
 await rightToggle.click();assert.equal(await rightToggle.getAttribute('aria-expanded'),'false');
 await tabletPage.setViewportSize({width:699,height:981});await tabletPage.waitForSelector('html[data-ax-tablet-portrait]');
 assert.equal(await tabletPage.locator('[data-ax-mobile-toc]').getAttribute('open'),null);
 await tabletPage.setViewportSize({width:1049,height:535});await tabletPage.waitForSelector('html[data-ax-tablet-landscape]');
 assert.equal(await rightToggle.getAttribute('aria-expanded'),'false');
 assert.equal(await tabletPage.evaluate(()=>window.axOriginalTable===document.querySelector('astro-xmind-tree-table')),true);
 await tabletPage.reload();await tabletPage.waitForSelector('html[data-ax-tree-appearance="contrast"]');
 assert.equal(await size.inputValue(),'20');await profile.selectOption('color');
 assert.equal(await tabletPage.locator('html').getAttribute('data-ax-tree-appearance'),'color');
 await tabletPage.setViewportSize({width:1536,height:900});
 await tabletPage.waitForFunction(()=>!document.documentElement.hasAttribute('data-ax-tablet-landscape'));

 // Exercise the real Eco controller and WebAudio with synthetic PCM instead of the Piper model.
 await tabletPage.addInitScript(()=>{
  const NativeWorker=window.Worker;
  window.Worker=class {
   constructor(url,options){if(!String(url).includes('piper-worker'))return new NativeWorker(url,options);}
   postMessage({id}) {
    const rate=16000,samples=rate*30,buffer=new ArrayBuffer(44+samples*2),v=new DataView(buffer);
    const str=(at,s)=>{for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i));};
    str(0,'RIFF');v.setUint32(4,buffer.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,samples*2,true);
    for(let i=0;i<samples;i++)v.setInt16(44+i*2,Math.round(1000*Math.sin(i*2*Math.PI*220/rate)),true);
    queueMicrotask(()=>this.onmessage?.({data:{id,buffer}}));
   }
   terminate(){}
  };
 });
 await tabletPage.setViewportSize({width:1049,height:535});
 await tabletPage.reload();
 await tabletPage.waitForSelector('astro-xmind-tree-table[data-ready="true"]');
 const leftToggle=tabletPage.locator('[data-desktop-tree-toggle]');
 if(await leftToggle.getAttribute('aria-expanded')==='true')await leftToggle.click();
 const activeTable=tabletPage.locator('astro-xmind-tree-table').first();
 await activeTable.locator('[data-tree-read="all"]').click();
 const dock=tabletPage.locator('.tree-eco-dock:not([hidden])');
 await tabletPage.waitForSelector('.tree-eco-dock[data-eco-state="reading"]:not([hidden])');
 await dock.locator('[data-eco-rate]').selectOption('1.25');
 await dock.locator('[data-eco-follow]').uncheck();
 await tabletPage.evaluate(()=>{window.axEcoTable=document.querySelector('astro-xmind-tree-table');window.axEcoDock=document.querySelector('.tree-eco-dock:not([hidden])');window.axEcoCell=document.querySelector('[data-tree-reading-active="true"]');});
 await tabletPage.evaluate(()=>{window.axEcoCell.scrollIntoView({block:'center',behavior:'instant'});});
 await tabletPage.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 for(const [width,height] of [[699,981],[1049,535]]){
  await tabletPage.setViewportSize({width,height});
  await tabletPage.waitForSelector(width===699?'html[data-ax-tablet-portrait]':'html[data-ax-tablet-landscape]');
  assert.equal(await tabletPage.evaluate(()=>window.axEcoTable===document.querySelector('astro-xmind-tree-table')&&window.axEcoDock===document.querySelector('.tree-eco-dock:not([hidden])')&&window.axEcoCell===document.querySelector('[data-tree-reading-active="true"]')),true);
  await tabletPage.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
  const geometry=await tabletPage.evaluate(()=>{const r=window.axEcoCell.getBoundingClientRect();const top=Math.max(0,...[...document.querySelectorAll('header.header,[data-ax-mobile-index-host] > nav')].map(e=>{const b=e.getBoundingClientRect();return b.height&&b.bottom>0?b.bottom:0;}));return {top:r.top,bottom:r.bottom,header:top,height:innerHeight};});
  assert.ok(geometry.bottom>geometry.header&&geometry.top<geometry.height,'active semantic cell remains in viewport '+JSON.stringify(geometry));
  console.log('[DEVICE-TCL-02C.3]',JSON.stringify({width,height,...geometry}));
  assert.equal(await dock.getAttribute('data-eco-state'),'reading');
  assert.equal(await dock.locator('[data-eco-rate]').inputValue(),'1.25');
 }
 assert.equal(await leftToggle.getAttribute('aria-expanded'),'false');
 assert.equal(await rightToggle.getAttribute('aria-expanded'),'false');
 await dock.locator('[data-eco-pause]').click();
 await tabletPage.setViewportSize({width:699,height:981});
 await tabletPage.waitForSelector('html[data-ax-tablet-portrait]');
 assert.equal(await dock.getAttribute('data-eco-state'),'paused');
 await dock.locator('[data-eco-stop]').click();
 // TCL-FONT-01: native fullscreen or fallback, shared component state, active Eco.
 await tabletPage.setViewportSize({width:1049,height:535});
 const frame=activeTable.locator('.tree-table-frame');
 const localProfile=frame.locator('select[data-ax-tree-appearance]'),localSize=frame.locator('[data-ax-tree-size]');
 assert.equal(await frame.locator(':scope > .ax-tree-appearance-controls').count(),1);
 await activeTable.locator('[data-tree-read="all"]').click();
 await tabletPage.waitForSelector('.tree-eco-dock[data-eco-state="reading"]:not([hidden])');
 await tabletPage.evaluate(()=>{window.axFontNode=document.querySelector('[data-tree-reading-active="true"]');});
 await frame.locator('.tree-fullscreen').click();
 await tabletPage.waitForFunction(()=>!!document.fullscreenElement||!!document.querySelector('.tree-table-frame.is-fullscreen'));
 const fullscreenMode=await tabletPage.evaluate(()=>document.fullscreenElement?'native':'fallback');
 assert.ok(await localProfile.isVisible()&&await localSize.isVisible());
 await localProfile.selectOption('contrast');await localSize.fill('23');await localSize.press('Enter');
 await frame.locator('[data-ax-tree-size-step="1"]').click();
 assert.equal(await localSize.inputValue(),'24');
 const synced=await tabletPage.evaluate(()=>[...document.querySelectorAll('input[data-ax-tree-size]')].every(e=>e.value==='24')&&[...document.querySelectorAll('select[data-ax-tree-appearance]')].every(e=>e.value==='contrast'));
 assert.ok(synced);assert.equal(await tabletPage.evaluate(()=>window.axFontNode===document.querySelector('[data-tree-reading-active="true"]')),true);
 assert.equal(await dock.getAttribute('data-eco-state'),'reading');
 await frame.locator('.tree-fullscreen').click();
 await tabletPage.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('.tree-table-frame.is-fullscreen'));
 assert.equal(await localSize.inputValue(),'24');assert.equal(await dock.getAttribute('data-eco-state'),'reading');
 // Force fallback separately even when native fullscreen is supported.
 await tabletPage.evaluate(()=>{const frame=document.querySelector('astro-xmind-tree-table .tree-table-frame');frame.requestFullscreen=()=>Promise.reject(new Error('TCL-FONT-01 forced fallback'));});
 await frame.locator('.tree-fullscreen').click();
 await tabletPage.waitForSelector('.tree-table-frame.is-fullscreen');
 const headerBlocked=await tabletPage.evaluate(()=>getComputedStyle(document.querySelector('header.header')).visibility==='hidden');
 assert.ok(headerBlocked,'fallback must suppress page header');
 assert.ok(await localProfile.isVisible()&&await localSize.isVisible());
 await localProfile.selectOption('color');
 await frame.locator('[data-ax-tree-size-step="-1"]').click();
 assert.equal(await localSize.inputValue(),'23');
 assert.equal(await dock.getAttribute('data-eco-state'),'reading');
 assert.equal(await tabletPage.evaluate(()=>window.axFontNode===document.querySelector('[data-tree-reading-active="true"]')),true);
 await frame.locator('.tree-fullscreen').click();
 await tabletPage.waitForFunction(()=>!document.querySelector('.tree-table-frame.is-fullscreen'));
 assert.equal(await tabletPage.evaluate(()=>getComputedStyle(document.querySelector('header.header')).visibility),'visible');
 assert.equal(await localSize.inputValue(),'23');
 await localProfile.selectOption('contrast');await localSize.fill('24');await localSize.press('Enter');
 console.log('[TCL-FONT-01-FALLBACK]',JSON.stringify({insideFrame:true,forcedFallback:true,eco:true}));
 await dock.locator('[data-eco-stop]').click();await tabletPage.reload();
 assert.equal(await localSize.inputValue(),'24');assert.equal(await localProfile.inputValue(),'contrast');
 console.log('[TCL-FONT-01]',JSON.stringify({insideFrame:true,fullscreenMode,shared:synced,persisted:true,eco:true}));
 console.log('[DEVICE-TCL-02C]',JSON.stringify({syntheticPCM:true,orientation:true,activeNode:true,paused:true,leftPreference:true,rightPreference:true}));
 await tabletPage.close();

 // ECO-MIXED-QA-01: compiled synthetic fixture, real adapters/controller/WebAudio.
 const mixed=await browser.newPage({viewport:{width:1536,height:900}});
 await mixed.addInitScript(()=>{
  const NativeWorker=window.Worker;
  window.axMixed={requests:[],pending:new Map(),hold:false,delay:0,states:[],diagnostics:[],starts:0,ends:0};
  const m=window.axMixed;
  m.workerCreations=0;m.workerTerminations=0;
  const realNow=Date.now.bind(Date);m.clockOffset=0;Date.now=()=>realNow()+m.clockOffset;
  m.failNext=false;
  document.addEventListener('astroxmind:eco-state',e=>{const d=e.detail;if(d.state==='reading')m.states.push({index:d.index,length:d.length,target:d.target?.tagName,table:[...document.querySelectorAll('astro-xmind-tree-table')].indexOf(d.target)});});
  window.addEventListener('astroxmind:component-diagnostic',e=>m.diagnostics.push(e.detail));
  window.Worker=class {
   constructor(url,options){if(!String(url).includes('piper-worker'))return new NativeWorker(url,options);m.workerCreations++;}
   postMessage({id,text}){
    m.requests.push(text);
    if(!navigator.onLine){queueMicrotask(()=>this.onerror?.({preventDefault(){}}));return;}
    if(m.failNext){m.failNext=false;queueMicrotask(()=>this.onmessage?.({data:{id,code:'TTS_PIPER_SYNTH_FAILED',message:'PRIVATE_SYNTHETIC_LIFECYCLE'}}));return;}
    const send=()=>{const rate=16000,samples=rate/4,buffer=new ArrayBuffer(44+samples*2),v=new DataView(buffer);
     const str=(at,s)=>{for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i));};
     str(0,'RIFF');v.setUint32(4,buffer.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,samples*2,true);
     for(let i=0;i<samples;i++)v.setInt16(44+i*2,Math.round(1000*Math.sin(i*2*Math.PI*220/rate)),true);
     this.onmessage?.({data:{id,buffer}});};
    if(m.hold)m.pending.set(id,send);else setTimeout(send,m.delay);
   }
   terminate(){m.workerTerminations++;}
  };
 });
 await mixed.goto('http://127.0.0.1:4329/AstroXmind/fuentes/banco-eco/?mode=study');
 const tables=mixed.locator('astro-xmind-tree-table');
 const readDoc=mixed.locator('[data-eco-markdown-controls] [data-tree-read="all"]');
 const liveDock=mixed.locator('.tree-eco-dock:not([hidden])');
 await mixed.waitForFunction(()=>document.querySelectorAll('astro-xmind-tree-table[data-ready="true"]').length===2&&!!document.querySelector('[data-eco-local-tree]'));
 const folds=()=>mixed.evaluate(()=>[...document.querySelectorAll('astro-xmind-tree-table')].map(t=>t.captureReadingState().folded));
 const initial=await folds();assert.ok(initial.every(f=>f.length>0));
 const clearStates=()=>mixed.evaluate(()=>{window.axMixed.states=[];window.axMixed.requests=[];});
 const states=()=>mixed.evaluate(()=>window.axMixed.states);
 const idle=()=>mixed.waitForFunction(()=>!document.querySelector('.tree-eco-dock:not([hidden])'),null,{timeout:30000});
 const reading=()=>mixed.waitForSelector('.tree-eco-dock[data-eco-state="reading"]:not([hidden])');
 const assertClean=async()=>{assert.deepEqual(await folds(),initial);assert.equal(await mixed.locator('[data-tree-reading-active],[data-eco-markdown-active],[data-eco-active]').count(),0);};
 const expected=[-1,-1,-1,0,0,0,0,-1,-1,1,1,1,-1,-1,-1];
 await readDoc.click();await reading();await idle();
 const full=await states();assert.deepEqual(full.map(s=>s.index),expected.map((_,i)=>i));assert.deepEqual(full.map(s=>s.table),expected);assert.ok(full.every(s=>s.length===15));await assertClean();
 // Invoke the public sidebar menu instead of an internal section-plan shortcut.
 await clearStates();
 const heading=mixed.locator('[data-eco-local-tree] button[data-eco-target-id]').filter({hasText:'Apartado de ensayo'}).first();
 await heading.click({button:'right'});
 await mixed.locator('[data-eco-sidebar-menu]:not([hidden]) [data-eco-choice="selected"]').click();
 await reading();await idle();
 const section=await states();assert.deepEqual(section.map(s=>s.table),expected.slice(1,-2));assert.ok(section.every(s=>s.length===12));await assertClean();
 // Native anchor and local fallback are distinct; fold/appearance cannot change them.
 const ids=await mixed.locator('[data-eco-local-tree] button[data-eco-target-id]').evaluateAll(nodes=>nodes.filter(n=>n.querySelector('[data-eco-representation-icon="treetable"]')).map(n=>({id:n.dataset.ecoTargetId,kind:n.dataset.ecoIdentity})));
 assert.equal(ids.length,2);assert.equal(ids[0].id,'Fuentes.BancoEco#ref-xm-eco-banco-a');assert.equal(ids[0].kind,'anchor');assert.equal(ids[1].kind,'local');assert.notEqual(ids[0].id,ids[1].id);
 // Hold an outstanding synthesis and cancel: late worker response must not restore audio.
 await clearStates();await mixed.evaluate(()=>{window.axMixed.hold=true;});
 await readDoc.click();await mixed.waitForFunction(()=>window.axMixed.pending.size>0);
 assert.equal(await liveDock.getAttribute('aria-busy'),'true');
 await liveDock.locator('[data-eco-stop]').click();await idle();
 await mixed.evaluate(()=>{const m=window.axMixed;m.hold=false;for(const send of m.pending.values())send();m.pending.clear();});
 await mixed.waitForTimeout(400);assert.equal((await states()).length,0);await assertClean();
 // Hold a manual seek to a non-prefetched target and verify the loading indicator.
 await clearStates();await mixed.evaluate(()=>{window.axMixed.delay=60;});
 await readDoc.click();await reading();
 await mixed.evaluate(()=>{window.axMixed.hold=true;});
 const afterSecond=mixed.locator('.sl-markdown-content p').filter({hasText:'Después de la segunda tabla.'});
 await afterSecond.click();
 await mixed.waitForFunction(()=>document.querySelector('.tree-eco-dock:not([hidden])')?.dataset.ecoState==='seeking'&&window.axMixed.pending.size>0);
 assert.equal(await liveDock.getAttribute('aria-busy'),'true');
 await mixed.evaluate(()=>{const m=window.axMixed;m.hold=false;for(const send of m.pending.values())send();m.pending.clear();});
 await mixed.waitForFunction(()=>window.axMixed.states.some(s=>s.index===12&&s.length===15));
 await liveDock.locator('[data-eco-stop]').click();await idle();await assertClean();
 // Switch from mixed playback inside table one to an independent table-two session.
 await clearStates();await mixed.evaluate(()=>{window.axMixed.delay=0;});
 await readDoc.click();await mixed.waitForFunction(()=>window.axMixed.states.some(s=>s.table===0));
 await tables.nth(1).locator('[data-tree-read="all"]').click();
 await mixed.waitForFunction(()=>window.axMixed.states.some(s=>s.length===3&&s.index===0));
 assert.equal(await liveDock.count(),1);
 await idle();await assertClean();
 console.log('[ECO-MIXED-QA-01]',JSON.stringify({order:full.length,section:section.length,identity:true,cancel:true,seeking:true,switch:true,restored:true,syntheticPCM:true}));

 // TT065-AUTO-AUDIT: genuine cross-representation clicks while paused.
 await clearStates();await readDoc.click();await reading();
 await liveDock.locator('[data-eco-pause]').click();
 await mixed.waitForFunction(()=>document.querySelector('.tree-eco-dock:not([hidden])')?.dataset.ecoState==='paused');
 const beforeTable=mixed.locator('.sl-markdown-content p').filter({hasText:'Antes de la tabla:'});
 await beforeTable.click();
 await mixed.waitForFunction(()=>[...document.querySelectorAll('[data-eco-markdown-active]')].some(n=>n.textContent.includes('Antes de la tabla:')));
 const rootCell=tables.first().locator('td[data-tree-key]').filter({hasText:'Primera tabla'}).first();
 await rootCell.click();
 await mixed.waitForFunction(()=>[...document.querySelectorAll('[data-tree-reading-active]')].some(n=>n.textContent.includes('Primera tabla')));
 await afterSecond.click();
 await mixed.waitForFunction(()=>[...document.querySelectorAll('[data-eco-markdown-active]')].some(n=>n.textContent.includes('Después de la segunda tabla.')));
 assert.equal(await liveDock.getAttribute('data-eco-state'),'paused');
 await liveDock.locator('[data-eco-pause]').click();
 await mixed.waitForFunction(()=>window.axMixed.states.some(s=>s.index===12&&s.length===15));
 await liveDock.locator('[data-eco-stop]').click();await idle();await assertClean();
 // Independent table from the real sidebar contextual menu.
 await clearStates();
 const tableEntry=mixed.locator('[data-eco-local-tree] button[data-eco-target-id]').filter({hasText:'Primera tabla'}).first();
 await tableEntry.click({button:'right'});
 await mixed.locator('[data-eco-sidebar-menu]:not([hidden]) [data-eco-choice="selected"]').click();
 await reading();await idle();
 const tableOnly=await states();assert.equal(tableOnly.length,4);assert.ok(tableOnly.every(s=>s.table===0&&s.length===4));
 await assertClean();
 console.log('[TT065-AUTO-AUDIT]',JSON.stringify({crossRepresentation:true,paused:true,resume:true,sidebarTable:true,restored:true,syntheticPCM:true}));

 // ECO-LIFECYCLE-01: actual Eco deadline with wall-clock advance, no shortened production timer.
 await clearStates();await mixed.evaluate(()=>{window.axMixed.delay=0;});
 await readDoc.click();await reading();
 await liveDock.locator('[data-eco-sleep]').selectOption('5');
 assert.equal(await liveDock.locator('[data-eco-countdown]').textContent(),'5:00');
 await mixed.evaluate(()=>{window.axMixed.clockOffset+=301000;});
 await idle();await assertClean();
 assert.ok(await mixed.evaluate(()=>window.axMixed.diagnostics.some(d=>d.code==='USER_CANCELLED'&&d.outcome==='cancelled')));
 await mixed.evaluate(()=>{window.axMixed.clockOffset=0;window.axMixed.diagnostics=[];window.axMixed.failNext=true;});
 // Induced Piper synthesis error must clean UI and report only registered codes.
 await readDoc.click();await mixed.waitForSelector('.tree-eco-dock[data-eco-state="error"]:not([hidden])');
 await assertClean();
 assert.ok(await mixed.evaluate(()=>window.axMixed.diagnostics.some(d=>d.code==='TTS_PIPER_SYNTH_FAILED'&&d.outcome==='error')));
 await mixed.evaluate(()=>document.dispatchEvent(new CustomEvent('astroxmind:open-diagnostics')));
 const report=JSON.parse(await mixed.locator('[data-ax-diagnostics] dialog textarea').inputValue());
 assert.ok(report.events.some(e=>e.phase==='lectura.audio'&&e.code==='TTS_PIPER_SYNTH_FAILED'&&e.outcome==='error'));
 assert.doesNotMatch(JSON.stringify(report),/PRIVATE_SYNTHETIC_LIFECYCLE|Antes de la tabla|http:\/\/127\.0\.0\.1|Bearer/);
 const allowed=new Set(['phase','outcome','elapsedMs','operation','durationMs','session','kind','code','type']);
 assert.ok(report.events.every(e=>Object.keys(e).every(k=>allowed.has(k))));
 await mixed.locator('[data-diagnostics-close]').click();
 // Recovery on retry; stop and restart, then navigate and return with no stale session.
 await clearStates();await readDoc.click();await reading();
 await liveDock.locator('[data-eco-stop]').click();await idle();await assertClean();
 await clearStates();await readDoc.click();await reading();
 await mixed.goto('http://127.0.0.1:4329/AstroXmind/fuentes/piloto-layout-v2/?mode=study');
 await mixed.waitForSelector('astro-xmind-tree-table[data-ready="true"]');
 assert.equal(await mixed.locator('.tree-eco-dock:not([hidden]),[data-tree-reading-active],[data-eco-markdown-active]').count(),0);
 await mixed.goBack();await mixed.waitForFunction(()=>document.querySelectorAll('astro-xmind-tree-table[data-ready="true"]').length===2);
 await idle();await assertClean();
 await mixed.evaluate(()=>{window.axMixed.hold=true;});
 await readDoc.click();await mixed.waitForFunction(()=>window.axMixed.pending.size>0);
 await mixed.reload();await mixed.waitForFunction(()=>document.querySelectorAll('astro-xmind-tree-table[data-ready="true"]').length===2);
 await idle();await assertClean();
 console.log('[ECO-LIFECYCLE-01]',JSON.stringify({timerDeadline:true,diagnosticError:true,sanitizedReport:true,retry:true,navigation:true,reload:true,syntheticPCM:true}));

 // ECO-IDENTITY-01: actual compiled UI identities remain stable after folding and a view change.
 const identityRows=()=>mixed.locator('[data-eco-local-tree] button[data-eco-target-id]').evaluateAll(nodes=>nodes.filter(n=>n.querySelector('[data-eco-representation-icon="treetable"]')).map(n=>({id:n.dataset.ecoTargetId,kind:n.dataset.ecoIdentity})));
 await mixed.waitForFunction(()=>document.querySelectorAll('[data-eco-local-tree] [data-eco-representation-icon="treetable"]').length===2);
 assert.deepEqual(await identityRows(),ids);
 const foldButton=tables.first().locator('.tree-toggle').first();
 await foldButton.click();assert.deepEqual(await identityRows(),ids);
 await foldButton.click();await assertClean();
 await mixed.goto('http://127.0.0.1:4329/AstroXmind/fuentes/banco-eco/?mode=normal');
 await mixed.waitForFunction(()=>document.querySelectorAll('astro-xmind-tree-table[data-ready="true"]').length===2&&document.querySelectorAll('[data-eco-local-tree] [data-eco-representation-icon="treetable"]').length===2);
 assert.deepEqual(await identityRows(),ids);
 // Offline cold worker failure: Chromium offline flag + synthetic worker onerror.
 // This exercises real player cleanup, not real ONNX download or network infrastructure.
 await mixed.context().setOffline(true);
 try{
  await readDoc.click();
  await mixed.waitForSelector('.tree-eco-dock[data-eco-state="error"]:not([hidden])');
  assert.equal(await mixed.locator('[data-tree-reading-active],[data-eco-markdown-active],[data-eco-active]').count(),0);
  assert.ok(await mixed.evaluate(()=>!navigator.onLine&&window.axMixed.workerCreations===1&&window.axMixed.workerTerminations===1&&window.axMixed.diagnostics.some(d=>d.code==='TTS_PIPER_LOAD_FAILED'&&d.outcome==='error')));
  assert.equal((await states()).length,0);
 }finally{await mixed.context().setOffline(false);}
 await mixed.waitForFunction(()=>navigator.onLine);
 await readDoc.click();await reading();
 assert.equal(await mixed.evaluate(()=>window.axMixed.workerCreations),2);
 await liveDock.locator('[data-eco-stop]').click();await idle();await assertClean();
 console.log('[ECO-IDENTITY-01]',JSON.stringify({stableAcrossView:true,foldStable:true,anchorLocal:true,offlineFlag:true,workerFailure:true,workerRecreated:true,syntheticPCM:true}));

 // ECO-PREVIEW-02: actual editor, no credentials or real GitHub writes.
 const writes=[];
 await mixed.route('https://api.github.com/**',async route=>{
  if(!['GET','HEAD','OPTIONS'].includes(route.request().method()))writes.push(route.request().method());
  await route.abort();
 });
 await mixed.goto('http://127.0.0.1:4329/AstroXmind/fuentes/banco-eco/?mode=study');
 const ed=mixed.locator('[data-wiki-editor]'),workspace=ed.locator('[data-editor-workspace]'),input=workspace.locator('.editor-source textarea'),preview=workspace.locator('[data-editor-result]');
 const published=mixed.locator('eco-markdown-reader .sl-markdown-content astro-xmind-tree-table').first();
 await mixed.waitForFunction(()=>document.querySelector('eco-markdown-reader astro-xmind-tree-table[data-ready="true"]'));
 const publishedPlan=await published.getAttribute('data-tree-reading-plan');
 const publishedFold=await published.evaluate(t=>t.captureReadingState().folded);
 const openEditor=async()=>{await ed.locator('[data-page-actions] summary').click();await ed.locator('[data-editor-open]').click();await workspace.waitFor({state:'visible'});};
 const local=preview.locator('astro-xmind-tree-table').first();
 const localRead=local.locator('[data-tree-read="all"]');
 const releasePending=()=>mixed.evaluate(()=>{const m=window.axMixed;m.hold=false;for(const send of m.pending.values())send();m.pending.clear();});
 const verifyPublished=async()=>{assert.equal(await published.getAttribute('data-tree-reading-plan'),publishedPlan);assert.deepEqual(await published.evaluate(t=>t.captureReadingState().folded),publishedFold);assert.equal(await published.locator('[data-tree-reading-active]').count(),0);assert.deepEqual(writes,[]);};
 const noResidual=async()=>{await idle();assert.equal(await mixed.locator('[data-tree-reading-active],[data-eco-markdown-active],[data-eco-active]').count(),0);await verifyPublished();};
 await openEditor();await local.waitFor();
 const originalSource=await input.inputValue();
 const changed=originalSource.replace('Primera tabla','Primera tabla LOCAL PREVIEW');
 assert.notEqual(changed,originalSource);
 await input.fill(changed);
 await mixed.waitForFunction(()=>document.querySelector('[data-editor-result] astro-xmind-tree-table')?.getAttribute('data-tree-reading-plan')?.includes('LOCAL PREVIEW'));
 assert.equal(await ed.locator('[data-pat-save]').isDisabled(),true);
 const beforeFold=await local.evaluate(t=>t.captureReadingState().folded);
 await local.locator('.tree-toggle').first().click();assert.notDeepEqual(await local.evaluate(t=>t.captureReadingState().folded),beforeFold);await verifyPublished();
 await local.locator('.tree-toggle').first().click();assert.deepEqual(await local.evaluate(t=>t.captureReadingState().folded),beforeFold);
 await clearStates();await mixed.evaluate(()=>{window.axMixed.hold=true;});
 await localRead.click();await mixed.waitForFunction(()=>window.axMixed.pending.size>0);
 assert.ok(await mixed.evaluate(()=>window.axMixed.requests.some(s=>s.includes('LOCAL PREVIEW'))));
 assert.equal(await workspace.locator('.tree-eco-dock:not([hidden])').count(),1);
 // Rebuilding an edited table cancels a held synthesis and permits subsequent reading.
 await input.fill(changed.replace('LOCAL PREVIEW','LOCAL REBUILT'));
 await mixed.waitForFunction(()=>document.querySelector('[data-editor-result] astro-xmind-tree-table')?.getAttribute('data-tree-reading-plan')?.includes('LOCAL REBUILT'));
 await releasePending();await mixed.waitForTimeout(400);assert.equal((await states()).length,0);await noResidual();
 // Re-rendering a cached (unchanged) table must not remove reading controls.
 await workspace.locator('[data-editor-view="result"]').click();
 await workspace.locator('[data-editor-view="split"]').click();
 assert.equal(await localRead.count(),1);
 await clearStates();await localRead.click();await reading();
 assert.ok(await mixed.evaluate(()=>window.axMixed.requests.some(s=>s.includes('LOCAL REBUILT'))));
 await liveDock.locator('[data-eco-stop]').click();await noResidual();
 assert.deepEqual(await local.evaluate(t=>t.captureReadingState().folded),beforeFold);
 // Normal close during held synthesis; late response remains inert.
 await clearStates();await mixed.evaluate(()=>{window.axMixed.hold=true;});
 await localRead.click();await mixed.waitForFunction(()=>window.axMixed.pending.size>0);
 mixed.once('dialog',d=>d.accept());await ed.locator('[data-editor-close]').click();
 await workspace.waitFor({state:'hidden'});await releasePending();await mixed.waitForTimeout(400);assert.equal((await states()).length,0);await noResidual();
 // Preserve textarea Escape-to-Tab contract; native dialog Escape from close control.
 await openEditor();await localRead.waitFor();await clearStates();await mixed.evaluate(()=>{window.axMixed.hold=true;});
 await localRead.click();await mixed.waitForFunction(()=>window.axMixed.pending.size>0);
 await input.focus();await input.press('Escape');
 assert.equal(await workspace.evaluate(el=>el.open),true,'textarea Escape is reserved for keyboard navigation');
 assert.equal(await liveDock.getAttribute('data-eco-state'),'loading');
 const closeControl=ed.locator('[data-editor-close]');await closeControl.focus();
 mixed.once('dialog',d=>d.accept());await closeControl.press('Escape');
 await workspace.waitFor({state:'hidden'});await releasePending();await mixed.waitForTimeout(400);assert.equal((await states()).length,0);await noResidual();
 assert.equal(await preview.locator('astro-xmind-tree-table').count(),0);
 assert.equal(await input.inputValue(),changed.replace('LOCAL PREVIEW','LOCAL REBUILT'));
 console.log('[ECO-PREVIEW-02]',JSON.stringify({unsaved:true,independentFold:true,rebuild:true,cachedReconnect:true,normalClose:true,escapeClose:true,lateCancel:true,noWrites:true,syntheticPCM:true}));
 // Misma sesión en apuntes, sin depender de voces instaladas en el agente.
 for(const path of ['apuntes-lengua','republica-y-guerra-civil']){
  await mixed.goto('http://127.0.0.1:4329/AstroXmind/aurora/'+path+'/');
  await mixed.waitForSelector('study-reader[data-initialized]');
  const studyDock=mixed.locator('.tree-eco-dock:visible');
  const start=mixed.locator('study-reader [data-all]');
  await start.click();
  await mixed.waitForSelector('.tree-eco-dock[data-eco-state="reading"]');
  await studyDock.locator('[data-eco-pause]').click();
  assert.equal(await studyDock.getAttribute('data-eco-state'),'paused');
  assert.equal(await mixed.evaluate(()=>window.axMixed.workerCreations),1);
  assert.ok(await studyDock.locator('[data-sleep-select]').isVisible());
  if(path==='republica-y-guerra-civil'){
   const audio=mixed.locator('reading-sync audio');
   assert.equal(await mixed.locator('[data-use-recording]').isChecked(),false);
   await mixed.waitForFunction(()=>document.querySelector('reading-sync audio').readyState>0);
   await audio.evaluate(a=>a.play());
   await studyDock.waitFor({state:'hidden'});
   await start.click();
   assert.ok(await audio.evaluate(a=>a.paused));
  }
  await studyDock.locator('[data-eco-stop]').click();
  assert.ok(await mixed.locator('study-reader [data-sleep-select]').isVisible());
 }
 console.log('[ECO-AURORA] Piper con PCM sintético, temporizador, pausa y exclusión de MP3');
 await mixed.close();
 // SEM-VIS-02: actual published Art69 contextual editor, no GitHub credentials.
 const sem=await browser.newPage();
 for(const width of [1280,1618,1920]){
  await sem.setViewportSize({width,height:900});await sem.goto('http://127.0.0.1:4329/AstroXmind/fuentes/legislacion/000_constitucion-1978/0820-articulo-069/?mode=study');
  const editor=sem.locator('[data-wiki-editor]'),ws=editor.locator('[data-editor-workspace]'),panel=ws.locator('[data-semantic-panel]');
  await sem.locator('eco-markdown-reader [data-semantic-table-button]').click();await panel.waitFor({state:'visible'});
  assert.equal(await ws.locator('.editor-panels').isVisible(),false);assert.equal(await ws.locator('.workspace-tools').isVisible(),false);
  assert.equal(await panel.locator('[data-semantic-fidelity]').textContent(),'Literal coincide');
  const boxes=await panel.evaluate(p=>{const b=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height};};return {panel:b(p),head:b(p.querySelector('.semantic-heading')),columns:[...p.querySelector('.semantic-columns').children].map(b),preview:b(p.querySelector('[data-semantic-live]'))};});
  assert.ok(boxes.columns.every(c=>c.y>=boxes.head.bottom-1&&c.height>200&&c.right<=width+1&&c.bottom<=900+1),JSON.stringify(boxes));assert.ok(boxes.preview.height>200);assert.equal(await panel.locator('[data-semantic-original]').getAttribute('readonly'),'');
  await panel.locator('[data-semantic-close]').click();assert.equal(await panel.isVisible(),false);assert.equal(await ws.locator('.editor-panels').isVisible(),true);await ws.locator('[data-editor-close]').click();await ws.waitFor({state:'hidden'});
 }
 console.log('[SEM-VIS-02] exclusive workspace, literal, geometry and restored editor OK');await sem.close();

 }finally{await browser?.close();server.kill();}
});

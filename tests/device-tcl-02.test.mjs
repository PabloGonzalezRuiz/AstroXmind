import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const config=JSON.parse(readFileSync(new URL('../config/profiles/device-tcl.json',import.meta.url),'utf8'));
function luminance(hex){const c=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2];}
function validate(p){assert.equal(p.foreground,'#ffffff');assert.equal(p.levels.length,5);let prev=-1;for(const c of p.levels){assert.match(c,/^#[0-9a-f]{6}$/);assert.equal(c.slice(1,3),c.slice(3,5));assert.equal(c.slice(3,5),c.slice(5,7));const l=luminance(c);assert.ok(l>prev);assert.ok(1.05/(l+.05)>=p.minimumContrast);prev=l;}}
test('DEVICE-TCL-02: paleta neutra creciente y contraste mínimo',()=>validate(config.profiles.contrast));
test('DEVICE-TCL-02: rechaza fondo insuficiente',()=>assert.throws(()=>validate({...config.profiles.contrast,levels:[...config.profiles.contrast.levels.slice(0,-1),'#aaaaaa']})));
test('DEVICE-TCL-02: contrato vertical y horizontal independiente',()=>{assert.deepEqual(config.profiles.tablet.portrait,{mode:'study',left:false,right:false});assert.equal(config.profiles.tablet.landscape.left,true);});
test('DEVICE-TCL-02: perfil de color y tipografía local',()=>{const p=config.profiles.color;assert.equal(p.levels.length,5);assert.equal(p.borders.length,5);for(const c of p.levels)assert.ok(1.05/(luminance(c)+.05)>=p.minimumContrast);assert.deepEqual(config.typography.family,['Segoe UI','Roboto','system-ui','sans-serif']);assert.equal(config.typography.normalWeight,400);assert.equal(config.typography.boldWeight,700);assert.equal(config.overflowDepth,'clamp');});

test('DEVICE-TCL-02A: perfil opt-in no reemplaza DOM ni recarga',()=>{const source=readFileSync(new URL('../examples/astro-component-lab/src/components/tree-appearance.mjs',import.meta.url),'utf8');assert.match(source,/localStorage.setItem/);assert.match(source,/normalizeAppearance/);assert.doesNotMatch(source,/replaceWith|location.assign|location.reload/);const css=readFileSync(new URL('../examples/astro-component-lab/src/components/tree-table.css',import.meta.url),'utf8');assert.match(css,/--ax-tree-bg-4/);assert.match(css,/--ax-tree-size/);});

test('DEVICE-TCL-02B: orientation uses media changes, not navigation',()=>{const source=readFileSync(new URL('../src/lib/desktop-tree-toggle.mjs',import.meta.url),'utf8');assert.match(source,/orientation:portrait/);assert.match(source,/data-ax-tablet-landscape/);assert.doesNotMatch(source,/location.assign|replaceWith|location.reload/);});

import {installRotationAnchor} from '../src/lib/desktop-tree-toggle.mjs';
test('DEVICE-TCL-02C.4: cleanup tolerates absent cancelAnimationFrame and pending callbacks',()=>{let callback;const listeners=new Map();const media={matches:true,addEventListener(){},removeEventListener(){}};const win={matchMedia:()=>media,requestAnimationFrame:fn=>{callback=fn;return 1;},addEventListener(){},removeEventListener(){}};const doc={defaultView:win,addEventListener:(name,fn)=>listeners.set(name,fn),removeEventListener:name=>listeners.delete(name),querySelectorAll:()=>{throw Error('disposed callback accessed DOM');}};const cleanup=installRotationAnchor(doc);cleanup();assert.equal(listeners.size,0);assert.doesNotThrow(()=>callback());});

test('TCL-FIX-01: numeric stepper has explicit touch controls',()=>{const source=readFileSync(new URL('../examples/astro-component-lab/src/components/tree-appearance.mjs',import.meta.url),'utf8');assert.match(source,/size.type='number'/);assert.match(source,/axTreeSizeStep/);assert.match(source,/Math.max\(14,Math.min\(28,store.state.size\+delta\)\)/);});

test('TCL-FONT-01: appearance controls mount in frame and use one document store',()=>{const source=readFileSync(new URL('../examples/astro-component-lab/src/components/tree-appearance.mjs',import.meta.url),'utf8');assert.match(source,/new WeakMap/);assert.match(source,/frame.insertBefore\(bar/);assert.match(source,/data-reading-ignore/);assert.doesNotMatch(source,/tables\(\)\[0\]\.before/);});

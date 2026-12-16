import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projectTreeTableForAstro,restoreTreeTableFromAstro } from '../scripts/tt05-bridge.mjs';

const source=new Uint8Array([5]);
const core={
  exportNativeTreeTablePmd:()=>({pmd:'bound',markdown:'- Root [numbering=none; id=ref-xm-root]\n  - 1\\. Texto [numbering=none; id=ref-xm-child]',nodes:[{id:'r',referenceId:'ref-xm-root'},{id:'a',referenceId:'ref-xm-child'}],diagnostics:[]}),
  editNativeTreeTablePmd:(pmd,edits)=>JSON.stringify({pmd,edits}),
  restoreNativeTreeTablePmd:(bytes)=>bytes,
};
test('TT05: Astro renderer keeps identity and translates only supported edits to bound PMD',()=>{
  const baseline=projectTreeTableForAstro(core,source,'s','r');
  assert.deepEqual(restoreTreeTableFromAstro(core,source,'s','r',baseline.mdx).edits,[]);
  const edited=baseline.mdx.replace('Texto [numbering=none','Cambiado [numberingOrigin=original; numbering=none');
  assert.deepEqual(restoreTreeTableFromAstro(core,source,'s','r',edited).edits,[{id:'a',title:'1. Cambiado',original:true}]);
  assert.throws(()=>restoreTreeTableFromAstro(core,source,'s','r',baseline.mdx.replace('ref-xm-child','ref-xm-root')),/duplicado|IDENTITY/);
  assert.throws(()=>restoreTreeTableFromAstro(core,source,'s','r',baseline.mdx.replace('Texto [','**Texto** [')),/RICH_TITLE/);
  assert.throws(()=>restoreTreeTableFromAstro(core,source,'s','r',baseline.mdx.replace('Texto [numbering=none','Texto [numbering=arabic')),/UNSUPPORTED_EDIT/);
});

test('TT-WRAP: edited breaks become native LF without changing identity',()=>{
  const multiline={...core,exportNativeTreeTablePmd:()=>{const p=core.exportNativeTreeTablePmd();return {...p,markdown:p.markdown.replace('Texto [','Texto<br />original<br />final [')};}};
  const baseline=projectTreeTableForAstro(multiline,source,'s','r');
  assert.deepEqual(restoreTreeTableFromAstro(multiline,source,'s','r',baseline.mdx).edits,[]);
  const edited=baseline.mdx.replace('Texto<br />original<br />final','Texto unido<br />salto añadido');
  const result=restoreTreeTableFromAstro(multiline,source,'s','r',edited);
  assert.deepEqual(result.edits,[{id:'a',title:'1. Texto unido\nsalto añadido'}]);
  assert.deepEqual(JSON.parse(result.pmd).edits,result.edits);
  assert.throws(()=>restoreTreeTableFromAstro(multiline,source,'s','r',edited.replace('Texto unido','**Texto unido**')),/RICH_TITLE/);
});

test('TT05: una referencia sustituida no permite guardar ni divulgar la identidad',async()=>{
  const {createDiagnostics,sanitizeDiagnosticReport}=await import('../src/lib/diagnostics.mjs');
  const log=createDiagnostics();
  const baseline=projectTreeTableForAstro(core,source,'s','r');
  const altered=baseline.mdx.replace('ref-xm-child','ref-xm-foreign');
  let writes=0;
  const guarded={...core,restoreNativeTreeTablePmd(){writes++;}};
  assert.throws(()=>restoreTreeTableFromAstro(guarded,source,'s','r',altered),error=>{
    log.record('xmind.export','error',error);
    return error.message.startsWith('TT05_ASTRO_IDENTITY');
  });
  assert.equal(writes,0);
  const report=sanitizeDiagnosticReport(log.report());
  assert.equal(report.events[0].code,'TT05_ASTRO_IDENTITY');
  assert.doesNotMatch(JSON.stringify(report),/ref-xm-|Texto|identidad|nodo/);
});

test('TT05 valida el vínculo original incluso si el MDX no ha cambiado',()=>{
  const {mdx}=projectTreeTableForAstro(core,source,'s','r');
  const original=core.exportNativeTreeTablePmd();
  original.nodes[1].referenceId='ref-xm-foreign';
  const invalid={...core,exportNativeTreeTablePmd:()=>original,restoreNativeTreeTablePmd:()=>assert.fail()};
  assert.throws(()=>restoreTreeTableFromAstro(invalid,source,'s','r',mdx),/TT05_ASTRO_IDENTITY/);
});

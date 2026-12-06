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

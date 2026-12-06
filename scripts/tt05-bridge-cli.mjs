import { readFileSync,writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { projectTreeTableForAstro,restoreTreeTableFromAstro } from './tt05-bridge.mjs';

const [mode,corePath,source,sheetId,rootId,target,editedMdx]=process.argv.slice(2);
if(!['export','restore'].includes(mode)||!corePath||!source||!sheetId||!rootId||!target||(mode==='restore'&&!editedMdx)){
  console.error('Uso: node scripts/tt05-bridge-cli.mjs export <core-api.js> <original.xmind> <sheetId> <rootId> <prefijo-salida>');
  console.error('     node scripts/tt05-bridge-cli.mjs restore <core-api.js> <original.xmind> <sheetId> <rootId> <prefijo-salida> <editado.mdx>');
  process.exitCode=2;
}else{
  // Only an explicitly supplied local, trusted compiled core is imported.
  const core=await import(pathToFileURL(resolve(corePath)).href);
  const bytes=readFileSync(source);
  if(mode==='export'){
    const result=projectTreeTableForAstro(core,bytes,sheetId,rootId);
    writeFileSync(target+'.pmd.md',result.pmd,{flag:'wx'});
    writeFileSync(target+'.mdx',result.mdx,{flag:'wx'});
    console.log(JSON.stringify({nodes:result.nodes.length,diagnostics:result.diagnostics},null,2));
  }else{
    const result=restoreTreeTableFromAstro(core,bytes,sheetId,rootId,readFileSync(editedMdx,'utf8'));
    writeFileSync(target+'.xmind',result.bytes,{flag:'wx'});
    writeFileSync(target+'.pmd.md',result.pmd,{flag:'wx'});
    console.log(JSON.stringify({edits:result.edits},null,2));
  }
}

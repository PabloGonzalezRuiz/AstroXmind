import { splitEditorMdx, treeProperties } from '../src/lib/wiki-editor-mdx.mjs';
import { renderEditorMarkdown } from '../src/lib/wiki-editor.mjs';
import { buildTreeTableRows } from '../examples/astro-component-lab/src/components/tree-table-model.ts';
import { parse } from 'node-html-parser';

const path='src/examples/tree-table/tt05-private.mdx';
const opening='<TreeTable profile="study" numbering="path" collapsible="true">';
const importLine='import TreeTable from "../../../examples/astro-component-lab/src/components/TreeTable.astro";';
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

export function projectTreeTableForAstro(core,bytes,sheetId,rootId){
  const native=core.exportNativeTreeTablePmd(bytes,sheetId,rootId);
  const mdx=`${importLine}\n\n${opening}\n\n${native.markdown}\n\n</TreeTable>\n`;
  inspect(mdx);
  return {...native,mdx};
}

function inspect(mdx){
  if(mdx.trimStart().startsWith('---'))throw Error('TT05_ASTRO_SCOPE');
  const {imports,parts}=splitEditorMdx(mdx,path);
  const trees=parts.filter(p=>p.tree);
  if(imports.length!==1||imports[0]!==importLine||trees.length!==1||trees[0].unclosed||parts.some(p=>!p.tree&&(p.markdown===undefined||p.markdown.trim())))throw Error('TT05_ASTRO_SCOPE');
  const tree=trees[0],props=treeProperties(tree.opening);
  const inspection=new Map();
  const cells=buildTreeTableRows(renderEditorMarkdown(tree.markdown),props,inspection).flat().sort((a,b)=>Number(a.key)-Number(b.key));
  return {props,cells,inspection};
}

// Binding is to the original archive, never to a row index or a title.
// Only text and original-origin edits are supported. Other changes reject.
export function restoreTreeTableFromAstro(core,bytes,sheetId,rootId,mdx){
  const original=projectTreeTableForAstro(core,bytes,sheetId,rootId);
  const before=inspect(original.mdx),after=inspect(mdx);
  if(!same(before.props,after.props)||before.cells.length!==after.cells.length||before.cells.length!==original.nodes.length)throw Error('TT05_ASTRO_TOPOLOGY');
  const edits=[];
  for(const [i,cell] of after.cells.entries()){
    const base=before.cells[i],binding=original.nodes[i];
    if(cell.referenceId!==binding.referenceId||base.referenceId!==binding.referenceId)throw Error(`TT05_ASTRO_IDENTITY: nodo ${i+1}; se esperaba id=${binding.referenceId}${cell.referenceId?`, encontrado ${cell.referenceId}`:' (referencia ausente)'}. Conserva la anotación del nodo.`);
    if(cell.parent!==base.parent||cell.level!==base.level)throw Error(`TT05_ASTRO_IDENTITY: cambió la jerarquía del nodo ${binding.referenceId}.`);
    const declared=model=>Object.fromEntries(Object.entries(model.properties).filter(([k,p])=>p.explicit&&k!=='numberingOrigin').map(([k,p])=>[k,p.value]));
    if(!same(declared(before.inspection.get(base.key)),declared(after.inspection.get(cell.key))))throw Error('TT05_ASTRO_UNSUPPORTED_EDIT');
    const oldHtml=base.originalLabelHtml??base.labelHtml,newHtml=cell.originalLabelHtml??cell.labelHtml;
    const change={id:binding.id};
    if(oldHtml!==newHtml){
      if(/<[^>]+>/.test(newHtml)||/<[^>]+>/.test(oldHtml))throw Error('TT05_ASTRO_RICH_TITLE');
      change.title=parse(newHtml).text;
    }
    if(cell.numberingOrigin!==base.numberingOrigin)change.original=cell.numberingOrigin==='original';
    if(Object.keys(change).length>1)edits.push(change);
  }
  const pmd=core.editNativeTreeTablePmd(original.pmd,edits);
  return {bytes:core.restoreNativeTreeTablePmd(bytes,pmd),pmd,edits};
}

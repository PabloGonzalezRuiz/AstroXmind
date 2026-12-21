// Conversión compartida. El cliente proporciona el núcleo verificado y los estilos.
import {pmdRows,semanticLabRows} from './pmd-rows.mjs';
import {splitEditorMdx,treeProperties} from './wiki-editor-mdx.mjs';
import {orderedCells,topicTitle,structuralMarker,describeCell} from './xmind-cells.mjs';
import {xmindCellStyles,xmindExportTheme,xmindTopicStyle} from './xmind-appearance.mjs';

// Version fields established by the D/L/DL native compatibility experiment.
export function declareXmindFormatVersion(metadata,mode='DL'){
 if(!['D','L','DL'].includes(mode))throw Error('Versión XMind no admitida.');
 return {...metadata,...(mode.includes('D')?{dataStructureVersion:'3'}:{}),
  ...(mode.includes('L')?{layoutEngineVersion:'5'}:{})};
}

export function exportSemanticTreeTable(core,pmd,title,promptVersion,styles,sourceHash){
  return createSemanticArchive(core,pmd,title,promptVersion,styles,sourceHash,{formatVersion:'DL'}).archive;
}

export function createSemanticArchive(core,pmd,title,promptVersion,styles=new Map(),sourceHash,{formatVersion,rows,syntheticRoot=false,rootId,topicIds,generic=false}={}){
 const cells=orderedCells(rows??semanticLabRows(pmd));
 if(!cells.length)throw Error('Pega primero una lista PMD en el editor.');

 styles=xmindCellStyles(cells,styles);
 const heading=!syntheticRoot&&cells[0].role==='heading'?cells[0]:null;
 const sheetId=crypto.randomUUID();
 const root={id:rootId??crypto.randomUUID(),title,structureClass:'org.xmind.ui.treetable.toptitle'};
 root.style=heading?{id:crypto.randomUUID(),properties:styles.get(heading.key)}:xmindTopicStyle(0,{structural:true,bold:true});
 const topics=new Map();
 const descriptive=new Set();
 for(const cell of cells){
  const topic=cell===heading?root:{id:topicIds?.get(cell.key)??crypto.randomUUID()};
  const {title:label,numbering,descriptive:isDescription}=describeCell(cell);
  topic.title=label;
  if(!topic.title.trim())throw Error('Hay una celda sin texto que XMind no puede representar.');
  const properties=styles.get(cell.key);
  topic.style={id:crypto.randomUUID(),properties};
  if(numbering==='original-structural'&&(!generic||structuralMarker(topic.title.trim()))){
   if(!structuralMarker(topic.title.trim()))throw Error('La numeración original debe ocupar una celda propia: '+topic.title);
   topic.extensions=[{provider:'org.astroxmind.pmd.numbering',content:{origin:'original',layout:'structural'}}];
  }else if(cell.numberLabel){
   if(numbering==='editorial-arabic'){
    topic.extensions=[{provider:'org.xmind.ui.numbering',content:{pattern:'numeral-arabic'}}];
   }else{
    topic.title=cell.numberLabel+' '+topic.title;
   }
  }
  if(isDescription&&(!generic||!cell.numberLabel))descriptive.add(topic.id);
  topics.set(cell.key,topic);
  if(topic!==root){
   const parent=topics.get(cell.parent)??root;
   (parent.children??={attached:[]}).attached.push(topic);
  }
 }

 const metadata={creator:{name:'AstroXmind'},...(promptVersion?{promptVersion}:{}),...(sourceHash?{pmdSha256:sourceHash}:{})};
 // Keep the unversioned archive constructor for the A/D/L/DL factorial controls.
 let archive=core.zipSync({
  'content.json':core.strToU8(JSON.stringify([{id:sheetId,title,rootTopic:root,theme:xmindExportTheme(cells,styles)}])),
  'metadata.json':core.strToU8(JSON.stringify(formatVersion?declareXmindFormatVersion(metadata,formatVersion):metadata)),
  'manifest.json':core.strToU8(JSON.stringify({'file-entries':{'content.json':{},'metadata.json':{}}})),
 });
 if(descriptive.size){
  const saved=new Map([root,...topics.values()].map(topic=>[topic.id,{title:topic.title,style:topic.style}]));
  const projected=core.projectNativeDescriptiveTreeTable(archive,sheetId,root.id);
  const markdown=projected.markdown.split('\n').map((line,i)=>
   descriptive.has(projected.topicIds[i])?line.replace(/\]$/,'; descriptive=true]'):line
  ).join('\n');
  archive=core.applyNativeDescriptiveTreeTable(archive,projected,markdown);
  // Semantic markers must not replace the selected preview appearance or line breaks.
  const doc=core.readNativeXMind(archive);
  for(const node of doc.sheets[0].topics){
   const before=saved.get(node.id);
   if(!before)throw Error('Identidad de celda perdida durante la exportación.');
   node.raw.title=before.title;
   if(before.style)node.raw.style=before.style;
   else delete node.raw.style;
  }
  archive=core.zipSync(Object.fromEntries(doc.entries.map(entry=>[entry.name,entry.name==='content.json'?core.strToU8(JSON.stringify(doc.content)):entry.readBytes()])));
 }
 return {archive,cells};
}

const path='src/examples/tree-table/tt05-private.mdx';
const opening='<TreeTable profile="study" numbering="path" collapsible="true">';
const importLine='import TreeTable from "../../../examples/astro-component-lab/src/components/TreeTable.astro";';
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

function project(core,bytes,sheetId,rootId){
  const native=core.exportNativeTreeTablePmd(bytes,sheetId,rootId);
  const mdx=`${importLine}\n\n${opening}\n\n${nativeCounterMarkdown(core,bytes,sheetId,native)}\n\n</TreeTable>\n`;
  return {original:{...native,mdx},before:inspect(mdx)};
}

export function projectTreeTableForAstro(core,bytes,sheetId,rootId){
  return project(core,bytes,sheetId,rootId).original;
}

// The pinned core represents marked native counters as a literal projection.
// Convert only a verified native extension, not legacy literal originals.
function nativeCounterMarkdown(core,bytes,sheetId,native){
  if(typeof core.readNativeXMind!=='function')return native.markdown;
  const sheet=core.readNativeXMind(bytes).sheets.find(s=>s.id===sheetId);
  const topics=new Map(sheet.topics.map(t=>[t.id,t]));
  return native.markdown.split('\n').map((line,i)=>{
    const topic=topics.get(native.nodes[i]?.id);
    const ext=topic?.raw.extensions?.find?.(e=>e.provider==='org.xmind.ui.numbering')?.content;
    if(!ext||ext.pattern!=='numeral-arabic'||Object.keys(ext).some(k=>k!=='pattern'&&k!=='tiered')||(ext.tiered!==undefined&&typeof ext.tiered!=='boolean')||!line.includes('[numberingOrigin=original; numbering=none'))return line;
    const match=/^(\s*- )(\d+(?:\.\d+)*)\\\.\s+/.exec(line);
    if(!match)throw Error('TT05_ASTRO_UNSUPPORTED_EDIT');
    const ordinal=Number(match[2].split('.').at(-1));
    if(!Number.isSafeInteger(ordinal)||ordinal<1)throw Error('TT05_ASTRO_UNSUPPORTED_EDIT');
    const attrs='[numberingOrigin=original; numbering=arabic'+(ordinal===1?'':'; start='+ordinal)+(ext.tiered===true?'; tiered=true':'');
    return (match[1]+line.slice(match[0].length)).replace('[numberingOrigin=original; numbering=none',attrs);
  }).join('\n');
}

function inspect(mdx){
  if(mdx.trimStart().startsWith('---'))throw Error('TT05_ASTRO_SCOPE');
  const {imports,parts}=splitEditorMdx(mdx,path);
  const trees=parts.filter(p=>p.tree);
  if(imports.length!==1||imports[0]!==importLine||trees.length!==1||trees[0].unclosed||parts.some(p=>!p.tree&&(p.markdown===undefined||p.markdown.trim())))throw Error('TT05_ASTRO_SCOPE');
  const tree=trees[0],props=treeProperties(tree.opening);
  const inspection=new Map();
  const cells=orderedCells(pmdRows(tree.markdown,props,inspection));
  return {props,cells,inspection};
}

// Binding is to the original archive, never to a row index or a title.
// Only text and original-origin edits are supported. Other changes reject.
export function restoreTreeTableFromAstro(core,bytes,sheetId,rootId,mdx){
  const {original,before}=project(core,bytes,sheetId,rootId);
  const after=mdx===original.mdx?before:inspect(mdx);
  if(!same(before.props,after.props)||before.cells.length!==after.cells.length||before.cells.length!==original.nodes.length)throw Error('TT05_ASTRO_TOPOLOGY');
  const edits=[];
  for(const [i,cell] of after.cells.entries()){
    const base=before.cells[i],binding=original.nodes[i];
    if(cell.referenceId!==binding.referenceId||base.referenceId!==binding.referenceId)throw Error(`TT05_ASTRO_IDENTITY: nodo ${i+1}; se esperaba id=${binding.referenceId}${cell.referenceId?`, encontrado ${cell.referenceId}`:' (referencia ausente)'}. Conserva la anotación del nodo.`);
    if(cell.parent!==base.parent||cell.level!==base.level)throw Error(`TT05_ASTRO_IDENTITY: cambió la jerarquía del nodo ${binding.referenceId}.`);
    const declared=model=>Object.fromEntries(Object.entries(model.properties).filter(([k,p])=>p.explicit&&k!=='numberingOrigin').map(([k,p])=>[k,p.value]));
    if(!same(declared(before.inspection.get(base.key)),declared(after.inspection.get(cell.key))))throw Error('TT05_ASTRO_UNSUPPORTED_EDIT');
    const counter=before.inspection.get(base.key).properties.numbering;
    const nativeCounter=counter.explicit&&counter.value!=='none';
    const oldHtml=nativeCounter?base.labelHtml:(base.originalLabelHtml??base.labelHtml),newHtml=nativeCounter?cell.labelHtml:(cell.originalLabelHtml??cell.labelHtml);
    const change={id:binding.id};
    if(oldHtml!==newHtml){
      if(/<[^>]+>/.test(newHtml.replace(/<br\s*\/?>/gi,''))||/<[^>]+>/.test(oldHtml.replace(/<br\s*\/?>/gi,'')))throw Error('TT05_ASTRO_RICH_TITLE');
      change.title=topicTitle(newHtml);
    }
    if(cell.numberingOrigin!==base.numberingOrigin)change.original=cell.numberingOrigin==='original';
    if(Object.keys(change).length>1)edits.push(change);
  }
  const pmd=core.editNativeTreeTablePmd(original.pmd,edits);
  return {bytes:core.restoreNativeTreeTablePmd(bytes,pmd),pmd,edits};
}



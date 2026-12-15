import {parse} from 'node-html-parser';
import {semanticLabRows} from './semantic-lab.mjs';
import {reportFailure} from './diagnostics.mjs';

function nativeColor(cssColor){
 const rgb=/^rgb\((\d+), (\d+), (\d+)\)$/.exec(cssColor);
 if(!rgb)return undefined;
 return '#'+rgb.slice(1).map(channel=>Number(channel).toString(16).padStart(2,'0')).join('').toUpperCase()+'FF';
}

export function previewTopicStyles(preview){
 const win=preview.ownerDocument.defaultView;
 const styles=new Map();
 for(const cell of preview.querySelectorAll('td[data-tree-key]')){
  const label=cell.matches('.tree-number-cell')?(cell.querySelector('.tree-number')??cell):(cell.querySelector('.tree-label')??cell);
  const formattedLabel=label.children.length===1&&label.firstElementChild.matches('strong,b,em,i')
   && label.textContent===label.firstElementChild.textContent?label.firstElementChild:label;
  const text=win.getComputedStyle(formattedLabel);
  const box=win.getComputedStyle(cell);
  const properties={
   'fo:font-family':text.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g,''),
   'fo:font-size':String(Math.round(parseFloat(text.fontSize))),
   'fo:font-weight':text.fontWeight,
   'fo:font-style':text.fontStyle,
   'fo:color':nativeColor(text.color),
   'fo:text-align':box.textAlign==='start'?'left':box.textAlign,
  };
  const fill=nativeColor(box.backgroundColor);
  if(fill)Object.assign(properties,{'svg:fill':fill,'fill-pattern':'solid'});
  const border=nativeColor(box.borderRightColor);
  if(border&&parseFloat(box.borderRightWidth)>0){
   Object.assign(properties,{'border-line-color':border,'border-line-pattern':'solid','border-line-width':String(parseFloat(box.borderRightWidth))});
  }
  styles.set(cell.dataset.treeKey,properties);
  if(cell.dataset.treeHeader==='true')styles.set('',properties);
 }
 return styles;
}

export function exportSemanticTreeTable(core,pmd,title,promptVersion,styles=new Map(),sourceHash){
 const cells=semanticLabRows(pmd).flat().sort((a,b)=>Number(a.key)-Number(b.key));
 if(!cells.length)throw Error('Pega primero una lista PMD en el editor.');

 const heading=cells[0].role==='heading'?cells[0]:null;
 const sheetId=crypto.randomUUID();
 const root={id:crypto.randomUUID(),title,structureClass:'org.xmind.ui.treetable.toptitle'};
 const rootStyle=styles.get('')??styles.get(cells[0].key);
 if(rootStyle)root.style={id:crypto.randomUUID(),properties:rootStyle};
 const topics=new Map();
 const descriptive=new Set();
 for(const cell of cells){
  const topic=cell===heading?root:{id:crypto.randomUUID()};
  const html=cell.originalLabelHtml??cell.labelHtml;
  topic.title=html.split(/<br\s*\/?>\r?\n?/gi).map(line=>parse(line).text).join('\n');
  if(!topic.title.trim())throw Error('Hay una celda sin texto que XMind no puede representar.');
  const properties=styles.get(cell.key);
  if(properties){
   topic.style={id:crypto.randomUUID(),properties};
  }else if(/^<(?:strong|b)>[\s\S]*<\/(?:strong|b)>$/.test(html)){
   topic.style={id:crypto.randomUUID(),properties:{'fo:font-weight':'700'}};
  }
  if(cell.numberingOrigin==='original'){
   if(!/^(?:[1-9]\d*\.[ºª]|(?:\d+(?:\.\d+)*|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]|[IVXLCDMivxlcdm]+)[.)])$/u.test(topic.title.trim()))throw Error('La numeración original debe ocupar una celda propia: '+topic.title);
   topic.extensions=[{provider:'org.astroxmind.pmd.numbering',content:{origin:'original',layout:'structural'}}];
  }else if(cell.numberLabel){
   if(/^\d+\.$/.test(cell.numberLabel)){
    topic.extensions=[{provider:'org.xmind.ui.numbering',content:{pattern:'numeral-arabic'}}];
   }else{
    topic.title=cell.numberLabel+' '+topic.title;
   }
  }
  if(cell.role==='descriptor'||!cell.readable)descriptive.add(topic.id);
  topics.set(cell.key,topic);
  if(topic!==root){
   const parent=topics.get(cell.parent)??root;
   (parent.children??={attached:[]}).attached.push(topic);
  }
 }

 let archive=core.zipSync({
  'content.json':core.strToU8(JSON.stringify([{id:sheetId,title,rootTopic:root,theme:{map:{id:crypto.randomUUID(),properties:{'svg:fill':'#000000'}}}}])),
  'metadata.json':core.strToU8(JSON.stringify({creator:{name:'AstroXmind'},...(promptVersion?{promptVersion}:{}),...(sourceHash?{pmdSha256:sourceHash}:{})})),
  'manifest.json':core.strToU8(JSON.stringify({'file-entries':{'content.json':{},'metadata.json':{}}})),
 });
 if(descriptive.size){
  const saved=new Map([...topics.values()].map(topic=>[topic.id,{title:topic.title,style:topic.style}]));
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
 return archive;
}

export function installSemanticXMind(root,loadCore){
 const win=root.ownerDocument.defaultView;
 const button=root.querySelector('[data-lab-xmind]');
 const link=root.querySelector('[data-lab-xmind-link]');
 const status=root.querySelector('[data-lab-xmind-status]');
 const pmd=root.querySelector('[data-lab-pmd]');
 const title=root.querySelector('[data-lab-title]');
 const pmdVersion=root.querySelector('[data-lab-pmd-version]');
 const preview=root.querySelector('[data-lab-preview]');
 let revision=0,url=null,busy=false;
 const refresh=()=>{
  revision++;
  if(url)win.URL.revokeObjectURL(url);
  url=null;
  link.hidden=true;
  link.removeAttribute('href');
  button.disabled=busy||!pmd.value.trim();
  status.textContent='';
 };
 pmd.addEventListener('input',refresh);
 title?.addEventListener('input',refresh);
 pmdVersion?.addEventListener('change',refresh);
 preview.addEventListener('change',event=>{
  if(event.target.matches('select[data-ax-tree-appearance],[data-ax-tree-size]'))refresh();
 });
 preview.addEventListener('click',event=>{
  if(event.target.closest('[data-ax-tree-size-step]'))refresh();
 });
 preview.addEventListener('keydown',event=>{
  if(event.key==='Enter'&&event.target.matches('[data-ax-tree-size]'))refresh();
 });
 win.addEventListener('pagehide',refresh);
 button.addEventListener('click',async()=>{
  refresh();
  const current=revision;
  const selectedTitle=title?.value.trim()||JSON.parse(root.dataset.provenance??'{}').title||'AstroXmind';
  const snapshot=pmd.value;
  const selectedVersion=pmdVersion?.value;
  busy=true;
  button.disabled=true;
  status.textContent='Preparando el archivo XMind…';
  try{
   const styles=previewTopicStyles(preview);
   const core=await loadCore();
   const digest=await win.crypto.subtle.digest('SHA-256',new TextEncoder().encode(snapshot));
   const sourceHash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
   if(current!==revision||pmd.value!==snapshot||pmdVersion?.value!==selectedVersion)throw Error('El PMD seleccionado ha cambiado; vuelve a exportar.');
   const bytes=exportSemanticTreeTable(core,snapshot,selectedTitle,selectedVersion,styles,sourceHash);
   url=win.URL.createObjectURL(new win.Blob([bytes],{type:'application/zip'}));
   link.href=url;
   link.download=(selectedTitle.replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_').replace(/[. ]+$/,'').slice(0,160)||'AstroXmind')+'.xmind';
   link.hidden=false;
   status.textContent='Archivo preparado.';
   link.focus();
  }catch(error){
   if(current!==revision)return;
   reportFailure(win,'xmind.export',error,'expected');
   status.textContent='No se pudo preparar el archivo: '+error.message;
  }finally{
   busy=false;
   button.disabled=!pmd.value.trim();
  }
 });
 refresh();
}

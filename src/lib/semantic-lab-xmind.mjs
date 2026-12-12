import {parse} from 'node-html-parser';
import {semanticLabRows} from './semantic-lab.mjs';
import {reportFailure} from './diagnostics.mjs';

export function exportSemanticTreeTable(core,pmd,title,promptVersion){
 const cells=semanticLabRows(pmd).flat().sort((a,b)=>Number(a.key)-Number(b.key));
 if(!cells.length)throw Error('Pega primero una lista PMD en el editor.');

 const heading=cells[0].role==='heading'?cells[0]:null;
 const sheetId=crypto.randomUUID();
 const root={id:crypto.randomUUID(),title,structureClass:'org.xmind.ui.treetable.toptitle'};
 const topics=new Map();
 const original=[],descriptive=new Set();
 for(const cell of cells){
  const topic=cell===heading?root:{id:crypto.randomUUID()};
  const html=cell.originalLabelHtml??cell.labelHtml;
  topic.title=html.split(/<br\s*\/?>\r?\n?/gi).map(line=>parse(line).text).join('\n');
  if(!topic.title.trim())throw Error('Hay una celda sin texto que XMind no puede representar.');
  if(/^<(?:strong|b)>[\s\S]*<\/(?:strong|b)>$/.test(html)){
   topic.style={id:crypto.randomUUID(),properties:{'fo:font-weight':'700'}};
  }
  if(cell.numberingOrigin==='original'){
   original.push(topic.id);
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
  'content.json':core.strToU8(JSON.stringify([{id:sheetId,title,rootTopic:root}])),
  'metadata.json':core.strToU8(JSON.stringify({creator:{name:'AstroXmind'},...(promptVersion?{promptVersion}:{})})),
  'manifest.json':core.strToU8(JSON.stringify({'file-entries':{'content.json':{},'metadata.json':{}}})),
 });
 if(original.length){
  const projected=core.projectNativeEnumerationTreeTable(archive,sheetId,root.id);
  archive=core.applyNativeOriginalEnumeration(archive,projected,original);
 }
 if(descriptive.size){
  const projected=core.projectNativeDescriptiveTreeTable(archive,sheetId,root.id);
  const markdown=projected.markdown.split('\n').map((line,i)=>
   descriptive.has(projected.topicIds[i])?line.replace(/\]$/,'; descriptive=true]'):line
  ).join('\n');
  archive=core.applyNativeDescriptiveTreeTable(archive,projected,markdown);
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
 win.addEventListener('pagehide',refresh);
 button.addEventListener('click',async()=>{
  refresh();
  const current=revision;
  const selectedTitle=title?.value.trim()||JSON.parse(root.dataset.provenance??'{}').title||'AstroXmind';
  const snapshot=pmd.value;
  busy=true;
  button.disabled=true;
  status.textContent='Preparando el archivo XMind…';
  try{
   const core=await loadCore();
   if(current!==revision)return;
   const bytes=exportSemanticTreeTable(core,snapshot,selectedTitle,pmdVersion?.value);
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

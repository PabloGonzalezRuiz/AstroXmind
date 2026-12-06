import { projectTreeTableForAstro,restoreTreeTableFromAstro } from '../../scripts/tt05-bridge.mjs';
import {diagnosticsFor,diagnosticCode} from './diagnostics.mjs';

const structures=new Set(['org.xmind.ui.treetable.toptitle','org.xmind.ui.treetable']);
const maxBytes=32*1024*1024;
export function installTT05Workspace(root,{loadCore,download}={}){
  const win=root.ownerDocument.defaultView,doc=root.ownerDocument;
  const trace=diagnosticsFor(win);
  const fileInput=root.querySelector('[data-tt05-file]'),select=root.querySelector('[data-tt05-table]');
  const status=root.querySelector('[data-tt05-status]'),diagnostics=root.querySelector('[data-tt05-diagnostics]');
  const downloadPanel=root.querySelector('[data-tt05-download]'),downloadLink=downloadPanel.querySelector('a');
  const filename=downloadPanel.querySelector('[data-tt05-filename]'),extensionLabel=downloadPanel.querySelector('[data-tt05-extension]'),nameHint=downloadPanel.querySelector('[data-tt05-name-hint]');
  const editor=root.querySelector('[data-tt05-editor]'),input=editor.querySelector('textarea');
  const reset=editor.querySelector('[data-practice-reset]');
  const buttons=[...root.querySelectorAll('[data-tt05-export]')],close=root.querySelector('[data-tt05-close]');
  let core,session=null,active=null,generation=0,busy=false,objectUrl=null,downloadOperation=null,extension='';
  const dirty=()=>!!active&&input.value!==input.defaultValue;
  const allowed=()=>!dirty()||win.confirm('Hay cambios en la tabla. ¿Descartarlos?');
  const message=(text,error=false)=>{status.textContent=text;status.dataset.state=error?'error':'ready';};
  const lock=()=>{select.disabled=busy||!session?.tables.length;buttons.forEach(b=>b.disabled=busy||!active);close.disabled=busy||!session;};
  const log=(stage,details={})=>win.console.info(`[TT05] ${stage}`,details);
  const logError=(stage,error,phase,operation=trace)=>{operation.record(phase,'error',error,/^(TT05_ASTRO_|XMIND_|EDITOR_SIZE_LIMIT$)/.test(diagnosticCode(error))&&['xmind.read','xmind.project','xmind.export'].includes(phase)?'expected':'unexpected');win.console.error(`[TT05] ${stage}`,error?.message??String(error));};
  const clearDownload=()=>{if(objectUrl)win.URL.revokeObjectURL(objectUrl);objectUrl=null;downloadOperation=null;downloadPanel.hidden=true;downloadLink.removeAttribute('href');downloadLink.removeAttribute('download');filename.value='';};
  const updateDownloadName=()=>{
    const base=filename.value.trim();
    const valid=!!base&&base.length<=180&&base!=='.'&&base!=='..'&&!/[<>:"/\\|?*\u0000-\u001f]|[. ]$/.test(base)&&!/^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(base);
    filename.setCustomValidity(valid?'':'Introduce un nombre de archivo válido.');
    nameHint.textContent=valid?'':'Introduce un nombre de archivo válido.';
    downloadLink.setAttribute('aria-disabled',String(!valid));
    if(valid&&objectUrl){downloadLink.href=objectUrl;downloadLink.download=base+extension;}
    else{downloadLink.removeAttribute('href');downloadLink.removeAttribute('download');}
    return valid;
  };
  const clearEditor=()=>{clearDownload();active=null;input.defaultValue='';input.value='';reset.click();editor.hidden=true;diagnostics.textContent='';};
  const save=download??((name,value,type,operation)=>{
    operation.record('xmind.download','start');
    clearDownload();
    const blob=new win.Blob([value],{type});
    objectUrl=win.URL.createObjectURL(blob);
    extension=name.endsWith('.pmd.md')?'.pmd.md':'.xmind';
    filename.value=name.slice(0,-extension.length).slice(0,180);extensionLabel.textContent=extension;
    downloadOperation=operation;updateDownloadName();
    downloadPanel.hidden=false;
    log('Archivo preparado en memoria',{bytes:blob.size,type});
    filename.focus();filename.select();
  });
  filename.addEventListener('input',updateDownloadName);
  filename.addEventListener('change',()=>{if(!updateDownloadName())downloadOperation?.record('xmind.download','error','DOWNLOAD_NAME_INVALID','expected');});
  downloadLink.addEventListener('click',event=>{
    if(!updateDownloadName()||!objectUrl){event.preventDefault();downloadOperation?.record('xmind.download','error','DOWNLOAD_NAME_INVALID','expected');filename.reportValidity();return;}
    downloadOperation?.record('xmind.download','ok');
    log('Solicitud de descarga enviada al navegador');
  });
  downloadPanel.querySelector('[data-tt05-cancel]').addEventListener('click',()=>{downloadOperation?.record('xmind.download','cancelled','USER_CANCELLED');clearDownload();message('Descarga cancelada. Tu edición se conserva.');});

  function choose(index,{confirmed=false,operation=trace.begin()}={}){
    if(busy||!session)return;
    const target=session.tables[index];
    if(!target){select.value=active?String(active.index):'';return;}
    if(!confirmed&&!allowed()){operation.record('xmind.project','cancelled','USER_CANCELLED');select.value=active?String(active.index):'';return;}
    try{
      operation.record('xmind.project','start');
      const projection=projectTreeTableForAstro(core,session.bytes,target.sheetId,target.rootId);
      if(projection.mdx.length>input.maxLength)throw Error('EDITOR_SIZE_LIMIT: La tabla supera el límite del editor (120 000 caracteres).');
      clearDownload();active={...target,index};select.value=String(index);
      editor.hidden=false;input.defaultValue=projection.mdx;input.value=projection.mdx;reset.click();
      const warnings=[...session.nativeDiagnostics.map(d=>d.code),...projection.diagnostics.map(d=>`${d.code} (${d.id})`)];
      for(const code of new Set(projection.diagnostics.map(d=>d.code)))operation.record('xmind.project','warning',code);
      diagnostics.textContent=warnings.length?warnings.join(' · '):'Sin diagnósticos de proyección.';
      message(`${session.name} · ${target.title} · ${projection.nodes.length} nodos vinculados.`);
      log('Tabla proyectada',{nodes:projection.nodes.length,diagnostics:warnings.length});
      operation.record('xmind.project','ok');
    }catch(error){select.value=active?String(active.index):'';logError('Error de proyección',error,'xmind.project',operation);message(`No se puede proyectar esta tabla: ${error.message}`,true);}
    lock();
  }

  async function openFile(file){
    if(!file)return;
    const operation=trace.begin();
    if(!allowed()){operation.record('xmind.open','cancelled','USER_CANCELLED');fileInput.value='';return;}
    if(file.size>maxBytes||file.size<22){operation.record('xmind.open','error','SIZE_LIMIT','expected');message('Tamaño fuera del límite de 32 MiB para archivos XMind.',true);fileInput.value='';return;}
    const run=++generation;busy=true;lock();message('Leyendo XMind local…');
    let phase='xmind.core';
    operation.record('xmind.open','start');
    try{
      log('Abriendo archivo local',{bytes:file.size});
      operation.record(phase,'start');
      let api;try{api=core??await loadCore();}catch{throw Error('CORE_LOAD_FAILED');}
      operation.record(phase,'ok');phase='xmind.read';operation.record(phase,'start');
      log('Núcleo TypeScript disponible');
      let bytes;try{bytes=new Uint8Array(await file.arrayBuffer());}catch{throw Error('FILE_READ_FAILED');}
      const native=api.readNativeXMind(bytes);
      if(run!==generation)return;
      const identityError=native.diagnostics.find(d=>['XMIND_TOPIC_ID','XMIND_SHEET_ID'].includes(d.code));
      if(identityError)throw Error(`${identityError.code}: Identidades nativas ambiguas o ausentes.`);
      for(const code of new Set(native.diagnostics.map(d=>d.code)))operation.record('xmind.read','warning',code);
      const tables=native.sheets.flatMap(s=>s.id?s.topics.filter(t=>t.id&&structures.has(t.structureClass)).map(t=>({sheetId:s.id,rootId:t.id,title:t.title??'(sin título)',sheetTitle:s.title??s.id})):[]);
      log('Lectura nativa completada',{sheets:native.sheets.length,tables:tables.length,diagnostics:native.diagnostics.length});
      operation.record(phase,'ok');phase='xmind.open';
      core=api;clearEditor();session={bytes,name:file.name,tables,nativeDiagnostics:native.diagnostics};select.replaceChildren();
      const prompt=doc.createElement('option');prompt.value='';prompt.textContent=tables.length?'Elige una tabla árbol…':'No hay tablas árbol nativas.';select.append(prompt);
      for(const [i,t] of tables.entries()){const opt=doc.createElement('option');opt.value=String(i);opt.textContent=`${t.sheetTitle} — ${t.title}`;select.append(opt);}
      busy=false;lock();
      operation.record('xmind.open','ok');
      if(tables.length===1)choose(0,{confirmed:true,operation});else message(`${file.name}: ${tables.length} tablas árbol encontradas.`);
    }catch(error){if(run===generation){logError('Error al abrir archivo',error,phase,operation);if(phase!=='xmind.open')operation.record('xmind.open','error',error,/^XMIND_/.test(diagnosticCode(error))?'expected':'unexpected');message(`No se pudo abrir el archivo: ${error.message}`,true);}}
    finally{if(run===generation){busy=false;fileInput.value='';lock();}}
  }

  function exportFile(kind){
    if(!active||!session||busy)return;
    const operation=trace.begin();let phase='xmind.export';operation.record(phase,'start');
    try{
      clearDownload();log('Inicio de exportación',{kind});
      // Validate and reconstruct before offering any download. The bound
      // original is held in memory; no network or GitHub token is involved.
      const result=restoreTreeTableFromAstro(core,session.bytes,active.sheetId,active.rootId,input.value);
      log('Reconstrucción verificada',{kind,edits:result.edits.length,bytes:result.bytes.length});
      operation.record(phase,'ok');phase='xmind.download';
      const base=session.name.replace(/\.xmind$/i,'').replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_')+'-AstroXmind';
      if(kind==='pmd')save(base+'.pmd.md',result.pmd,'text/markdown;charset=utf-8',operation);
      else if(kind==='xmind')save(base+'.xmind',result.bytes,'application/zip',operation);
      else throw Error('EXPORT_FORMAT_INVALID: Formato desconocido.');
      message(`Copia ${kind.toUpperCase()} preparada: ${result.edits.length} cambios de nodo; original intacto.${download?'':' Elige el nombre y pulsa Guardar archivo.'}`);
    }catch(error){logError('Exportación rechazada',error,phase,operation);message(`Exportación rechazada: ${error.message}. Tu edición se conserva.`,true);}
  }
  fileInput.addEventListener('change',()=>void openFile(fileInput.files?.[0]));
  select.addEventListener('change',()=>{if(select.value!=='')choose(Number(select.value));else select.value=active?String(active.index):'';});
  buttons.forEach(b=>b.addEventListener('click',()=>exportFile(b.dataset.tt05Export)));
  input.addEventListener('input',clearDownload);
  close.addEventListener('click',()=>{if(!allowed())return;generation++;session=null;clearEditor();select.replaceChildren();fileInput.value='';message('Archivo cerrado.');lock();});
  win.addEventListener('beforeunload',event=>{if(dirty()){event.preventDefault();event.returnValue='';}});
  lock();
  return {openFile,choose,exportFile};
}

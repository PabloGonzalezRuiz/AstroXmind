import {installEcoReading} from './eco-reading.mjs';

const excluded='[data-reading-ignore],[data-tree-readable="false"],[aria-hidden="true"],[hidden],.sr-only,.legislation-provenance,astro-xmind-tree-table,.xmind-tree-table,details,button,script,style,nav,pre';
const blocks='p,li,h1,h2,h3,h4,h5,h6,td,th,blockquote,dt,dd';

/** Orden del DOM, sin repetir texto de listas anidadas ni leer otras representaciones. */
export function markdownReadingPlan(root,range=null){
  const doc=root.ownerDocument,walker=doc.createTreeWalker(root,4);
  const segments=[];let previous=null;
  while(walker.nextNode()){
    const node=walker.currentNode,parent=node.parentElement;
    if(!parent||parent.closest(excluded)|| (range&&!range.intersectsNode(node)))continue;
    const target=parent.closest(blocks);
    if(!target||!root.contains(target))continue;
    if(/^Página\s+\d+\s+de\s+\d+$/i.test(target.textContent.trim()))continue;
    const start=range?.startContainer===node?range.startOffset:0,end=range?.endContainer===node?range.endOffset:node.length;
    const text=node.data.slice(start,end);
    if(!text)continue;
    if(previous?.target===target)previous.text+=text;
    else {previous={key:String(segments.length),text,target};segments.push(previous);}
  }
  return segments.filter(s=>s.text.trim()).map(s=>({...s,text:s.text.replace(/\s+/g,' ').trim()}));
}

export function installMarkdownReading(root,frame,workerUrl,playerOverride){
  const win=root.ownerDocument.defaultView;let active=null;
  const clear=()=>{active?.removeAttribute('data-eco-markdown-active');active=null;};
  return installEcoReading({
    label:'Lectura de documento',allLabel:'Leer documento',selectionRoot:root,
    plan(mode){
      if(mode==='all')return markdownReadingPlan(root);
      const selection=win.getSelection();
      if(!selection||selection.isCollapsed||!selection.rangeCount)return [];
      const range=selection.getRangeAt(0).cloneRange();
      if(!root.contains(range.startContainer)||!root.contains(range.endContainer))return [];
      if(!markdownReadingPlan(root,range).length)return [];
      if(mode==='from')range.setEnd(root,root.childNodes.length);
      return markdownReadingPlan(root,range);
    },
    sectionPlan(target){
      if(!root.contains(target))return [];
      const level=Number(target.tagName.slice(1));if(!/^H[1-6]$/.test(target.tagName))return [];
      const range=root.ownerDocument.createRange();range.setStartBefore(target);range.setEnd(root,root.childNodes.length);
      const next=[...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].find(h=>!h.closest(excluded)&&Number(h.tagName.slice(1))<=level&&(target.compareDocumentPosition(h)&4));
      if(next)range.setEndBefore(next);return markdownReadingPlan(root,range);
    },
    syncTarget:segment=>segment.target,
    capture:()=>null,
    restore:clear,
    reveal(segment,follow){
      clear();if(!root.contains(segment.target))return false;
      active=segment.target;active.setAttribute('data-eco-markdown-active','true');
      if(follow)active.scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'});
      return true;
    }
  },frame,workerUrl,playerOverride);
}

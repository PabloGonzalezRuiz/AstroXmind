import {spokenReadingText} from '../reading-sync.mjs';
import {installEcoReading} from './eco-reading.mjs';
import {parseTreeReadingPlan} from './tree-reading-core.mjs';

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

/** Intercala tablas por posición DOM, sin leer sus celdas dos veces. */
export function mixedReadingPlan(root,range=null){
  const prose=markdownReadingPlan(root,range);
  const tables=[...root.querySelectorAll('astro-xmind-tree-table')].filter(t=>!t.parentElement?.closest(excluded)&&!t.closest('[hidden]')&&(!range||range.intersectsNode(t)));
  const segments=[...prose];
  for(const table of tables){
    const plan=parseTreeReadingPlan(table.getAttribute('data-tree-reading-plan'));
    for(const segment of plan)segments.push({...segment,treeKey:segment.key,target:table,table});
  }
  segments.sort((a,b)=>a.target===b.target?0:(a.target.compareDocumentPosition(b.target)&4)?-1:1);
  return segments.map((segment,index)=>({...segment,key:String(index)}));
}

export function installMarkdownReading(root,frame,workerUrl,playerOverride){
  const win=root.ownerDocument.defaultView;let active=null,activeTable=null;const snapshots=new Map();
  const clear=()=>{active?.removeAttribute('data-eco-markdown-active');active=null;if(activeTable){activeTable.querySelectorAll('[data-tree-reading-active]').forEach(n=>n.removeAttribute('data-tree-reading-active'));activeTable.setReadingTarget?.(null);activeTable=null;}};
  const study=root.closest('[data-reading-scope]')?.querySelector('study-reader');
  const prepare=plan=>study?plan.map(s=>s.table?s:{...s,text:spokenReadingText(s.text)}):plan;
  function rangePlan(selection,following=false){
    if(!selection||!root.contains(selection.startContainer)||!root.contains(selection.endContainer))return [];
    const range=selection.cloneRange();
    if(following)range.setEnd(root,root.childNodes.length);
    return prepare(following?mixedReadingPlan(root,range):markdownReadingPlan(root,range));
  }
  return installEcoReading({
    study,rangePlan,
    label:'Lectura de documento',allLabel:'Leer documento',selectionRoot:root,allowResidualSelection:true,
    plan(mode){
      if(mode==='all')return prepare(mixedReadingPlan(root));
      const selection=win.getSelection();
      if(!selection||selection.isCollapsed||!selection.rangeCount)return [];
      const range=selection.getRangeAt(0).cloneRange();
      if(!root.contains(range.startContainer)||!root.contains(range.endContainer))return [];
      if(!markdownReadingPlan(root,range).length)return [];
      return rangePlan(range,mode==='from');
    },
    sectionPlan(target){
      if(!root.contains(target))return [];
      const level=Number(target.tagName.slice(1));if(!/^H[1-6]$/.test(target.tagName))return [];
      const range=root.ownerDocument.createRange();range.setStartBefore(target);range.setEnd(root,root.childNodes.length);
      const next=[...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].find(h=>!h.closest(excluded)&&Number(h.tagName.slice(1))<=level&&(target.compareDocumentPosition(h)&4));
      if(next)range.setEndBefore(next);return prepare(mixedReadingPlan(root,range));
    },
    keyAt(target,plan){
      const table=target.closest?.('astro-xmind-tree-table');
      if(table){const cell=target.closest('td[data-tree-key],td[data-tree-number-for][data-tree-number-origin="original"]');if(!cell||cell.closest('astro-xmind-tree-table')!==table)return null;if(target.closest('.tree-number:not([data-tree-number-origin="original"])')&&cell.dataset.treeNumberOrigin!=='original')return null;if(cell.dataset.treeReadable==='false'&&!target.closest('.tree-number[data-tree-number-origin="original"]'))return null;const key=cell.dataset.treeKey??cell.dataset.treeNumberFor;return plan.find(s=>s.table===table&&s.treeKey===key)?.key??null;}
      if(target.closest?.(excluded))return null;const block=target.closest?.(blocks);if(!block||!root.contains(block))return null;const matches=plan.filter(s=>!s.table&&s.target===block);return matches.length?matches[0].key:null;
    },
    syncTarget:segment=>segment.target,
    capture:()=>{snapshots.clear();return null;},
    restore(){clear();for(const [table,state] of snapshots)table.restoreReadingState?.(state);snapshots.clear();},
    reveal(segment,follow){
      clear();if(!root.contains(segment.target))return false;
      if(segment.table){const table=segment.table;if(!table.captureReadingState||!table.revealNode)return false;if(!snapshots.has(table))snapshots.set(table,table.captureReadingState());table.setReadingTarget(segment.treeKey);activeTable=table;const cell=table.revealNode(segment.treeKey);if(!cell)return false;cell.setAttribute('data-tree-reading-active','true');table.querySelectorAll('td[data-tree-number-for][data-tree-number-origin="original"]').forEach(n=>{if(n.dataset.treeNumberFor===segment.treeKey)n.setAttribute('data-tree-reading-active','true');});if(follow)cell.scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'});return true;}
      active=segment.target;active.setAttribute('data-eco-markdown-active','true');
      if(follow)active.scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'});
      return true;
    }
  },frame,workerUrl,playerOverride);
}

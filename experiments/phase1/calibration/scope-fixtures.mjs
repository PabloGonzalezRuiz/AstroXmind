import {normalizeWhitespace,checkScope} from './rubric.mjs';
export function parseFixture(pmd){
 const nodes=[],stack=[];
 for(const line of pmd.split('\n')){
  const m=/^((?:  )*)- (.+?)(?: \[([^\[\]]+)\])?$/.exec(line);
  if(!m)throw Error('fixture syntax');
  const level=m[1].length/2,key=String(nodes.length);
  if(level>stack.length||(!level&&nodes.length))throw Error('fixture depth');
  stack.length=level;
  const attrs=Object.fromEntries((m[3]??'').split('; ').filter(Boolean).map(s=>s.split('=')));
  nodes.push({key,parent:level?stack[level-1]:'',label:m[2],attrs});
  stack.push(key);
 }
 return nodes;
}
export function fixtureReading(nodes){
 return nodes.filter(n=>!['heading','descriptor'].includes(n.attrs.role)&&n.attrs.readable!=='false').map(n=>n.label.replaceAll('<br />',' ').replace(/\*\*/g,'').replace(/\\([.)])/g,'$1')).join(' ');
}
export function checks(c,nodes){
 const results=[];
 for(const w of c.witness??[]){const r=checkScope(nodes,String(w.governor),w.members.map(String),w.excluded.map(String));results.push(r.members&&r.excluded)}
 for(const w of c.direct??[])results.push(nodes[w.row].parent===String(w.parent));
 for(const w of c.numbering??[])results.push(nodes[w.row].attrs.numbering===w.expected);
 if(c.quantity)results.push(nodes.some(n=>n.label===c.quantity&&n.attrs.numbering==='none'));
 return results;
}
export function staticFixture(c,variant){
 const nodes=parseFixture(c[variant]);
 return {literal:normalizeWhitespace(fixtureReading(nodes))===normalizeWhitespace(c.source),checks:checks(c,nodes)};
}

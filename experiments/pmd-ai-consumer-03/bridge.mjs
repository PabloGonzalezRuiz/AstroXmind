// Experimental restricted compact profile; no production imports or persistence.
import {micromark} from 'micromark';
import {gfm,gfmHtml} from 'micromark-extension-gfm';
import {parse} from 'node-html-parser';
import {createHash} from 'node:crypto';
import {treeBreakMarkdown} from '../../src/lib/tree-break-markdown.mjs';
import {buildTreeTableRows,matchTreeTableAnnotation,treeReadingSegments} from '../../examples/astro-component-lab/src/components/tree-table-model.ts';
const ns='astroxmindLegislative',version=1;
const fail=message=>{throw Error('COMPACT_BRIDGE: '+message)};
const hash=s=>createHash('sha256').update(s).digest('hex');
const keys=['role','readable','numbering','numberingOrigin','id'];
const domains={role:['heading','descriptor','content'],readable:['true','false','auto'],numbering:['none','arabic','roman-upper','roman-lower','alpha-upper','alpha-lower'],numberingOrigin:['original','editorial']};
const attrsText=a=>Object.entries(a).map(([k,v])=>k+'='+v).join('; ');
function attrs(raw){
 const a={};
 for(const entry of raw.split(';')){
  const m=entry.trim().match(/^([A-Za-z]+)=([A-Za-z0-9-]+)$/);
  if(!m||!keys.includes(m[1])||Object.hasOwn(a,m[1]))fail('unknown or duplicate attribute '+entry);
  const [,k,v]=m;
  if(k==='id'?!/^ref-[a-z][a-z0-9-]*$/.test(v):!domains[k].includes(v))fail('invalid attribute '+k);
  a[k]=v;
 }
 return a;
}
function visible(author){
 // Scope: plain text, escaped punctuation, whole-label bold, explicit BR only.
 let s=author, bold=false;
 if(s.startsWith('**')&&s.endsWith('**')){bold=true;s=s.slice(2,-2);}
 if(!s||/[\r\n\t*_\x60~[\]{}&]/u.test(s)||/[<>]/.test(s.replaceAll('<br />','')))fail('unsupported inline syntax');
 const fragments=s.split('<br />').map(x=>{
  if(/\\(?![.()!#:+-])/u.test(x))fail('unsupported escape');
  return x.replace(/\\([.()!#:+-])/g,'$1');
 });
 const title=fragments.join(' ').replace(/\s+/g,' ').trim();
 // Documentary headings must not be interpreted as markup or stripped closing hashes.
 if(!title||/[#\\]/u.test(title)||title.trim()!==title)fail('unsupported heading text');
 return {title,bold,fragments};
}
export function readCompact(input,context){
 if(typeof context!=='string'||!context)fail('missing identity context');
 const inspected=new Map();
 const rows=buildTreeTableRows(micromark(treeBreakMarkdown(input),{extensions:[gfm()],htmlExtensions:[gfmHtml()]}),{numbering:'siblings',profile:'study',collapsible:'true',numberingLayout:'separate'},inspected);
 const flat=[],stack=[],seen=new Set();
 for(const line of input.trimEnd().split(/\r?\n/)){
  const m=line.match(/^((?:  )*)- (.+)$/u);if(!m)fail('invalid compact line');
  const level=m[1].length/2;
  const annotation=matchTreeTableAnnotation(m[2]);if(!annotation)fail('annotation required');
  const author=m[2].slice(0,annotation.index).trimEnd(),attributes=attrs(annotation[1]);
  if(level>stack.length||(!flat.length&&level!==0)||(flat.length&&level===0))fail('single root and contiguous depth required');
  stack.length=level;
  const parent=stack.at(-1)?.id??null;
  const id=attributes.id??'node-'+hash(context+'\0'+flat.length).slice(0,24);
  if(seen.has(id))fail('duplicate id');seen.add(id);
  const {title,bold,fragments}=visible(author);
  const observed=inspected.get(String(flat.length));
  if(!observed||observed.level!==level||observed.parent!==(stack.at(-1)?.key??''))fail('consumer topology mismatch');
  for(const [k,v] of Object.entries(attributes)){
   const prop=observed.properties[k];if(!prop?.explicit||String(prop.value)!==v)fail('consumer attribute mismatch '+k);
  }
  const cell=rows.flat().find(c=>c.key===observed.key);
  const label=parse(cell.originalLabelHtml??cell.labelHtml).text.replace(/\s+/g,' ').trim();
  // HTML text of BR may concatenate; verify using reading plan or explicit BR separation.
  const text=parse((cell.originalLabelHtml??cell.labelHtml).replace(/<br\s*\/?>/gi,' ')).text.replace(/\s+/g,' ').trim();
  if(text!==title)fail('consumer title mismatch: '+text+' / '+title);
  const n={id,parent,level,title,author,attributes,bold,fragments,key:observed.key};flat.push(n);stack.push(n);
 }
 if(flat.length!==inspected.size||flat[0]?.attributes.role!=='heading'||flat[0]?.attributes.readable!=='true')fail('root profile mismatch');
 if(flat.slice(1).some(n=>n.attributes.role==='heading'))fail('additional heading');
 return flat;
}
const scalar=v=>JSON.stringify(v);
export function toDocument(nodes,context){
 const lines=['---','pmd_version: "1.0.0"','id: '+scalar('doc-'+hash(context).slice(0,24)),'---'];
 for(const n of nodes){
  const children=nodes.filter(c=>c.parent===n.id);
  lines.push(':::pmd','id: '+scalar(n.id));
  if(n.parent)lines.push('parent: '+scalar(n.parent));
  if(children.length)lines.push('structure:','  type: tree_table','  rows:',...children.map(c=>'    - cells: ['+scalar(c.id)+']'));
  // Per-node authoring decoration, never whole original document. Canonical title is checked.
  lines.push('extensions:','  '+ns+': '+JSON.stringify({version,author:n.author,attributes:n.attributes}),':::','#'.repeat(Math.min(n.level+1,6))+' '+n.title);
 }
 return lines.join('\n')+'\n';
}
export function fromCandidate(candidate,context){
 const root=candidate?.sheets?.[0]?.root;if(!root||candidate.sheets.length!==1)fail('one sheet required');
 const lines=[],nodes=[],seen=new Set();
 const visit=(node,parent,level)=>{
  const ext=node.extensions?.[ns];
  if(!ext||ext.version!==version||typeof ext.author!=='string'||!ext.attributes||Object.keys(ext).sort().join(',')!=='attributes,author,version')fail('extension contract');
  const a=attrs(attrsText(ext.attributes));
  const {title}=visible(ext.author);
  if(title!==node.title)fail('canonical title/extension disagreement');
  const expected=a.id??'node-'+hash(context+'\0'+nodes.length).slice(0,24);
  if(expected!==node.id||seen.has(node.id))fail('identity/order mismatch');
  seen.add(node.id);
  if(node.children.length){
   if(node.structure?.type!=='treeTable'||JSON.stringify(node.structure.rows)!==JSON.stringify(node.children.map(c=>[c.id])))fail('structure mismatch');
  }else if(node.structure)fail('unexpected leaf structure');
  nodes.push({id:node.id,parent,level,title});
  lines.push('  '.repeat(level)+'- '+ext.author+' ['+attrsText(a)+']');
  for(const child of node.children)visit(child,node.id,level+1);
 };
 visit(root,null,0);
 return lines.join('\n')+'\n';
}

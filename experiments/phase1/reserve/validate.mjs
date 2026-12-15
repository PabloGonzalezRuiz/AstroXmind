import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {cases,assemble,hash} from './packets.mjs';
import {compare05} from '../preview05.mjs';
import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';
import {treeReadingSegments} from '../../../examples/astro-component-lab/src/components/tree-table-model.ts';

const catalog={
  role:['heading','descriptor','content'],readable:['true','false','auto'],
  numbering:['none','arabic'],numberingOrigin:['original','editorial']
};
const marker=/^(\d+\.[ºª]?|[a-z]\))\s/u;
const punctuation=s=>s.match(/\p{P}/gu)?.join('')??'';
const links=s=>s.toLowerCase().match(/\b(?:y|e|o|u)\b/g)??[];
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

export function inspect({title,source},pmd){
  let depth=-1;
  const originals=[],labels=[],levels=new Map();
  const flags={syntax:true,hierarchy:true,original:true,editorial:true,descriptors:true};
  const lines=pmd.split(/\r?\n/);
  for(const [index,line] of lines.entries()){
    const m=/^((?:  )*)- (\S.*?)(?: \[([^\[\]]+)\])?$/.exec(line);
    if(!m)return {syntax:false};
    const level=m[1].length/2;
    if(level>depth+1 || (index>0&&level===0))flags.hierarchy=false;
    depth=level;
    const label=m[2];
    if(/[<>\[\]{}`*_]/.test(label.replaceAll('<br />',' ').replace(/\*\*[^*]+\*\*/g,s=>s.slice(2,-2))))flags.syntax=false;
    const meta=Object.create(null);
    if(m[3])for(const entry of m[3].split('; ')){
      const kv=entry.split('=');
      const [k,v]=kv;
      if(kv.length!==2||!Object.hasOwn(catalog,k)||!catalog[k].includes(v)||k in meta)flags.syntax=false;
      meta[k]=v;
    }
    const next=lines[index+1]?.match(/^ */)[0].length??0;
    if(meta.numberingOrigin==='original'){
      const family=/[ºª]$/u.test(label)?'ordinal':label.endsWith(')')?'letter':'number';
      if(levels.has(family)&&levels.get(family)!==level)flags.original=false;
      levels.set(family,level);
      originals.push(label.replace(/\\([.)])/g,'$1'));
      if(next<=m[1].length||meta.numbering!=='none'||! /^(?:\d+\\\.|\d+\\?\.[ºª]|[a-z]\\\))$/u.test(label))flags.original=false;
    }
    if((meta.numbering==='arabic')!==(meta.numberingOrigin==='editorial'))flags.editorial=false;
    if(meta.role==='descriptor' && (meta.readable!=='false'||meta.numbering!=='none'||
       !/^\*\*.+\*\*$/.test(label)||label!==label.toUpperCase()))flags.descriptors=false;
    if(meta.role!=='descriptor'&&meta.role!=='heading')labels.push(label);
  }
  const expected=source.split('\n').map(l=>l.match(marker)?.[1]).filter(Boolean);
  flags.original=flags.original&&same(originals,expected);
  try{
    const rows=semanticLabRows(pmd);
    const segments=treeReadingSegments(rows);
    const reading=segments.slice(1).map(s=>s.text).join(' ');
    const compared=compare05(pmd,title,source);
    return {...flags,...compared,consumer:true,
      eco:compared.header&&compared.normalized&&rows.flat().filter(c=>c.role==='descriptor').every(c=>!c.readable),
      punctuation:punctuation(source)===punctuation(reading),
      conjunctions:same(links(source),links(reading)),
      commaBreaks:labels.join(' ').match(/,<br \/>/g)?.length??0,
      misplacedComma:labels.some(s=>/<br \/>\s*,/.test(s)),
      quantityCandidates:labels.filter(s=>/^\*\*.+\*\*$/.test(s)),
      semanticReview:'pending'};
  }catch(error){return {...flags,consumer:false,error:error.message};}
}

export function evidence(file,packet,response,agent){
  const registry=JSON.parse(readFileSync(new URL('requests.json',import.meta.url)));
  const entry=registry.packets.find(x=>x.file===file);
  const c=cases.find(x=>x.id===entry?.id);
  if(!c||!agent?.trim()||!response.trim()||entry.sourceHash!==c.sha256||
    entry.version!==c.version||hash(packet)!==entry.packetHash||packet!==assemble(c,entry.variant))
    throw Error('Identity or input mismatch');
  return {...entry,agent,response,responseHash:hash(response),isolation:'unverified',approval:false};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [file,request,answer,agent,out]=process.argv.slice(2);
  const item=evidence(file,readFileSync(request,'utf8'),readFileSync(answer,'utf8'),agent);
  writeFileSync(out,JSON.stringify(item,null,2)+'\n',{flag:'wx'});
  const body=/^\s*```(?:markdown|md)\r?\n([\s\S]*?)\r?\n```\s*$/.exec(item.response)?.[1];
  console.log(JSON.stringify(body?inspect(cases.find(c=>c.id===item.id),body):{envelope:false},null,2));
}

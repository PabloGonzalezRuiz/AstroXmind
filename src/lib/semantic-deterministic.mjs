// SEM-DET: conservative, pure, browser-compatible draft generator.
const norm=s=>s.replace(/\s+/gu,' ').trim();
const plain=' [numbering=none]';
const descriptor='**PENDIENTE DE DESCRIPCIÓN** [role=descriptor; readable=false; numbering=none]';
const escape=s=>s.replace(/[\\\x60*_[\]<>#&~{}]/gu,'\\$&');
// R10–R14: only explicit colon-led, simple parallel lists; abstain on ambiguous clauses.
export function explicitCoordination(text){
 const m=text.match(/^([^:;.!?]+:)\s+([^:;!?]+)$/u);if(!m)return null;
 const items=m[2].split(/(?<=,)\s+|\s+(?=(?:y|o|ni)\s)/u);
 if(items.length<2||items.length>8||!items.slice(0,-1).every(x=>x.endsWith(','))||!/^(?:y|o|ni)\s/u.test(items.at(-1)))return null;
 if(items.some(x=>x.split(/\s+/).length>9||/[():;]/u.test(x)||/\b(?:que|cuando|aunque|si|pero|porque)\b/iu.test(x)))return null;
 return {parent:m[1],items};
}
// R15: repeated determiner in a short nominal coordination after a shared infinitive.
export function implicitCoordination(text){
 const m=text.match(/^(.+?\b(?:de|a|por|para)\s+)(el|la|los|las)\s+([^,;.!?]+?)\s+(y|o|ni)\s+(el|la|los|las)\s+([^,;!?]+)$/u);
 if(!m)return null;
 const [,prefix,det,left,conj,det2,right]=m;
 if(left.split(/\s+/).length>4||right.split(/\s+/).length>4||/\b(?:que|cuando|si|pero|aunque)\b/u.test(left+' '+right))return null;
 return {parent:prefix.trim(),items:[det+' '+left+' '+conj,det2+' '+right]};
}
export function generateDeterministic(source,title,{revision=2}={}){
 if(!/^Artículo \d+$/u.test(title)||!source.trim())throw Error('Unsupported source');
 const rows=[],literal=[];
 const add=(depth,text,meta=plain)=>rows.push('  '.repeat(depth)+'- '+text+meta);
 add(0,'**'+title+'**',' [role=heading; readable=true; numbering=none]');
 add(1,descriptor,'');
 let depth=0;
 for(const paragraph of source.trim().split(/\r?\n\s*\r?\n|\r?\n(?=\s*(?:\d+\.|[a-z]\))\s)/u)){
  let body=norm(paragraph);if(!body)continue;
  const marker=body.match(/^(\d+\.|[a-z]\))\s+(.+)$/u);
  if(marker){depth=/^\d/u.test(marker[1])?1:depth===0?1:2;add(depth-1,marker[1].slice(0,-1)+'\\'+marker[1].slice(-1),' [numberingOrigin=original; numbering=none]');literal.push(marker[1]);body=marker[2];}
  // R04: split complete sentences conservatively; R07: visual wrap only.
  const chunks=body.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÜÑ])/u);
  for(const chunk of chunks){
   add(depth,descriptor,'');
   const parts=revision>=2?chunk.split(/(?<=;)\s+(?=\p{L})/u):[chunk];
   for(const part of parts.flatMap(p=>revision>=3?p.split(/(?<=,)\s+(?=(?:sin perjuicio de que|cuando proceda,)\b)/u):[p])){const coordination=revision>=4?(explicitCoordination(part)||(revision>=5?implicitCoordination(part):null)):null;if(coordination){literal.push(coordination.parent,...coordination.items);add(depth,escape(coordination.parent));for(const item of coordination.items)add(depth+1,escape(item),' [numbering=arabic; numberingOrigin=editorial]');continue;}literal.push(part);let line='',wrapped=[];for(const word of part.split(' ')){if(line&&line.length+word.length+1>76){wrapped.push(line);line='';}line+=(line?' ':'')+word;}if(line)wrapped.push(line);add(depth,wrapped.map(escape).join('<br />'));}
  }
 }
 if(norm(literal.join(' '))!==norm(source))throw Error('Literal reconstruction mismatch');
 return {pmd:rows.join('\n'),revision,review:'draft',literal:literal.join(' ')};
}

// Extract only the explicit BOE section, never the existing elaboration.
export function buildLegalArticleCatalog(entries){
 const out={};
 for(const [path,text] of Object.entries(entries)){
  const match=path.match(/-articulo-(\d+)\.mdx?$/u);if(!match||typeof text!=='string')continue;
  const n=Number(match[1]),title='Artículo '+n;
  const pieces=text.replace(/\r\n/g,'\n').split(/^## Texto legal consolidado \(BOE\)\s*$/m);
  if(pieces.length!==2)continue;
  let literal=pieces[1].split(/^## /m)[0].trim();
  if(literal.startsWith(title+'\n\n'))literal=literal.slice(title.length).trim();
  else if(/^Artículo \d+/u.test(literal))continue;
  if(!literal||out['article-'+n])continue;
  out['article-'+n]={source:'=== 07 · Objetivo ===\n'+title+'\n\n'+literal+'\n',label:title};
 }
 return Object.fromEntries(Object.entries(out).sort((a,b)=>Number(a[0].slice(8))-Number(b[0].slice(8))));
}

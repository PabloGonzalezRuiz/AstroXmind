import {readdirSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {literalReviewSource} from './semantic-review-sources.mjs';
export function constitutionPilot(root=process.cwd()){
 const dir=join(root,'src/content/docs/fuentes/legislacion/000_constitucion-1978');
 const records=new Map();
 for(const file of readdirSync(dir).sort()){
  const m=file.match(/^\d+-articulo-(\d+)\.mdx?$/u);if(!m)continue;
  const n=Number(m[1]),title='Artículo '+n;
  const text=readFileSync(join(dir,file),'utf8');
  const sections=[...text.matchAll(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)];
  if(sections.length!==1)throw Error('Ambiguous legal section: '+file);
  const body=literalReviewSource(sections[0][1],title).replace(/\r\n?/g,'\n');
  if(!body)throw Error('Empty legal section: '+file);
  if(records.has(n)&&records.get(n).body!==body)throw Error('Conflicting source: '+file);
  records.set(n,{number:n,body,file});
 }
 const articles=[...records.values()].sort((a,b)=>a.number-b.number);
 return {articles,text:articles.map(a=>'Artículo '+a.number+'\n\n'+a.body).join('\n\n')};
}

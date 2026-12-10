import {readdirSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {literalReviewSource} from './semantic-review-sources.mjs';
import {readFrontmatter} from './navigation-content.mjs';
import {canonicalSource} from './semantic-canonical-source.mjs';

export const constitutionDir = 'src/content/docs/fuentes/legislacion/000_constitucion-1978';

export async function canonicalArticleSource(root, path, text) {
 const { navigation } = readFrontmatter(text, path);
 return canonicalSource(root, navigation?.id, path, text);
}

export async function constitutionPilot(root=process.cwd()){
 const dir=join(root,constitutionDir);
 const records=new Map();
 for(const file of readdirSync(dir).sort()){
  const m=file.match(/^\d+-articulo-(\d+)\.mdx?$/u);if(!m)continue;
  const n=Number(m[1]),title='Artículo '+n;
  const path = constitutionDir + '/' + file;
  const text=readFileSync(join(root,path),'utf8');
  const canonical = await canonicalArticleSource(root, path, text);
  const body = canonical?.source ?? legacyArticleSource(text, title, file);
  if(!body)throw Error('Empty legal section: '+file);
  const previous = records.get(n);
  if (previous && previous.body !== body) throw Error('Conflicting source: ' + file);
  if (!previous?.canonical || canonical) records.set(n, {number:n,body,file,...(canonical && {canonical})});
 }
 const articles=[...records.values()].sort((a,b)=>a.number-b.number);
 return {articles,text:articles.map(a=>'Artículo '+a.number+'\n\n'+a.body).join('\n\n')};
}

function legacyArticleSource(text, title, file) {
 const sections = [...text.matchAll(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)];
 if (sections.length !== 1) throw Error('Ambiguous legal section: ' + file);
 return literalReviewSource(sections[0][1], title).replace(/\r\n?/g, '\n');
}

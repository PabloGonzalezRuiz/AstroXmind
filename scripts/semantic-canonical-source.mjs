// Canonical source registry: identity remains in the navigation/catalogue.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {hashText} from '../src/lib/semantic-core.mjs';
import {readFrontmatter} from './navigation-content.mjs';
export const manifestPath='docs/constitucion-fuente-manifest.json';
export async function canonicalSource(root,document,pagePath,pageText){
 const manifest=JSON.parse(readFileSync(resolve(root,manifestPath),'utf8'));
 const matches=manifest.filter(x=>x.id===document);
 const locations=manifest.filter(x=>x.canonical_source?.origin_path===pagePath);
 if(matches.length>1||locations.length>1)throw Error('SEM_SOURCE_DUPLICATE');
 if(locations[0]&&locations[0].id!==document)throw Error('SEM_SOURCE_IDENTITY');
 const item=matches[0],entry=item?.canonical_source;
 if(!entry)return null;
 const n=document.match(/\.Articulo(\d{3})$/)?.[1];
 if(!n||entry.path!=='semantic/sources/constitucion-1978/articulo-'+n+'/original.md'||entry.format!=='markdown-utf8-literal-v1'||! /^[a-f0-9]{64}$/.test(entry.sha256)||! /^[a-f0-9]{40}$/.test(entry.origin_commit)||entry.origin_path!==pagePath||pagePath!=='src/content/docs/'+item.slug+'.mdx')throw Error('SEM_SOURCE_IDENTITY');
 const data=readFrontmatter(pageText,pagePath);
 if(data.navigation?.id!==document||data.slug!==item.slug||data.navigation?.parent!==item.parent_id||data.navigation?.order!==item.order)throw Error('SEM_SOURCE_IDENTITY');
 const sections=[...pageText.matchAll(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)];
 const prefix='Artículo '+Number(n)+'\n\n';
 if(sections.length!==1||!sections[0][1].trim().startsWith(prefix))throw Error('SEM_SOURCE_MIRROR');
 const mirror=sections[0][1].trim().slice(prefix.length);
 const source=readFileSync(resolve(root,entry.path),'utf8');
 if(await hashText(source)!==entry.sha256||source!==mirror)throw Error('SEM_SOURCE_MISMATCH');
 return {source,sourceHash:entry.sha256,path:entry.path,originCommit:entry.origin_commit,sourceId:item.source_id,sourceVersion:item.source_version};
}
export async function assertCanonicalSources(root){
 const manifest=JSON.parse(readFileSync(resolve(root,manifestPath),'utf8'));
 for(const item of manifest.filter(x=>x.canonical_source)){
  const path='src/content/docs/'+item.slug+'.mdx';
  await canonicalSource(root,item.id,path,readFileSync(resolve(root,path),'utf8'));
 }
}

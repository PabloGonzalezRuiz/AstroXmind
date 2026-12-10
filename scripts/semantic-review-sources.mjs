import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import {loadNavigationEntries,loadNavigation} from './navigation-content.mjs';
import {canonicalSource} from './semantic-canonical-source.mjs';
import {hashText} from '../src/lib/semantic-core.mjs';
export async function reviewSources(root){
 const index=loadNavigation(root),entries=loadNavigationEntries(root),out=[];
 let commit=null;
 try{commit=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();}catch{}
 for(const e of entries){
  if(e.draft||!index.nodes[e.navigation?.id]||!/^fuentes\/legislacion\/000_constitucion-1978\/\d+-articulo-\d+\.md$/.test(e.source))continue;
  const path='src/content/docs/'+e.source,text=readFileSync(resolve(root,path),'utf8');
  if(text.includes('ax-semantic:')||!text.includes('**Sin elaboración detectada.**'))continue;
  const sections=[...text.matchAll(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)];
  if(sections.length!==1||!sections[0][1].trim())continue;
  const title=e.title.replace(/^⚪\s*/u,'');
  if(!/^Artículo \d+$/.test(title))continue;
  const canonical=await canonicalSource(root,e.navigation.id,path,text);
  const source=canonical?.source??literalReviewSource(sections[0][1],title);
  if(!source)continue;
  let verifiedCommit=null;
  try{if(commit&&execFileSync('git',['show',commit+':'+path],{cwd:root,encoding:'utf8'})===text)verifiedCommit=commit;}catch{}
  out.push({source,displaySource:sections[0][1].trim(),provenance:{document:e.navigation.id,title,path,commit:verifiedCommit,sourceHash:await hashText(source),...(canonical?{canonicalPath:canonical.path,originCommit:canonical.originCommit}:{}),instructionsVersion:'SEM-REVIEW-CATALOG-01'}});
 }
 return out;
}

// Only the exact editorial title in its own first paragraph is excluded.
export function literalReviewSource(section,title){
 const value=section.trim();
 if(!/^Artículo \d+$/.test(title))return value;
 const prefix=title+'\n\n',crlf=title+'\r\n\r\n';
 return value.startsWith(prefix)?value.slice(prefix.length):value.startsWith(crlf)?value.slice(crlf.length):value;
}

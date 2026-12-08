import {hashText,decodeRecord} from './semantic-core.mjs';

export const objectRoot='semantic/objects/';
export const promptRoot='semantic/prompts/';
export function objectPaths(key){
 if(typeof key!=='string'||! /^(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key))throw Error('SEM_INVALID');
 const base=objectRoot+key+'/';
 return {source:base+'original.md',body:base+'elaboracion.pmd',metadata:base+'metadata.json'};
}
export function promptPath(name,version){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)||!/^\d+\.\d+\.\d+$/.test(version))throw Error('SEM_INVALID');
 return promptRoot+name+'/v'+version+'.md';
}
export async function resolveObject(key,read){
 const p=objectPaths(key);
 const [source,body,json]=await Promise.all([read(p.source),read(p.body),read(p.metadata)]);
 const metadata=JSON.parse(json);
 if(metadata.sourceFile!=='original.md'||metadata.bodyFile!=='elaboracion.pmd'||'source' in metadata||'body' in metadata)throw Error('SEM_INVALID');
 const record={...metadata,source,body};
 decodeRecord(encodeURIComponent(JSON.stringify(record)));
 if(await hashText(source)!==record.sourceHash||await hashText(body)!==record.bodyHash)throw Error('SEM_STALE');
 if(record.review==='validated'&&(record.approval?.revision!==record.revision||record.approval?.bodyHash!==record.bodyHash))throw Error('SEM_INVALID');
 return record;
}
export async function objectFiles(key,record){
 const p=objectPaths(key);
 const {source,body,...metadata}=record;
 if(await hashText(source)!==metadata.sourceHash||await hashText(body)!==metadata.bodyHash)throw Error('SEM_STALE');
 return {[p.source]:source,[p.body]:body,[p.metadata]:JSON.stringify({...metadata,sourceFile:'original.md',bodyFile:'elaboracion.pmd'},null,2)+'\n'};
}

export function referenceMarker(key){
 objectPaths(key);
 return '{/* ax-semantic:ref:'+key+' */}';
}
export function parseReference(value){
 if(!value.startsWith('ref:'))return null;
 const key=value.slice(4);
 objectPaths(key);
 return key;
}
export async function resolveReference(markdown,read){
 const marker=markdown.match(/^\s*\{\/\* ax-semantic:(ref:[^\s]+) \*\/\}[ \t]*\n/);
 if(!marker)return null;
 const key=parseReference(marker[1]);
 const record=await resolveObject(key,read);
 const body=markdown.slice(marker[0].length).trim();
 if(body!==record.body)throw Error('SEM_STALE');
 return {key,record,body,offset:marker[0].length};
}
export async function resolvePrompt(record,read){
 if(typeof record.prompt!=='string'||typeof record.promptVersion!=='string')throw Error('SEM_INVALID');
 const path=promptPath(record.prompt,record.promptVersion);
 const content=await read(path);
 if(typeof content!=='string'||!content.trim())throw Error('SEM_INVALID');
 return {path,content};
}

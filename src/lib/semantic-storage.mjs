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

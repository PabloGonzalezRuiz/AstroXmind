import test from 'node:test';
import assert from 'node:assert/strict';
import {saveSemanticTransaction} from '../src/lib/semantic-git-save.mjs';
const a='a'.repeat(40),b='b'.repeat(40),c='c'.repeat(40),d='d'.repeat(40);
const files={'src/content/docs/fuentes/a.mdx':'Artículo','semantic/objects/a/elaboracion.pmd':'- Texto'};
function fixture({race=false,corrupt=false}={}){
 let reads=0,patches=0;const calls=[];
 const request=async(path,method='GET',body)=>{
 calls.push({path,method,body});
 if(path==='/git/ref/heads/main')return {object:{sha:race&&++reads>1?d:a}};
 if(path==='/git/commits/'+a)return {tree:{sha:b}};
 if(path==='/git/trees')return {sha:c};
 if(path==='/git/commits'&&method==='POST')return {sha:d};
 if(path==='/git/refs/heads/main'){patches++;assert.equal(body.force,false);return {object:{sha:d}};}
 if(path==='/git/commits/'+d)return {tree:{sha:c},parents:[{sha:a}]};
 if(path.startsWith('/contents/')){const key=path.slice(10).split('?')[0];return {type:'file',encoding:'base64',content:Buffer.from(corrupt?'wrong':files[key]).toString('base64')};}
 throw Error(path);
 };
 return {request,calls,get patches(){return patches;}};
}
test('SEM-STORAGE-01.5 single non-forced commit verifies every file',async()=>{
 const f=fixture();assert.equal((await saveSemanticTransaction({request:f.request,branch:'main',expectedHead:a,files,message:'test'})).sha,d);
 assert.equal(f.patches,1);assert.equal(f.calls.find(x=>x.path==='/git/trees').body.tree.length,2);
});
test('SEM-STORAGE-01.5 conflict prevents ref update; mismatched content never confirms success',async()=>{
 const f=fixture({race:true});await assert.rejects(saveSemanticTransaction({request:f.request,branch:'main',expectedHead:a,files,message:'test'}),/GITHUB_CONFLICT/);assert.equal(f.patches,0);
 const g=fixture({corrupt:true});await assert.rejects(saveSemanticTransaction({request:g.request,branch:'main',expectedHead:a,files,message:'test'}),/GITHUB_CONFLICT/);
});

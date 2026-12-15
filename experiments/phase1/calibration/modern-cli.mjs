import assert from 'node:assert/strict';
import {core} from './verified-lab-core.mjs';
import {readFileSync,statSync} from 'node:fs';
import {auditReturn,createSession,openSession} from './modern-session.mjs';
import {recover,hash} from './modern.mjs';

function read(path){
 assert.ok(statSync(path).size<=8*1024*1024);
 return readFileSync(path);
}
const [command,a,b,c,...extra]=process.argv.slice(2);
assert.ok(!extra.length);
if(command==='create' && a && b && c){
 const pmd=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(read(a));
 const {base}=createSession(core,b,pmd,c,new Map());
 console.log(JSON.stringify({baseHash:hash(base)}));
}else if(['audit','review'].includes(command) && a && b && !c){
 const base=command==='audit'?read(a):openSession(core,a).base;
 const incoming=read(b);
 const report=auditReturn(core,base,incoming);
 if(command==='review')report.recovery=recover(core,a,incoming).state;
 console.log(JSON.stringify(report,null,2));
}else throw Error('create PMD NEW_DIR TITLE | audit BASE RETURN | review TRUSTED_DIR RETURN');

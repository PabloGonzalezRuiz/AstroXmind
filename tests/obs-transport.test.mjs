import test from 'node:test';
import assert from 'node:assert/strict';
import {createDiagnostics} from '../src/lib/diagnostics.mjs';
import {createDiagnosticTransport,prepareDiagnosticReport} from '../src/lib/diagnostics-transport.mjs';
import {createReceiver} from '../scripts/diagnostics-receiver.mjs';
const revision='a'.repeat(40),origin='https://example.test';
const report=()=>createDiagnostics({release:revision}).report();
test('disabled and unconsented transports make no request',async()=>{
 let calls=0;const fetcher=async()=>{calls++;};
 for(const endpoint of [undefined,'http://example.test','https://user:pass@example.test']){
 const t=createDiagnosticTransport({endpoint,fetcher});await assert.rejects(t.send({consent:true}),/OBS_TRANSPORT_DISABLED/);}
 const t=createDiagnosticTransport({endpoint:origin,fetcher});await assert.rejects(t.send({preview:prepareDiagnosticReport(report())}),/OBS_CONSENT_REQUIRED/);assert.equal(calls,0);
});
test('exact preview, private receiver, sanitized payload and withdrawal',async()=>{
 const receiver=createReceiver({origin,allowedRevisions:new Set([revision])});
 const preview=prepareDiagnosticReport({...report(),secret:'SECRET'});
 const t=createDiagnosticTransport({endpoint:origin,fetcher:async(url,opts)=>{
 assert.equal(url,new URL(origin).href);assert.equal(opts.credentials,'omit');assert.equal(opts.redirect,'error');assert.equal(opts.referrerPolicy,'no-referrer');assert.equal(opts.body,preview);assert.doesNotMatch(opts.body,/SECRET/);
 const result=receiver.receive({requestOrigin:origin,body:opts.body});return {ok:result.status===201,json:async()=>result};}});
 await assert.rejects(t.send({preview:preview+' ',consent:true}),/OBS_REPORT_INVALID/);
 const {receipt}=await t.send({preview,consent:true});assert.equal(receiver.reports().length,1);assert.equal(receiver.withdraw(receipt),true);assert.equal(receiver.reports().length,0);
});
test('receiver rejects bad origins, oversized bodies, invalid revisions and full store; expiry purges',()=>{
 let time=0;const r=createReceiver({origin,allowedRevisions:new Set([revision]),now:()=>time,maxReports:1,ttlMs:100});
 const body=prepareDiagnosticReport(report());assert.equal(r.receive({requestOrigin:'wrong',body}).status,403);assert.equal(r.receive({requestOrigin:origin,body:'x'.repeat(40000)}).status,413);assert.equal(r.receive({requestOrigin:origin,body:'{}'}).status,400);
 assert.equal(r.receive({requestOrigin:origin,body:JSON.stringify({...report(),revision:'b'.repeat(40)})}).status,400);
 assert.equal(r.receive({requestOrigin:origin,body}).status,201);assert.equal(r.receive({requestOrigin:origin,body}).status,429);time=101;assert.equal(r.reports().length,0);
});
test('network failures preserve local report and return fixed code',async()=>{
 const d=createDiagnostics({release:revision});const preview=prepareDiagnosticReport(d.report());const t=createDiagnosticTransport({endpoint:origin,diagnostics:d,fetcher:async()=>{throw Error('SECRET');}});
 await assert.rejects(t.send({preview,consent:true}),/OBS_SEND_FAILED/);assert.equal(d.report().events.at(-1).code,'OBS_SEND_FAILED');assert.doesNotMatch(JSON.stringify(d.report()),/SECRET/);
});

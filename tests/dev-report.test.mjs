import test from 'node:test';
import assert from 'node:assert/strict';
import {developmentReport} from '../scripts/dev-report.mjs';
const sha='a'.repeat(40),file='src/lib/example.mjs',regression='tests/example.test.mjs';
const context={sha,base:'HEAD^',status:'blocked',functionalFiles:[file],candidateTests:[regression],missingEvidence:[file],errors:['Sin evidencia OBS: '+file]};
test('DEV-REPORT-01 exact gate path and phase-only CI failure, safe reproduction',()=>{
 const r=developmentReport(context,[{schemaVersion:1,revision:sha,phases:[{phase:'build',outcome:'failure',secret:'DO_NOT_COPY'}]}]);
 assert.equal(r.issues[0].file,file);assert.equal(r.issues[1].file,null);assert.equal(r.issues[1].reproduce,'npm run build');assert.deepEqual(r.testCommands,['node --test '+regression]);assert.ok(!JSON.stringify(r).includes('DO_NOT_COPY'));
});
test('DEV-REPORT-01 stale results and hostile paths excluded; no false success',()=>{
 const r=developmentReport({...context,candidateTests:['tests/a;echo.test.mjs','tests/../bad.test.mjs'],functionalFiles:['src/../secret']},[{schemaVersion:1,revision:'b'.repeat(40),phases:[{phase:'check',outcome:'failure'}]}]);
 assert.equal(r.ignored,1);assert.deepEqual(r.relatedFiles,[]);assert.deepEqual(r.testCommands,[]);assert.equal(r.issues.length,1);assert.equal(r.preflightStatus,'blocked');
});
test('DEV-REPORT-01 unknown phase not echoed and duplicate failures collapsed',()=>{
 const input={schemaVersion:1,revision:sha,phases:[{phase:'build',outcome:'failure'},{phase:'unknown-secret',outcome:'failure'}]};
 const r=developmentReport({...context,errors:[],missingEvidence:[],status:'advisory-ok'},[input,input]);assert.equal(r.issues.length,1);assert.ok(!JSON.stringify(r).includes('unknown-secret'));
});

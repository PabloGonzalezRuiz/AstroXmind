import {readFileSync,statSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {ciReport} from './diagnostics-ci.mjs';
import {aggregateReports} from './analyze-diagnostics.mjs';
import {localPreflight} from './dev-preflight.mjs';

const commands={checkout:null,setup:null,lockfile:'test -f package-lock.json',install:'npm ci --no-audit --no-fund',check:'npm run check',build:'npm run build',verify:'test -f dist/index.html',package:'node scripts/package-local-wiki.mjs',upload:null,deploy:null};
const safePath=p=>typeof p==='string'&&/^(src|scripts|tests|docs|examples|config|semantic)\/[a-zA-Z0-9_./-]+$/.test(p)&&p.split('/').every(x=>x&&x!=='.'&&x!=='..');
const safeTest=p=>safePath(p)&&/^tests\/[\w.-]+\.test\.mjs$/.test(p);
export function developmentReport(context,inputs=[]){
 const sha=context.sha;
 if(!/^[a-f0-9]{40}$/.test(sha))throw Error('Invalid revision');
 const base=context.base==='HEAD^'||/^[a-f0-9]{40}$/.test(context.base)?context.base:'HEAD^';
 const issues=[],seen=new Set();let ignored=0;
 const add=x=>{const key=JSON.stringify(x);if(!seen.has(key)){seen.add(key);issues.push(x);}};
 const files=(context.functionalFiles??[]).filter(safePath).sort();
 const tests=(context.candidateTests??[]).filter(safeTest).sort();
 for(const file of (context.missingEvidence??[]).filter(safePath))add({phase:'quality.gate',code:'OBS_GATE_REJECTED',file,test:null,reproduce:'npm run obs:gate -- '+base,confidence:'exact'});
 if((context.errors??[]).length>(context.missingEvidence??[]).length)add({phase:'quality.gate',code:'OBS_GATE_REJECTED',file:null,test:null,reproduce:'npm run obs:gate -- '+base,confidence:'phase-only'});
 for(const report of inputs.filter(x=>Array.isArray(x?.phases))){
  if(report.schemaVersion!==1||report.revision!==sha){ignored++;continue;}
  // Reuse the CI producer's allowlist rather than echoing arbitrary report fields.
  const env={GITHUB_SHA:sha};
  for(const p of report.phases){if(Object.hasOwn(commands,p?.phase)&&typeof p.outcome==='string')env['AX_'+p.phase.toUpperCase()]=p.outcome;}
  for(const p of ciReport(env).phases)if(p.outcome==='failure'||p.outcome==='cancelled')add({phase:p.phase,code:p.outcome==='failure'?'CI_FAILURE':'CI_CANCELLED',file:null,test:null,reproduce:commands[p.phase],confidence:'phase-only'});
 }
 const runtime=aggregateReports(inputs.filter(x=>!Array.isArray(x?.phases)));
 for(const group of runtime.groups){if(group.revision!==sha){ignored++;continue;}add({phase:group.phase,code:group.code,file:null,test:null,reproduce:null,confidence:'phase-only',reports:group.reports});}
 return {schemaVersion:1,sha,base,issues,relatedFiles:files,candidateTests:tests,testCommands:tests.map(t=>'node --test '+t),ignored,rejected:runtime.rejected,duplicates:runtime.duplicates,preflightStatus:context.status,conclusion:'Diagnostic only; missing file/test attribution is unknown, not guessed. Required CI and OBS-GATE remain mandatory.'};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const [base='HEAD^',...paths]=process.argv.slice(2);
  if(paths.length>100)throw Error('Maximum 100 reports');
  const inputs=paths.map(p=>{try{if(statSync(p).size>100000)return null;return JSON.parse(readFileSync(p,'utf8'));}catch{return null;}});
  const result=developmentReport(localPreflight(base),inputs);
  console.log(JSON.stringify(result,null,2));
  if(result.issues.length||result.preflightStatus!=='advisory-ok')process.exitCode=1;
 }catch(e){console.error('[DEV-REPORT] Unable to generate report');process.exitCode=2;}
}

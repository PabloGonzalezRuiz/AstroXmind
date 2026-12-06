import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const allowedOutcomes=new Set(['success','failure','cancelled','skipped']);
const phases=['checkout','setup','lockfile','install','check','build','verify','package','upload','deploy'];
// Only GitHub Actions' fixed step outcomes, not logs, commands or secrets.
export function ciReport(env) {
  return {schemaVersion:1,revision:/^[a-f0-9]{40}$/.test(env.GITHUB_SHA??'')?env.GITHUB_SHA:'local',
    phases:phases.filter(phase=>allowedOutcomes.has(env[`AX_${phase.toUpperCase()}`])).map(phase=>({phase,outcome:env[`AX_${phase.toUpperCase()}`]}))};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const report=JSON.stringify(ciReport(process.env),null,2)+'\n';
  writeFileSync('astroxmind-ci-diagnostics.json',report);
  console.log(report);
}

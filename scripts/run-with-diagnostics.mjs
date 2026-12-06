import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

export const cliPhases=Object.freeze(['ts.parse','ts.validate','ts.export','ts.native','python.convert','python.reference','pandoc.render','pmd.bridge','wiki.build','wiki.package','tts.generate']);
export function runDiagnosticCommand(phase,command,args,{spawn=spawnSync,now=()=>Date.now(),revision=process.env.GITHUB_SHA}={}){
  if(!cliPhases.includes(phase)||typeof command!=='string'||!command)throw Error('Fase CLI no registrada o comando ausente.');
  const start=now();
  // The explicitly supplied local command still runs normally. The report
  // never stores its executable, arguments, working directory or output.
  const result=spawn(command,args,{stdio:'inherit',shell:false});
  const status=Number.isInteger(result.status)&&result.status>=0&&result.status<=255?result.status:null;
  return {schemaVersion:1,revision:typeof revision==='string'&&/^[a-f0-9]{40}$/.test(revision)?revision:'local',phase,
    outcome:status===0?'ok':'error',code:status===0?'OK':result.error?'SPAWN_FAILED':status===null?'INTERRUPTED':'NONZERO_EXIT',exitCode:status,
    elapsedMs:Math.max(0,Math.round((now()-start)/100)*100)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [phase,command,...args]=process.argv.slice(2);
  if(!cliPhases.includes(phase)||!command){console.error('Uso: npm run diagnostics:run -- <fase registrada> <comando> [argumentos]');process.exitCode=2;}
  else{const report=runDiagnosticCommand(phase,command,args);console.error('[OBS] '+JSON.stringify(report));process.exitCode=report.exitCode??1;}
}

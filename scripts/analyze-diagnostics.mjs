import {readFileSync,statSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {sanitizeDiagnosticReport} from '../src/lib/diagnostics.mjs';

export function aggregateReports(inputs){
  const groups=new Map();let accepted=0,rejected=0;
  const unique=new Set();let duplicates=0;
  for(const input of inputs){
    const report=sanitizeDiagnosticReport(input);
    if(!report){rejected++;continue;}
    const serialized=JSON.stringify(report);
    if(unique.has(serialized)){duplicates++;continue;}unique.add(serialized);accepted++;
    const seen=new Set();
    for(const event of report.events){
      if(event.outcome!=='error'&&event.outcome!=='warning')continue;
      const signature=[report.revision,report.surface,report.browser,report.platform,event.phase,event.code,event.type,event.outcome,event.kind??'unspecified'];
      const key=JSON.stringify(signature);
      const group=groups.get(key)??{revision:report.revision,surface:report.surface,browser:report.browser,platform:report.platform,phase:event.phase,code:event.code,type:event.type,outcome:event.outcome,kind:event.kind??'unspecified',events:0,reports:0};
      group.events++;if(!seen.has(key)){group.reports++;seen.add(key);}groups.set(key,group);
    }
  }
  return {schemaVersion:1,accepted,rejected,duplicates,groups:[...groups.values()].sort((a,b)=>b.reports-a.reports||b.events-a.events||a.phase.localeCompare(b.phase))};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const files=process.argv.slice(2);
  if(files.length===0||files.length>1000){console.error('Indica entre 1 y 1000 informes JSON.');process.exitCode=2;}
  else{
    const inputs=files.map(file=>{try{if(statSync(file).size>100_000)return null;return JSON.parse(readFileSync(file,'utf8'));}catch{return null;}});
    console.log(JSON.stringify(aggregateReports(inputs),null,2));
  }
}

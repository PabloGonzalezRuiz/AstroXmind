import { spawnSync } from 'node:child_process';
import { mkdtempSync,mkdirSync,rmSync,readFileSync,readdirSync,writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join,resolve,dirname } from 'node:path';
import { fileURLToPath,pathToFileURL } from 'node:url';
import { tt05CoreCommit,tt05CoreAsset } from '../src/lib/tt05-core-pin.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const target=resolve(root,'public',tt05CoreAsset);
import {coreReady} from './verified-core.mjs';
import proof from './tt05-proof.json' with {type:'json'};

if(coreReady(target,tt05CoreCommit,fileURLToPath(import.meta.url),proof)){
  console.log('TT05: motor y licencias verificados',tt05CoreCommit);
}else{
  await prepareCore();
}

async function prepareCore(){
  let stopBuild;
  let buildError;
  const repo=mkdtempSync(join(tmpdir(),'astroxmind-tt05-'));
  const run=(command,args,{capture=false}={})=>{
    const result=spawnSync(command,args,{cwd:repo,encoding:'utf8',stdio:capture?['ignore','pipe','inherit']:'inherit'});
    if(result.status!==0)throw Error(`TT05 build failed: ${command}`);
    return result.stdout?.trim();
  };
  try{
    run('git',['init','-q']);
    run('git',['fetch','--depth=1','https://github.com/PabloGonzalezRuiz/xmind-md-ts.git',tt05CoreCommit]);
    run('git',['checkout','--detach','FETCH_HEAD']);
    if(run('git',['rev-parse','HEAD'],{capture:true})!==tt05CoreCommit)throw Error('TT05 revision mismatch');
    if(!process.env.npm_execpath)throw Error('Run npm run prepare:tt05');
    run(process.execPath,[process.env.npm_execpath,'ci','--ignore-scripts','--no-audit','--no-fund']);
    mkdirSync(dirname(target),{recursive:true});
    // Bundle only the browser-safe native bridge, not the CLI or Node adapters.
    const {build,stop}=await import(pathToFileURL(join(repo,'node_modules/esbuild/lib/main.js')).href);
    stopBuild=stop;
    const bundle=await build({absWorkingDir:repo,stdin:{contents:'export {zipSync,strToU8} from "fflate";export {originalEnumerationMarkerPng,ORIGINAL_ENUMERATION_MARKER_SHA256,projectNativeEnumerationTreeTable,applyNativeOriginalEnumeration} from "./src/adapters/xmind/native-enumeration.ts";export {descriptiveMarkerPng,DESCRIPTIVE_MARKER_SHA256,projectNativeDescriptiveTreeTable,applyNativeDescriptiveTreeTable} from "./src/adapters/xmind/native-descriptive.ts";export {readNativeXMind} from "./src/adapters/xmind/native-reader.ts";export {exportNativeTreeTablePmd,editNativeTreeTablePmd,restoreNativeTreeTablePmd} from "./src/adapters/xmind/native-treetable-pmd.ts";',resolveDir:repo},outfile:target,bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,legalComments:'linked',metafile:true});
    // Preserve the license of every dependency actually included in the bundle.
    const packages=new Set(Object.keys(bundle.metafile.inputs).map(p=>p.replaceAll('\\','/').match(/(?:^|\/)node_modules\/((?:@[^/]+\/)?[^/]+)\//)?.[1]).filter(Boolean));
    const notices=[`xmind-md-ts · ${tt05CoreCommit}\n${readFileSync(join(repo,'LICENSE'),'utf8')}`];
    for(const name of [...packages].sort()){
      const dir=join(repo,'node_modules',name),metadata=JSON.parse(readFileSync(join(dir,'package.json'),'utf8'));
      const license=readdirSync(dir).find(n=>/^licen[cs]e(?:\..*)?$/i.test(n));
      if(!license)throw Error(`Missing bundled dependency license: ${name}`);
      notices.push(`${name} ${metadata.version} · ${metadata.license}\n${readFileSync(join(dir,license),'utf8')}`);
    }
    writeFileSync(target+'.LICENSE.txt',notices.join('\n\n--------------------\n\n'));
    console.log(`TT05: bundled pinned core ${tt05CoreCommit}`);
  }catch(error){
    buildError=error;
    throw error;
  }finally{
    try{
      if(stopBuild) await stopBuild();
    }finally{
      try{rmSync(repo,{recursive:true,force:true,maxRetries:10,retryDelay:200});}
      catch(error){
        if(!buildError && !['EPERM','EBUSY','EACCES'].includes(error.code)) throw error;
        console.warn(`TT05: temporary cleanup failed (${error.code}); directory retained: ${repo}`);
      }
    }
  }
}

import {readFileSync} from 'node:fs';
import {posix} from 'node:path';
import {pathToFileURL} from 'node:url';
import ts from 'typescript';

const read=file=>readFileSync(file,'utf8');
const cache=new Map();
export function dependencies(file){
  if(!cache.has(file)){
    const refs=ts.preProcessFile(read(file),true,true).importedFiles;
    cache.set(file,refs.map(ref=>ref.fileName).filter(name=>name.startsWith('.'))
      .map(name=>posix.join(posix.dirname(file),name)));
  }
  return cache.get(file);
}

// Inventario estático de imports relativos con extensión explícita. Incluye la entrada.
export function reachable(entry){
  const found=new Set();
  function visit(file){
    if(found.has(file)||!/[.](mjs|js|ts)$/.test(file))return;
    found.add(file);
    for(const to of dependencies(file))visit(to);
  }
  visit(entry);
  return found;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const entries=['scripts/tt05-bridge.mjs','scripts/tt-native-create.mjs',
    'src/lib/semantic-lab-xmind.mjs','experiments/phase1/calibration/modern.mjs'];
  const manifest=JSON.parse(read('package.json'));
  console.log(JSON.stringify({
    dependencies:Object.keys(manifest.dependencies).length,
    devDependencies:Object.keys(manifest.devDependencies).length,
    modules:entries.map(entry=>{
      const files=[...reachable(entry)].sort();
      return {entry,count:files.length,files};
    })
  },null,2));
}

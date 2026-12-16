import {execFileSync,spawnSync} from 'node:child_process';
import {readFileSync,existsSync,lstatSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {dirname,resolve} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {coreReady} from './verified-core.mjs';
import {tt05CoreCommit,tt05CoreAsset} from '../src/lib/tt05-core-pin.mjs';
import proof from './tt05-proof.json' with {type:'json'};

const git=(...args)=>execFileSync('git',args,{encoding:'utf8',stdio:['ignore','pipe','pipe']}).trimEnd();
const read=f=>readFileSync(f,'utf8');
const json=f=>JSON.parse(read(f));
const maintenance=new Set(['AGENTS.md','docs/00-master-prompt.md','docs/09-continuation.md','docs/ROADMAP.md','docs/performance.md','docs/work-context.json']);
const table='examples/astro-component-lab/src/components/';

const scripts=json(new URL('../package.json',import.meta.url)).scripts;
const groups=['navigation','catalog','transform','programa','editor-programa','estudio','semantic','security'];
function unitFiles(group){
  const cmd=scripts['test:'+group];
  if(!cmd?.startsWith('node --test '))throw Error(group);
  return cmd.slice('node --test '.length).split(' ');
}

const navigationFile=path=>/^scripts\/(navigation-integration|navigation-content|branch-export|document-graph|reference-validation)\.mjs$/.test(path);
const ecoFile=path=>/^src\/lib\/eco\/(eco-reading|eco-rhythm|eco-selection-menu|eco-target-identity|markdown-reading|piper-player|tree-reading-core|tree-table-reading)\.mjs$/.test(path);

export function plan(files){
  const areas=new Set(),checks=new Set();
  // Sólo suites ejecutables sin dist. Una ruta nueva, mixta o desconocida no entra aquí.
  if(files.length && files.every(path=>groups.some(g=>unitFiles(g).includes(path)))){
    const affected=groups.filter(g=>unitFiles(g).some(path=>files.includes(path)));
    for(const g of affected)checks.add('test:'+g);
    return {mode:'UNIT',areas:['general'],checks:[...checks],reason:'Sólo pruebas unitarias registradas'};
  }
  const navigation=files.some(navigationFile),eco=files.some(ecoFile);
  let full=!files.length,standard=false;
  for(const path of files){
    if(maintenance.has(path)){areas.add('documentación');continue;}
    standard=true;
    if((navigation||eco)&&/^docs\/observability\/evidence\/[a-z0-9-]+\.json$/.test(path)){
      checks.add('check:fast');
    }else if(navigationFile(path)||(navigation&&unitFiles('navigation').includes(path))){
      areas.add('wiki');checks.add('navigation:check');checks.add('test:navigation');
    }else if(ecoFile(path)||(eco&&path==='tests/component-catalog.test.mjs')){
      areas.add('Eco');areas.add('TreeTable');checks.add('test:catalog');
    }else if(path.startsWith('src/content/docs/')&&/\.mdx?$/.test(path)){
      areas.add('wiki');checks.add('navigation:check');checks.add('test:navigation');
      checks.add('test:semantic');checks.add('semantic:check');
      if(/aurora/i.test(path))areas.add('Aurora');
      if(path.includes('/legislacion/'))areas.add('legislación');
    }else if(path==='src/lib/control-estudio.mjs'){
      areas.add('TAI');checks.add('test:estudio');
    }else if(path===table+'tree-table.css'||path===table+'TreeTable.astro'){
      areas.add('TreeTable');checks.add('test:catalog');checks.add('test:transform');
    }else if(/^src\/lib\/semantic-(batch-ui|editor|lab)\.mjs$/.test(path)){
      if(path==='src/lib/semantic-lab.mjs')areas.add('XMind');
      areas.add('PMD');checks.add('test:semantic');checks.add('test:security');checks.add('semantic:check');
    }else{
      full=true;
      for(const [re,area] of [[/tt05|xmind/i,'XMind'],[/semantic|prompt/i,'PMD-AI'],[/editor/i,'editor'],[/piper|reading/i,'Eco'],[/programa|oposiciones/i,'TAI'],[/^\.github/,'GitHub Actions'],[/obs-|diagnostic/,'diagnóstico']])
        if(re.test(path))areas.add(area);
    }
  }
  if(!areas.size)areas.add('general');
  if(areas.has('documentación'))checks.add('check:fast');
  return {mode:full?'FULL':standard?'STANDARD':'FAST',areas:[...areas],
    checks:full?['check:full']:[...checks],reason:full?'Alcance global, incierto o vacío':standard?'Controles por impacto local':'Sólo mantenimiento explícito'};
}

export function changed(base){
  if(!/^[a-f0-9]{40}$/.test(base))throw Error('Base no verificable');
  const list=(...args)=>git(...args).split('\0').filter(Boolean);
  return [...new Set([...list('diff','--no-renames','--name-only','-z',base,'--'),
    ...list('diff','--cached','--no-renames','--name-only','-z',base,'--'),
    ...list('ls-files','--others','--exclude-standard','-z')])];
}

export function ciScope(files,pr){
  const {mode,areas}=plan(files);
  const docs=pr && mode==='FAST';
  const full=!pr || mode==='FULL';
  const lab=!docs && (full || areas.includes('TreeTable'));
  const unit=pr && mode==='UNIT';
  const site=!docs && !unit;
  const native=pr && (full || areas.includes('XMind') || files.includes(table+'TreeTable.astro'));
  const browser=pr && (native || lab || areas.includes('PMD'));
  return {docs,lab,native,unit,site,browser};
}

function docs(){
  const required=[...maintenance,...Object.values(json('docs/work-context.json')).flat()];
  for(const item of required){
    const [f,term]=item.split('#');
    if(!lstatSync(f).isFile()||term&&!read(f).includes(term))throw Error(item);
    if(f.endsWith('.md'))for(const [,url] of read(f).matchAll(/\]\(([^\s)]+)\)/g)){
      if(!/^(?:https?:|mailto:|#|\/)/.test(url)&&!existsSync(resolve(dirname(f),url.split('#')[0])))throw Error(f+' → '+url);
    }
  }
  for(const [f,[size,,hash]] of Object.entries(json('docs/perf-history.json'))){
    const bytes=Buffer.from(read(f).replaceAll('\r\n','\n'));
    if(bytes.length!==size||createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Histórico alterado '+f);
  }
  console.log('Documentación, índice e históricos OK');
}

function explicitBase(args){
  if(args.length!==2||args[0]!=='--base')throw Error('Usar --base <commit>');
  const base=git('rev-parse','--verify','--end-of-options',args[1]+'^{commit}');
  git('merge-base','--is-ancestor',base,'HEAD');
  return base;
}

function runUnits(selected){
  const tests=new Set(selected.flatMap(unitFiles));
  if(!tests.size)throw Error('Faltan pruebas');
  const run=spawnSync(process.execPath,['--test','--test-concurrency=4',...tests],{stdio:'inherit'});
  if(run.status!==0)process.exit(run.status??1);
}

function main(command,args){
  if(command==='docs')return docs();
  if(command==='ci'){
    const pr=process.env.GITHUB_EVENT_NAME==='pull_request';
    let files=[];
    if(pr){
      try{files=changed(process.env.PR_BASE||'');}catch{} // Base incierta exige FULL
    }
    for(const [key,value] of Object.entries(ciScope(files,pr)))console.log(key+'='+value);
    return;
  }
  if(command==='unit')return runUnits(args.length?args:groups);
  let files=[],base=null;
  try{
    base=args.length===0 ? git('merge-base','HEAD','origin/main') : explicitBase(args);
    files=changed(base);
  }catch(error){
    if(args.length)throw error;
    base=null;
  }
  const result=plan(files);
  if(command==='status'){
    const index=json('docs/work-context.json');
    console.log(JSON.stringify({branch:git('branch','--show-current'),head:git('rev-parse','HEAD'),base,
      paths:files.slice(0,20),count:files.length,dirty:!!git('status','--porcelain'),...result,
      context:result.areas.flatMap(a=>index[a]||[]),checkpoint:'docs/09-continuation.md',
      coreReady:coreReady('public/'+tt05CoreAsset,tt05CoreCommit,fileURLToPath(new URL('./prepare-tt05-core.mjs',import.meta.url)),proof),
      piperPresent:existsSync('public/generated/piper/es_ES-davefx-medium.onnx'),installed:existsSync('node_modules/astro/package.json'),
      next:'npm run check:affected'},null,2));return;
  }
  if(command!=='affected'||!process.env.npm_execpath)throw Error('Usar npm run check:affected');
  console.log(result);
  // Los grupos independientes comparten el mismo ejecutor que npm run check.
  const selected=result.checks.filter(c=>c.startsWith('test:')).map(c=>c.slice(5));
  if(selected.length)runUnits(selected);
  for(const check of result.checks.filter(c=>!c.startsWith('test:'))){
    const run=spawnSync(process.execPath,[process.env.npm_execpath,'run',check],{stdio:'inherit'});
    if(run.status!==0)process.exit(run.status??1);
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)main(process.argv[2],process.argv.slice(3));

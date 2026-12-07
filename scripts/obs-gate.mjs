import {execFileSync} from 'node:child_process';
import {readFileSync,statSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {fromMarkdown} from 'mdast-util-from-markdown';
import {mdxFromMarkdown} from 'mdast-util-mdx';
import {mdxjs} from 'micromark-extension-mdxjs';
import {diagnosticPhases,diagnosticCode} from '../src/lib/diagnostics.mjs';

export const functional = p => /^(src\/|scripts\/|examples\/|\.github\/workflows\/)/.test(p) && /\.(?:[cm]?[jt]sx?|astro|mdx|css|scss|json|ya?ml|py|sh|ps1)$/.test(p) && !/(?:^|\/)tests?\//.test(p) || /^(?:package(?:-lock)?\.json|astro\.config\..+|tsconfig.*\.json)$/.test(p);
const evidencePath = p => /^docs\/observability\/evidence\/[a-z0-9-]+\.json$/.test(p);
const testPath = p => /^tests\/[a-zA-Z0-9_.-]+\.test\.mjs$/.test(p);
// Only existing editorial documents are eligible. Compare parsed executable
// structure, not commit messages, author names or the file extension alone.
export function editorialChange(path, before, after) {
  if (!/^src\/content\/docs\/.+\.mdx$/.test(path) || typeof before !== 'string' || typeof after !== 'string') return false;
  function signature(source) {
    const normalized=source.replace(/\r\n/g,'\n');
    const fm=normalized.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
    if (!fm) throw Error('Missing frontmatter');
    const metadata=fm[1].split('\n').filter(line=>!/^# astroxmind-revision: [a-f0-9-]{36} \| previous-blob: [a-f0-9]{40} \| saved-at: [0-9T:.Z-]+$/.test(line)).join('\n');
    const ast=fromMarkdown(normalized.slice(fm[0].length),{extensions:[mdxjs()],mdastExtensions:[mdxFromMarkdown()]});
    const executable=[];
    const clean=value=>Array.isArray(value)?value.map(clean):value&&typeof value==='object'?Object.fromEntries(Object.entries(value).filter(([k])=>!['position','data'].includes(k)).map(([k,v])=>[k,clean(v)])):value;
    const safeUrl=value=>typeof value==='string' && !/^[\s\u0000-\u0020]*[a-z][a-z0-9+.-]*:/i.test(value.replace(/[\u0000-\u0020]/g,'')) || /^(https?:|mailto:)/i.test(value??'');
    function visit(node, context = []) {
      if (['link','image','definition'].includes(node.type) && !safeUrl(node.url)) throw Error('Unsupported URL');
      if (['mdxjsEsm','mdxFlowExpression','mdxTextExpression','html'].includes(node.type)) executable.push(['context',context]);
      if (['mdxjsEsm','mdxFlowExpression','mdxTextExpression','html'].includes(node.type)) executable.push([node.type,node.value]);
      else if (['mdxJsxFlowElement','mdxJsxTextElement'].includes(node.type)) {
        // Only plain literal TreeTable calls can contain freely edited study text.
        // Other components (including their slots) are compared in full.
        const attrs=node.attributes??[];
        if(node.name!=='TreeTable'||attrs.some(a=>a.type!=='mdxJsxAttribute'||typeof a.value!=='string')) {executable.push(['component',context,clean(node)]);return;}
        executable.push(['open',context,node.type,node.name,clean(attrs)]);
        for(const child of node.children??[])visit(child,[...context,node.type,node.name]);
        executable.push(['close',node.name]);
        return;
      }
      for(const child of node.children??[])visit(child,[...context,node.type]);
    }
    visit(ast);
    return JSON.stringify([metadata,executable]);
  }
  try{return signature(before)===signature(after);}catch{return false;}
}
export function validateGate(changed, read, exists, readBefore = ()=>undefined) {
  const required=changed.filter(p=>functional(p)&&!(exists(p)&&p.endsWith('.mdx')&&editorialChange(p,readBefore(p),read(p)))), errors=[], covered=new Set(), tests=new Set();
  if(!required.length)return {errors,tests:[]};
  for(const path of changed.filter(evidencePath)){
    if(!exists(path))continue;
    let e;try{e=JSON.parse(read(path));}catch{errors.push('Evidencia JSON inválida: '+path);continue;}
    if(!e||!Array.isArray(e.files)||!e.files.length||!Array.isArray(e.phases)||!e.phases.length||!e.phases.every(p=>diagnosticPhases.includes(p))||!Array.isArray(e.codes)||!e.codes.length||!e.codes.every(c=>typeof c==='string'&&c!=='UNKNOWN'&&diagnosticCode(c)===c)||!Array.isArray(e.tests)||!e.tests.length||!['inducedFailure','sanitizedResult','limitations'].every(k=>typeof e[k]==='string'&&e[k].trim().length>=12)){
      errors.push('Contrato de evidencia incompleto: '+path);continue;
    }
    for(const p of e.files){if(typeof p!=='string'||!functional(p)||!changed.includes(p))errors.push('Archivo declarado no pertenece al cambio: '+path);else covered.add(p);}
    for(const p of e.tests){if(typeof p!=='string'||!testPath(p)||!changed.includes(p)||!exists(p))errors.push('Prueba nueva o modificada requerida: '+path);else tests.add(p);}
  }
  for(const p of required)if(!covered.has(p))errors.push('Sin evidencia OBS: '+p);
  return {errors,tests:[...tests].sort()};
}
function git(args){return execFileSync('git',args,{encoding:'utf8'}).trim();}
/** A manual branch validation covers the complete change since main, not
 * only the last commit. An explicit base remains mandatory if main itself
 * is manually validated. Never silently accept an empty diff. */
export function resolveGateBase({base,event,ref},runGit=git){
  if(event==='workflow_dispatch' && !base){
    if(!ref || !ref.startsWith('refs/heads/') || ref==='refs/heads/main') throw Error('OBS_BASE requerido para ejecución manual en main o referencia no admitida');
    const ancestor=runGit(['merge-base','HEAD','refs/remotes/origin/main']);
    if(!/^[a-f0-9]{40}$/.test(ancestor)) throw Error('Ancestro Git inválido');
    if(ancestor===runGit(['rev-parse','HEAD'])) throw Error('Sin diferencia de rama; indicar OBS_BASE explícito');
    return ancestor;
  }
  let selected=base||'HEAD^';
  if(/^0+$/.test(selected))selected='HEAD^';
  if(selected!=='HEAD^'&&!/^[a-f0-9]{40}$/.test(selected))throw Error('Base Git inválida');
  if(event==='workflow_dispatch' && selected==='HEAD^') throw Error('Indicar SHA explícito para ejecución manual');
  if(event==='workflow_dispatch'){
    runGit(['merge-base','--is-ancestor',selected,'HEAD']);
    if(selected===runGit(['rev-parse','HEAD']))throw Error('Base manual coincide con HEAD');
  }
  return selected;
}

function main(){
  try{
    const base=resolveGateBase({base:process.argv[2]||process.env.OBS_BASE,event:process.env.GITHUB_EVENT_NAME,ref:process.env.GITHUB_REF});
    const changed=execFileSync('git',['diff','--name-only','--no-renames','-z',base,'HEAD','--'],{encoding:'utf8'}).split('\0').filter(Boolean);
    const exists=p=>{try{return statSync(p).isFile();}catch{return false;}};
    const result=validateGate(changed,p=>readFileSync(p,'utf8'),exists,p=>{
      try{return execFileSync('git',['show',base+':'+p],{encoding:'utf8',stdio:['ignore','pipe','ignore']});}catch{return undefined;}
    });
    if(result.errors.length)throw Error(result.errors.join('\n'));
    if(result.tests.length)execFileSync(process.execPath,['--test',...result.tests],{stdio:'inherit'});
    console.log('[OBS-GATE] OK');
  }catch(error){console.error('[OBS-GATE]',error.message);console.error(JSON.stringify({phase:'quality.gate',outcome:'error',code:'OBS_GATE_REJECTED'}));process.exitCode=1;}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)main();

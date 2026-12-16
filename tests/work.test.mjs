import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {changed,plan,ciScope} from '../scripts/work.mjs';
import {coreReady} from '../scripts/verified-core.mjs';

test('FAST sólo para mantenimiento explícito',()=>{
  assert.equal(plan(['AGENTS.md','docs/ROADMAP.md']).mode,'FAST');
  for(const file of ['docs/semantic-prompt.md','docs/semantic-prompt-05.md','docs/constitucion-fuente-manifest.json',
    'package-lock.json','unknown','scripts/work.mjs','src/lib/tt05-core-pin.mjs','.github/workflows/ci.yml']){
    assert.equal(plan(['docs/ROADMAP.md',file]).mode,'FULL',file);
  }
  assert.equal(plan([]).mode,'FULL');
  assert.throws(()=>changed('HEAD^'));
});
test('STANDARD une controles de contenido, estilo y semántica',()=>{
  const result=plan(['src/content/docs/fuentes/legislacion/a.mdx','examples/astro-component-lab/src/components/tree-table.css','src/lib/semantic-lab.mjs']);
  assert.equal(result.mode,'STANDARD');
  for(const test of ['test:catalog','test:security','semantic:check','navigation:check'])assert.ok(result.checks.includes(test));
  assert.ok(!result.checks.includes('build'));
});
test('Una baja o un renombrado no ocultan un cambio sensible',t=>{
  const dir=mkdtempSync(join(tmpdir(),'ax-plan-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const git=(...args)=>execFileSync('git',args,{cwd:dir,encoding:'utf8'}).trim();
  git('init','-q');writeFileSync(join(dir,'app.js'),'x');git('add','app.js');
  git('-c','user.name=Test','-c','user.email=test@example.invalid','commit','-qm','base');
  const base=git('rev-parse','HEAD');
  git('mv','app.js','AGENTS.md');
  const script=resolve('scripts/work.mjs');
  const scope=env=>execFileSync(process.execPath,[script,'ci'],{cwd:dir,env:{...process.env,...env},encoding:'utf8'}).trim().split('\n')[0];
  const env={GITHUB_EVENT_NAME:'pull_request',PR_BASE:base};
  assert.equal(scope(env),'docs=false');
  git('restore','--staged','--worktree','.');
  writeFileSync(join(dir,'AGENTS.md'),'doc');
  assert.equal(scope(env),'docs=true');
  assert.equal(scope({...env,PR_BASE:'incorrecta'}),'docs=false');
  assert.equal(scope({...env,GITHUB_EVENT_NAME:'push'}),'docs=false');
});
test('TT05 valida motor, licencia, receta, versión y plataforma',t=>{
  const dir=mkdtempSync(join(tmpdir(),'ax-cache-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const target=join(dir,'core'),license=target+'.LICENSE.txt',recipe=join(dir,'recipe');
  const sha=x=>createHash('sha256').update(x).digest('hex');
  const proof={runtime:[process.platform,process.arch,process.versions.node.split('.')[0]].join('-'),commit:'a',recipe:sha('v1'),hashes:[sha('js'),sha('lic')]};
  const valid=()=>coreReady(target,'a',recipe,proof);
  assert.equal(valid(),false);
  writeFileSync(recipe,'v1');writeFileSync(target,'js');writeFileSync(license,'lic');
  assert.ok(valid());
  assert.equal(coreReady(target,'b',recipe,proof),false);
  assert.equal(coreReady(target,'a',recipe,{...proof,runtime:'otra'}),false);
  for(const [f,s] of [[target,'js'],[license,'lic'],[recipe,'v1']]){
    writeFileSync(f,'bad');assert.equal(valid(),false);writeFileSync(f,s);
  }
});

test('El alcance de CI depende de los cambios y conserva los controles ante incertidumbre',()=>{
  const wiki='src/content/docs/tema.mdx';
  const full={docs:false,lab:true,native:true,unit:false,site:true,browser:true};
  const page={...full,lab:false,native:false,browser:false};
  const table='examples/astro-component-lab/src/components/';
  assert.deepEqual(ciScope([wiki],true),page);
  assert.deepEqual(ciScope([wiki,'src/lib/semantic-editor.mjs'],true),{...page,browser:true});
  assert.deepEqual(ciScope([table+'tree-table.css'],true),{...full,native:false});
  assert.deepEqual(ciScope(['src/lib/semantic-lab.mjs'],true),{...full,lab:false});
  assert.deepEqual(ciScope(['src/lib/control-estudio.mjs'],true),page);
  assert.deepEqual(ciScope(['AGENTS.md'],true),{...page,docs:true,site:false});
  for(const paths of [[],[wiki,'unknown'],[table+'TreeTable.astro'],['tests/wiki-preview.test.mjs'],
    ['src/lib/semantic-lab-xmind.mjs'],['src/lib/tt05-core-pin.mjs']])
    assert.deepEqual(ciScope(paths,true),full);
  for(const paths of [[],[wiki],['AGENTS.md'],['tests/control-estudio.test.mjs']])
    assert.deepEqual(ciScope(paths,false),{...full,browser:false,native:false});
});

test('UNIT solo reconoce pruebas registradas independientes de dist',()=>{
  const tests=['tests/control-estudio.test.mjs','tests/semantic-objects.test.mjs','tests/semantic-agent.test.mjs'];
  assert.deepEqual(plan(tests).checks,['test:estudio','test:semantic']);
  assert.deepEqual(ciScope(tests,true),{docs:false,lab:false,native:false,unit:true,site:false,browser:false});
  for(const path of ['tests/otra.test.mjs','src/lib/semantic-editor.mjs','tests/wiki-editor.test.mjs','package.json'])
    assert.equal(plan([...tests,path]).mode,'FULL');
});

test('Los prompts del selector conservan los bytes del inventario de fase 1',()=>{
  const inventory=JSON.parse(readFileSync('experiments/phase1/inventory.json'));
  for(const [path,key] of [['docs/semantic-prompt.md','prompt03'],['docs/semantic-prompt-05.md','prompt05']]){
    const bytes=readFileSync(path);
    assert.deepEqual([bytes.length,createHash('sha256').update(bytes).digest('hex')],inventory[key]);
  }
});

test('Eco y navegación con su prueba y evidencia mantienen la CI por impacto',()=>{
  const evidence='docs/observability/evidence/cambio.json';
  const eco=['src/lib/eco/piper-player.mjs','tests/component-catalog.test.mjs',evidence];
  const nav=['tests/references.test.mjs',evidence,'scripts/document-graph.mjs'];
  const site={docs:false,lab:false,native:false,unit:false,site:true,browser:false};
  assert.deepEqual(ciScope(nav,true),site);
  assert.deepEqual(ciScope(eco,true),{...site,lab:true,browser:true});
  assert.ok(plan(nav).checks.includes('test:navigation'));
  assert.ok(plan(eco).checks.includes('test:catalog'));
  for(const path of ['src/lib/xmind-pmd.mjs','src/lib/eco/new.mjs','tests/tt05-bridge.test.mjs'])
    assert.equal(ciScope([...eco,...nav,path],true).native,true);
  assert.equal(plan([evidence]).mode,'FULL');
});
